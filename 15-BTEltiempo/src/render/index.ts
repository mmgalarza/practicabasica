import groundData from '../assets/ground.json' assert { type: 'json' };
import { CanvasAnimator, AnimationType } from '../lib/canvasAnimator';
import { AnimCssCreator } from '../lib/cssAnimation';
import * as cities from './cities';

const renderEvents = new EventTarget();
let animator : CanvasAnimator | null = null;
const ground = groundData;
let nodes: Record<string, HTMLElement> = {};

function getById(id: string): HTMLElement | null {
    if (!nodes[id]) {
        const node = document.getElementById(id);
        if (node) {
            nodes[id] = node;
        }
    }
    return nodes[id] || null;
}

export function init(): void {
    //
    cities.initCities();
    //
}

export function cargarLugares(lugares: any[]): void {
    const select = getById('selector-ciudades') as HTMLSelectElement | null;

    if (!select) return;
    const html = lugares.map(lugar => `
        <option value="${lugar.place_id}">${lugar.name}</option>
    `).join('');
    select.innerHTML = html;
    select.value = lugares[0]?.place_id || "";
}

export function switchSoundBtn(on: boolean): void {
    const icono = getById('icono-audio');
    if (icono) {
        icono.className = on ? 'bi bi-volume-mute-fill' : 'bi bi-volume-up-fill';
    }
    if (on) {
        log("🔇 Sonido desactivado.")
        } else {
            log("🔊 Sonido activado."
        );
    }
}

export function asignarTitular(data: any): void  {
    const tituloEl = getById('visual-titulo');
    if (tituloEl) {
        tituloEl.innerHTML = `<i class="bi ${data.icono} me-2"></i>${data.leyenda}`;
    }
}

export function pintar(data: any): void {
    const { detalle: stats} = data;

    // Limpiamos el lienzo de trabajo
    limpiarLienzo();
    
    // Asigamos el título
    asignarTitular({
        icono: stats.esDia ? 'bi-sun-fill' : 'bi-moon-fill',
        leyenda: `${data.ciudad} - Estado ${data.estado}`
    });

    // Ponemos un fondo adecuado
    asignarFondo(stats);

    // Asignamos el suelo adecuado
    asignarSuelo(stats);

    //Barra de elementos
    barraElementos(stats);

    //Barra factores
    barraFactores(data.factores);

    //Ajuste del termómetro
    ajustarTermometro(data.factores.temperatura);

    //Efectos extras
    extraFeatures(stats);

    // Log
    log(`🎨 Renderizado completo para el estado ${data.estado} (${data.ciudad})`);
}

export function limpiarLienzo(): void {
    // Limpiamos el animator
    if (animator) {
        animator.clear();
        animator = null;
    }
    // Limpiamos nodos
    nodes = {};
    // Limpiamos capas de animaciones CSS
    const capas = ['rain', 'snow', 'fog', 'cloud', 'star', 'wind', 'lighting'];
    capas.forEach(capa => {
        const container = getById(`capa-${capa}`);
        if (container) {
            container.innerHTML = '';
        }
    });
}

function asignarFondo(stats: any): void {
    const esc = getById('escenario');
    if (!esc) return;
    let classBG = stats.esDia ? stats.estaSoleado ? 'bg-dia-soleado' 
                                                        : 'bg-dia-nublado' 
                                : stats.cieloDespejado ? 'bg-noche-despejada' 
                                                        : 'bg-noche-nublada';
    const _n = Math.floor(Math.random() * 3) + 1;
    classBG += (_n > 1) ? `-${_n}` : '';
    esc.className = `pos-relative shadow-lg overflow-hidden rounded-4 mb-4 ${classBG}`;
}

