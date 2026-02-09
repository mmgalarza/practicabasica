import * as views from './render';
import * as cities from './render/cities';
import { ClimaStore, EstadoClima } from './clima';
import * as sound from './sound';
import * as fotografo from './lib/fotoStorage';
import * as Huso from './huso';

declare global {
    interface Window {
        climaObj: ClimaStore;
    }
}

const useClimaStore = new ClimaStore();
window.climaObj = useClimaStore; // Exponer para depuración
/**
 * 🛰️ CONEXIÓN CON LA REALIDAD
 */
async function place(placeId: string): Promise<void> {
    views.log(`Buscando satélite para: ${placeId.toUpperCase()}...`);
    
    try {
        await useClimaStore.setPlace(placeId);
        views.asignarTitular({
            icono: 'bi-geo-alt-fill',
            leyenda: placeId.toUpperCase()
        });
        //
        const { lat, lon } = useClimaStore.coords;
        await Huso.set(lat, lon);        

        views.log(`✅ Señal recibida para: ${placeId.toUpperCase()}`);
    } catch (error) {
        const mensajeError = error instanceof Error ? error.message : 'Error de frecuencia desconocido';
        views.log(`❌ Error de enlace: ${mensajeError}`);
        console.error("Error en sincronización:", error);
    }
}

/**
 * 👂 SUBSCRIPCIONES
 */

useClimaStore.addEventListener('cambio', (e: Event) => {
    const detail = (e as CustomEvent).detail;
    console.log("Evento de cambio recibido en controlador:", detail);
    views.pintar(detail);
    ajusteSonido(detail.estado);
}); 

/*
    1. SUSCRIPCIONES HUSO: Actualización horaria
    Pintamos cuando se detecta que Huso ha actualizado sus datos. 
*/
Huso.listener('actualizado', () => {
    views.pintarHuso(Huso.getStats()); // El artesano refresca solo la ventanita
});

// 2. SUSCRIPCIONES UI: Cambio de ciudad
const select = document.getElementById('selector-ciudades');
select?.addEventListener('change', (e: Event) => {
    const ciudad = e.currentTarget as HTMLSelectElement;
    const _place = ciudad.value;
    
    place(_place);
});

// 3. SUSCRIPCIÓN SASTRE: Petición de ciudades

cities.citiesEvents.addEventListener(cities.EV_REQUEST_CITIES, async (e: any) => {
    const { query } = e.detail;
    await useClimaStore.buscarLugares(query);    
});

useClimaStore.addEventListener('busqueda_actualizada', (e: Event) => {
    const detail = (e as CustomEvent).detail;

    // 2. Adaptar al formato CacheableItem
    const itemsParaElSastre = detail.resultados.map((c: any) => ({
        id: c.id,
        key: c.nombreCompleto.toLowerCase(),
        ref: c.pais,
        props: { display: `${c.nombreCompleto}, ${c.pais}` }
    }));

    // 3. Devolver los datos al administrador de lista del sastre
    cities.actualizarSugerencias(itemsParaElSastre);

    views.log(`🔎 Búsqueda de ciudades para: "${detail.query}" - ${detail.resultados} resultados.`);
});

/**
 * 🔔 ESCUCHA AL FOTÓGRAFO (Opcional, para feedback visual)
 */
window.addEventListener('FOTOGRAFO_NOTIFICA', (e: any) => {
    const { mensaje, estado } = e.detail;
    // Usamos tu sistema de logs para que la "Señora Rígida" nos muestre qué hace el fotógrafo
    views.log(`📷 Fotógrafo: ${mensaje}`);
});

// 3. BOTÓN DE AUDIO: Activar / Desactivar sonido
const btnAudio = document.getElementById('btn-audio');
btnAudio?.addEventListener('click', () => {
    sound.toggleMute();
    if (!sound.isMuted()) {
        sound.play(true, 0.5)
    }    
    views.switchSoundBtn(sound.isMuted());
});

// 4. MENÚ PERSONALIZADO: Selección de ciudad
let debounceTimer: number;
const input = document.getElementById('ciudad-input') as HTMLInputElement;
const dropdownMenu = document.getElementById('dropdown-menu-ciudades') as HTMLElement;

input.addEventListener('input', () => {
    const query = input.value.trim();
    // Si la consulta es menor a 3 caracteres, no hacemos nada
    if (query.length < 3) {
        dropdownMenu.classList.remove('show');
        cities.limpiarCiudades(); 
        return;
    }
    // Mostrar el botón de limpiar si hay texto
    cities.toggleClearBtn(query.length > 0);
    //
    clearTimeout(debounceTimer);
    debounceTimer = window.setTimeout(async () => {
        const locales = cities.findCity(query);
        if (locales.length === 0) {
            await useClimaStore.buscarLugares(query); 
        } else {
            cities.renderDropdown();
        }
    }, 400);
});

