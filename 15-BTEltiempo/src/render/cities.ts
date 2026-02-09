import { TypedAdminListCacheable, CacheableItem } from '../utiles/adminlist';

export const citiesEvents = new EventTarget();
export const EV_REQUEST_CITIES = 'sastre:pedir_ciudades';
const LISTA_CIUDADES = 'busqueda_ciudades';

const cache = new TypedAdminListCacheable();
const nodes: Record<string, HTMLElement> = {};

function getById(id: string): HTMLElement | null {
    if (!nodes[id]) {
        const node = document.getElementById(id);
        if (node) nodes[id] = node;
    }
    return nodes[id] || null;
}

export function initCities(): void {
    cache.createList(LISTA_CIUDADES);

    // Escuchamos cambios en la caché para repintar
    cache.on('item:added', () => renderDropdown());
    cache.on('list:cleared', () => renderDropdown());
}

export function findCity(query: string): CacheableItem[] {
    return cache.find(LISTA_CIUDADES, query);
}

export function actualizarSugerencias(items: any[]): void {
    cache.clear(LISTA_CIUDADES);
    cache.addItems(LISTA_CIUDADES, items);
}

export function renderDropdown(): void {
    const input = getById('ciudad-input') as HTMLInputElement;
    const dropdownMenu = getById('dropdown-menu-ciudades') as HTMLElement;
    
    if (!input || !dropdownMenu) return;

    const query = input.value.trim();
    const results = cache.find(LISTA_CIUDADES, query);

    updateCountCities(results.length);

    if (results.length > 0) {
        dropdownMenu.innerHTML = `<ul class="dropdown-menu shadow show w-100">
            ${results.map(item => `
                <li>
                    <a class="dropdown-item" href="#" data-id="${item.id}">
                        <strong>${item.props.display.split(',')[0]}</strong><br>
                        <small>${item.props.display.split(',').slice(1).join(',')}</small>
                    </a>
                </li>
            `).join('')}
        </ul>`;
        dropdownMenu.classList.add('show');
    } else {
        dropdownMenu.classList.remove('show');
    }
}

export function toggleClearBtn(show: boolean): void {
    const clearBtn = getById('clear-search');
    if (clearBtn) {
        clearBtn.classList.toggle('d-none', !show);
    }   
}

function updateCountCities(count: number): void {
    const countEl = getById('result-count');
    if (countEl) {
        countEl.classList.toggle('d-none', count === 0);
        countEl.textContent = `(${count}) ciudad${count !== 1 ? 'es' : ''}`;
    }
}

export function limpiarCiudades(): void {
    cache.clear(LISTA_CIUDADES);
    const dropdownMenu = getById('dropdown-menu-ciudades');
    if (dropdownMenu) dropdownMenu.classList.remove('show');
}