function asignarSuelo(stats: any): void {

    // Clase de suelo dia o noche
    const svgGroundContainer = getById('svg-ground');
    if (!svgGroundContainer) return;
    const configGroundClass = stats.esDia ? 'ground-dia' : 'ground-noche';
    svgGroundContainer.classList.add(configGroundClass);
    svgGroundContainer.classList.remove(stats.esDia ? 'ground-noche' : 'ground-dia');

    // Layers del suelo
    const baseLayer = getById('ground-path-base') as SVGPathElement | null;
    const detailLayer = getById('ground-path-detalles') as SVGPathElement | null;
    const lightLayer = getById('ground-path-iluminacion') as SVGPathElement | null;
    if (!baseLayer || !detailLayer || !lightLayer) return;
    [baseLayer, detailLayer, lightLayer].forEach(layer => layer?.classList.add('ground-invisible'));

    // Selección aleatoria
    let selected;
    const nGround = Math.floor(Math.random() * ground.length);
    selected = ground[nGround];

    // ajustamos viewBox si existe
    if (selected.viewBox && svgGroundContainer) {
        svgGroundContainer.setAttribute('viewBox', selected.viewBox);
    }

    // aseguramos que el ground sea adecuado
    let pathBase, fillColorBase;
    let pathDetalles, fillColorDetalles;
    let pathIluminacion, fillColorIluminacion;
    if (stats.esDia) {
        pathBase = selected.paths.base.path;
        fillColorBase = selected.paths.base.color.dia;
        //
        pathDetalles = selected.paths.detalles.path;
        fillColorDetalles = selected.paths.detalles.color.dia;
        //
        pathIluminacion = selected.paths.iluminacion.path;
        fillColorIluminacion = selected.paths.iluminacion.color.dia;
    } else {
        pathBase = selected.paths.base.path;
        fillColorBase = selected.paths.base.color.noche;
        //
        pathDetalles = selected.paths.detalles.path;
        fillColorDetalles = selected.paths.detalles.color.noche;
        //
        pathIluminacion = selected.paths.iluminacion.path;
        fillColorIluminacion = selected.paths.iluminacion.color.noche;
    }

    if (baseLayer) {
        baseLayer.setAttribute('d', pathBase);
        baseLayer.setAttribute('fill', fillColorBase);
    }
    if (detailLayer) {
        detailLayer.setAttribute('d', pathDetalles);
        detailLayer.setAttribute('fill', fillColorDetalles);
    }
    if (lightLayer) {
        lightLayer.setAttribute('d', pathIluminacion);
        lightLayer.setAttribute('fill', fillColorIluminacion);
    }

    // Quitamos invisibilidad
    [baseLayer, detailLayer, lightLayer].forEach(layer => layer?.classList.remove('ground-invisible'));
}


function barraElementos(stats: any): void {
    const elementos = {
        sol: stats.estaSoleado,
        luna: stats.esNoche,
        nube: stats.estaNublado,
        estrellas: stats.esNoche && stats.cieloDespejado,
        nieve: stats.estaNevando,
        viento: stats.hayViento,
        lluvia: stats.estaLloviendo,
        granizo: stats.hayGranizo,
        rayos: stats.hayRelampagos,
        truenos: stats.hayTormenta,
        relampago: stats.hayRelampagos
    };
    // para cada elemento, activamos o desactivamos su clase 'active'
    Object.entries(elementos).forEach(([key, actived]: [string, any]) => {
        const el = getById(`v-${key}`);
        if (el) {
            if (actived) {
                el.classList.add('active');
                extras(key); // crea la animación si es necesario
            } else {
                el.classList.remove('active');
            }
        }
    });
}

function barraFactores(f: any): void {
        const mapeo = {
            'val-humedad': `${f.humedad}%`,
            'val-viento': `${f.vientoVel} km/h`,
            'val-sensacion': `${f.sensacion}°`,
            'val-presion': `${f.presion} hPa`,
            'val-visibilidad': `${f.visibilidad} km`,
            'val-uv': `${f.uv}`,
            'txt-temperatura': `${f.temperatura}°`
        };

        Object.entries(mapeo).forEach(([id, val]) => {
            const eHtml = getById(id);
            if (eHtml) eHtml.textContent = val;
        });
}

function ajustarTermometro(temp: number): void {
    const merc = getById('mercurio-nivel');
    if (merc) merc.style.height = `${Math.min(Math.max((temp + 10) * 1.5, 5), 100)}%`;
}

function extraFeatures(stats: any): void {
    if (stats.esDia) {
        if (!stats.estaLloviendo) {
            //algunos pajaros
            const _nBirds = Math.floor(Math.random() * 20) + 1;
            extras('birds', { cantidad: _nBirds } );
        }
        if (stats.estaNublado) {
            extras('sol-oculto');
        }
    } else {
        //algunos murciélagos
        const _nBats = Math.floor(Math.random() * 15) + 1;
        extras('bats', { cantidad: _nBats } );
        //
        if (stats.cieloDespejado) {
            //un cometa perdido en el cielo nocturno
            extras('comet');
        }
    }
    // el viento
    // si hay viento suave, baja velocidad
    if (stats.hayViento) {
        extras('viento-suave');
    } else if (stats.hayRafagas) {
        extras('viento-fuerte');
    } else if (stats.hayVendaval) {
        extras('viento-extremo');
    }
}