dropdownMenu.addEventListener('click', (e) => {
    // Buscamos el enlace .dropdown-item que inyectó el sastre
    const target = (e.target as HTMLElement).closest('.dropdown-item');
    
    if (target) {
        e.preventDefault(); // Evita el salto de página del href="#"
        
        const id = target.getAttribute('data-id');
        // Extraemos el texto del span (nombre de la ciudad)
        const nombreCiudad = target.querySelector('span')?.innerText || '';

        if (id) {
            // 1. Ejecutamos la carga del clima (Satélite, Logs, etc.)
            place(id); 

            // 2. UI: Ponemos el nombre en el input para que el usuario vea qué eligió
            input.value = nombreCiudad;
            
            // 3. Cierre: Quitamos la clase 'show' y limpiamos el caché del sastre
            dropdownMenu.classList.remove('show');
            cities.limpiarCiudades();
        }
    }
});

document.addEventListener('click', (e) => {
    const target = e.target as Node;
    if (!input.contains(target) && !dropdownMenu.contains(target)) {
        dropdownMenu.classList.remove('show');
        // También quitamos la clase al UL interno por si Bootstrap la dejó pegada
        dropdownMenu.querySelector('.dropdown-menu')?.classList.remove('show');
    }
});

const clearBtn = document.getElementById('clear-search') as HTMLButtonElement;

clearBtn?.addEventListener('click', () => {
    input.value = '';
    clearBtn.style.display = 'none';
    cities.limpiarCiudades();
});

// En tu sección de suscripciones UI
const btnSnapshot = document.getElementById('btn-snapshot');

btnSnapshot?.addEventListener('click', () => {
    // 1. Pedimos los datos actuales al Store (o al objeto que emite el estado)
    const estadoActual = {
        ciudad: useClimaStore.ciudad,
        placeId: useClimaStore.placeId,
    } 
    
    // 2. El Fotógrafo hace su magia
    fotografo.tomarFoto(estadoActual);

    // 3. Efecto Visual de "Flash" (Diálogo con la Vista)
    const escenario = document.getElementById('escenario');
    if (escenario) {
        escenario.classList.add('flash-effect');
        setTimeout(() => escenario.classList.remove('flash-effect'), 400);
    }

    // 4. Sonido de obturador (opcional, si el Chico del Sonido tiene el recurso)
    // sound.playEffect('shutter.mp3');
});

function ajusteSonido(estado: number): void {
    const file = `./src/assets/sounds/${estado}.mp3`;
    sound.setFile(file);
    if (!sound.isMuted()) {
        sound.play(true, 0.5);
    }
}
// test
function test(): void {
    let idTest = 1;
    views.log("🛠️ Iniciando secuencia de testeo de estados (1-36)...");

    setInterval(() => {
        views.log(`Ciclo de Test: Ejecutando clima.setEstado(${idTest})`);
        views.asignarTitular({
            icono: 'bi-gear-fill',
            leyenda: `Modo Test - Estado ${idTest}`
        });
        // Disparamos a través del método oficial de tu lógica
        useClimaStore.setEstado(idTest as EstadoClima);

        // Reiniciar ciclo al llegar al límite
        idTest = idTest >= 36 ? 1 : idTest + 1;
    }, 10000);
}

/**
 * 🚀 ARRANQUE DE LA ESTACIÓN
 */
views.init();
views.log("🛰️ Estación meteorológica iniciada. Esperando señal...");
//place('madrid');
//test(); // Descomentar para pruebas automáticas
//const nFrame=2;
//useClimaStore.setEstado(nFrame as EstadoClima);
//views.log(`✅ Modo Test: Estado ${nFrame} cargado correctamente.`);

const ultimaFoto = fotografo.recuperarFoto<any>(); // Usamos any o tu interfaz de estado

if (ultimaFoto) {
    views.log(`✨ Recuperando última sesión: ${ultimaFoto.lugar || 'Desconocido'}`);
    
    // Pintamos inmediatamente lo que el fotógrafo tenía guardado
    place(ultimaFoto.placeId);
    
    // Si quieres que el título también se recupere:
    views.asignarTitular({
        icono: 'bi-clock-history',
        leyenda: `ÚLTIMA VEZ: ${ultimaFoto.lugar?.toUpperCase()}`
    });
} else {
    place('coruna'); 
}