async function extras(name: string, props: any = null): Promise<void> {
    switch (name) {
        case 'sol': await createAnimCanvas("sol", { speed: 1 });
            break;
        case 'sol-oculto': await createAnimCanvas("sol", { speed: 1, cantidad: 25 });
            break;
        case 'luna': await createAnimCanvas("luna", { speed: 1 });
            break;
        case 'nube': createAnimCss("cloud", { speed: 1 });
            break;
        case 'estrellas': createAnimCss("star", { speed: 1, cantidad: 40 });
            break;
        case 'viento': createAnimCss("wind", { speed: 1 });
            break;
        case 'nieve': createAnimCss("snow", { speed: 1, cantidad: 40 });
            break;
        case 'lluvia': createAnimCss("rain", { speed: 1 });
            break;
        case 'relampago': await createAnimCanvas("lightning", { speed: 1 });
            break;
        case 'birds': await createAnimCanvas("birds", { speed: 0.5, ...props });
            break;
        case 'bats': await createAnimCanvas("bats", { speed: 2, ...props });
            break;
        case 'granizo': createAnimCss("hail", { speed: 1 });
            break;  
        case 'rayos': await createAnimCanvas("thunder", { speed: 1 });
            break;
        case 'comet': await createAnimCanvas("comet", { speed: 1 });
            break;
        case 'viento-suave': createAnimCss("wind", { speed: 0.5, clase: 'viento-activo', cantidad: 8 });
            break;
        case 'viento-fuerte': createAnimCss("wind", { speed: 2, clase: 'viento-activo', cantidad: 15 });
            break;
        case 'viento-extremo': createAnimCss("wind", { speed: 3, clase: 'viento-activo', cantidad: 20 });
            break;
    }
}
/*
function createAnimCanvas(name: string, conf: any): void {
    const canvas = getById(`canvas-${name.toLowerCase()}`) as HTMLCanvasElement;
    if (!canvas) return;
    if (!animator) {
        animator = new CanvasAnimator(canvas);
    }
    animator.create(name as AnimationType, {speed: 1, ...conf}, false);
}
*/
async function createAnimCanvas(name: string, conf: any) {
    const canvas = getById(`canvas-${name.toLowerCase()}`) as HTMLCanvasElement;
    if (!canvas) return;

    // Si el animator ya existe pero el canvas es distinto, hay que re-instanciar o actualizar
    if (!animator) {
        animator = new CanvasAnimator(canvas);
    }

    // Usamos await para asegurar que el proceso de carga termine antes de seguir
    await animator.create(name as AnimationType, {speed: 1, ...conf}, false);
}

function createAnimCss(type: string, conf: any): void {
    const container = getById(`capa-${type}`);
    if (!conf || !container) return;
    
    let html = "";

    switch (type) {
        case 'rain': {
            html += AnimCssCreator('particulas', { tipo: 'rain', ...conf }); 
            break;
        }
        case 'snow': {
            html += AnimCssCreator('particulas', { tipo: 'snow', ...conf });
            break;
        }
        case 'fog': {
            html += AnimCssCreator('masas', conf);
            break;
        }
        case 'cloud': {
            html += AnimCssCreator('masas', { tipo: 'cloud', ...conf });
            break;
        }                
        case 'star': {  
            html += AnimCssCreator('particulas', { tipo: 'star', ...conf });
            break;
        }
        case 'wind': {
            html += AnimCssCreator('masas', { tipo: 'wind', ...conf }); 
            break;
        }
        case "lighting": {
            html += AnimCssCreator('lighting', { tipo: 'lighting', ...conf }); 
            break;
        }
    }
    container.innerHTML = html;
}

export function activarBtnClima(estado: string | number): void {
    const botones = document.querySelectorAll('.btn-clima');
    botones.forEach(btn => {
        const b = btn as HTMLButtonElement;
        b.classList.toggle('active', b.dataset.estado == estado.toString());
    });
}

export function log(msg: string): void {
    const visor = getById("log-visor");
    if (!visor) return;

    const entry = `<div class="log-entry">
        <span style="color: #666; font-size: 0.75rem;">[${new Date().toLocaleTimeString()}]</span> ${msg}
    </div>`;

    visor.insertAdjacentHTML('afterbegin', entry);
    if (visor.children.length > 10) visor.lastElementChild?.remove();
}
export function toggleClearBtn(arg0: boolean) {
    throw new Error('Function not implemented.');
}

/**
 * EL PANEL DE HUSO (HUD)
 * El artesano pinta la ventanita traslúcida con los 3 datos clave.
 */
export function pintarHuso(stats: any): void {
    const elHora = getById('huso-hora');
    const elLugar = getById('huso-lugar');
    const elZona = getById('huso-zona');
    const panel = getById('huso-hud');

    if (elHora) elHora.textContent = stats.time;
    if (elLugar) elLugar.textContent = stats.country;
    if (elZona) elZona.textContent = stats.zone;
    
    // Si Huso dice que es de noche, el artesano le da un toque visual extra al panel
    if (panel) {
        panel.style.borderColor = stats.isNight ? 'rgba(13, 202, 240, 0.4)' : 'rgba(255, 255, 255, 0.1)';
    }
}