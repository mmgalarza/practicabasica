// ==================== TYPE DEFINITIONS ====================

export interface CacheableItem<T = any> {
    id: string | number;
    key: string;
    ref: T;
    props: Record<string, any>;
    checked?: boolean;
}

export interface ListData<T = any> {
    items: Map<string | number, CacheableItem<T>>;
    byKey: Map<string, string | number>;
}

export interface ListNotFoundEvent {
    listName: string;
    searchTerm: string | Record<string, any>;
    timestamp: number;
}

export interface ItemAddedEvent<T = any> {
    listName: string;
    item: CacheableItem<T>;
}

export interface ItemRemovedEvent<T = any> {
    listName: string;
    item: CacheableItem<T>;
}

export interface ItemCheckedEvent<T = any> {
    listName: string;
    item: CacheableItem<T>;
    checked: boolean;
}

export interface ItemsCheckedEvent {
    listName: string;
    checked: boolean;
    count: number;
}

export interface ListCreatedEvent {
    listName: string;
    count: number;
}

export interface ListRemovedEvent {
    listName: string;
}

export interface ListClearedEvent {
    listName: string;
    count: number;
}

export interface SearchNotFoundEvent {
    listName: string;
    searchCriteria: string | Record<string, any>;
    timestamp: number;
}

// ==================== MAIN CLASS ====================

export class AdminListCacheable {
    private cache: Map<string, ListData> = new Map();
    private eventTarget: EventTarget = new EventTarget();

    // ==================== LIST MANAGEMENT ====================

    /**
     * Create/register a list with initial items
     */
    createList<T = any>(listName: string, initialItems: CacheableItem<T>[] = []): this {
        const itemsMap: Map<string | number, CacheableItem<T>> = new Map();
        const byKeyMap: Map<string, string | number> = new Map();
        
        initialItems.forEach(item => {
            this.validateItem(item);
            itemsMap.set(item.id, item);
            if (item.key) {
                byKeyMap.set(item.key, item.id);
            }
        });
        
        this.cache.set(listName, { items: itemsMap, byKey: byKeyMap });
        
        this.emitEvent<ListCreatedEvent>('list:created', { 
            listName, 
            count: itemsMap.size 
        });
        
        return this;
    }

    /**
     * Remove a list
     */
    removeList(listName: string): this {
        const existed = this.cache.delete(listName);
        if (existed) {
            this.emitEvent<ListRemovedEvent>('list:removed', { listName });
        }
        return this;
    }

    // ==================== ITEM OPERATIONS ====================

    /**
     * Add a single item to a list
     */
    addItem<T = any>(listName: string, item: CacheableItem<T>): this {
        const list = this.getList(listName);
        this.validateItem(item);
        
        list.items.set(item.id, item);
        if (item.key) {
            list.byKey.set(item.key, item.id);
        }
        
        this.emitEvent<ItemAddedEvent<T>>('item:added', { listName, item });
        return this;
    }

    /**
     * Add multiple items to a list
     */
    addItems<T = any>(listName: string, items: CacheableItem<T>[]): this {
        items.forEach(item => this.addItem(listName, item));
        return this;
    }

    /**
     * Remove an item from a list by id or key
     */
    removeItem(listName: string, identifier: string | number): this {
        const list = this.getList(listName);
        let item: CacheableItem | undefined;
        
        // First try to find by id
        item = list.items.get(identifier);
        
        // If not found by id, try by key
        if (!item && typeof identifier === 'string') {
            const idByKey = list.byKey.get(identifier);
            if (idByKey) {
                item = list.items.get(idByKey);
            }
        }
        
        if (item) {
            list.items.delete(item.id);
            if (item.key) {
                list.byKey.delete(item.key);
            }
            this.emitEvent<ItemRemovedEvent>('item:removed', { listName, item });
        }
        
        return this;
    }

    /**
     * Get an item by id or key
     */
    getItem<T = any>(listName: string, identifier: string | number): CacheableItem<T> | null {
        const list = this.getList(listName);
        
        // Try by id first
        let item = list.items.get(identifier);
        
        // If not found by id and identifier is string, try by key
        if (!item && typeof identifier === 'string') {
            const idByKey = list.byKey.get(identifier);
            if (idByKey) {
                item = list.items.get(idByKey);
            }
        }
        
        return item || null;
    }

    // ==================== SEARCH OPERATIONS ====================

    /**
     * Find items in a list by search criteria
     */
    find<T = any>(listName: string, searchCriteria: string | Record<string, any>): CacheableItem<T>[] {
        const list = this.getList(listName);
        const items = Array.from(list.items.values());
        
        if (typeof searchCriteria === 'string') {
            // First try exact key match
            const byKeyId = list.byKey.get(searchCriteria);
            if (byKeyId) {
                const item = list.items.get(byKeyId);
                return item ? [item] : [];
            }
            
            // Then search in props
            const results = items.filter(item => 
                this.searchInProps(item.props, searchCriteria)
            );
            
            // If no results, emit notfound event
            if (results.length === 0) {
                this.emitSearchNotFound(listName, searchCriteria);
            }
            
            return results;
        }
        
        if (typeof searchCriteria === 'object') {
            const results = items.filter(item => 
                this.matchesCriteria(item, searchCriteria)
            );
            
            // If no results, emit notfound event
            if (results.length === 0) {
                this.emitSearchNotFound(listName, searchCriteria);
            }
            
            return results;
        }
        
        return [];
    }

    /**
     * Sort items in a list
     */
    sort<T = any>(
        listName: string, 
        sortBy: 'id' | 'key' | 'ref' | 'checked' | string = 'id', 
        direction: 'asc' | 'desc' = 'asc'
    ): CacheableItem<T>[] {
        const list = this.getList(listName);
        const items = Array.from(list.items.values());
        
        return items.sort((a, b) => {
            let aVal: any, bVal: any;
            
            switch(sortBy) {
                case 'id':
                    aVal = a.id;
                    bVal = b.id;
                    break;
                case 'key':
                    aVal = a.key || '';
                    bVal = b.key || '';
                    break;
                case 'ref':
                    aVal = a.ref;
                    bVal = b.ref;
                    break;
                case 'checked':
                    aVal = a.checked ? 1 : 0;
                    bVal = b.checked ? 1 : 0;
                    break;
                default:
                    // Search in props
                    aVal = a.props?.[sortBy] || '';
                    bVal = b.props?.[sortBy] || '';
            }
            
            const comparison = aVal < bVal ? -1 : aVal > bVal ? 1 : 0;
            return direction === 'desc' ? -comparison : comparison;
        });
    }

    // ==================== CHECKED OPERATIONS ====================

    /**
     * Set checked state for an item
     */
    setChecked(listName: string, identifier: string | number, checked: boolean = true): this {
        const item = this.getItem(listName, identifier);
        if (item) {
            item.checked = checked;
            this.emitEvent<ItemCheckedEvent>('item:checked', { listName, item, checked });
        }
        return this;
    }

    /**
     * Get all checked items in a list
     */
    getChecked<T = any>(listName: string): CacheableItem<T>[] {
        const list = this.getList(listName);
        return Array.from(list.items.values()).filter(item => item.checked);
    }

    /**
     * Toggle checked state for all items in a list
     */
    toggleAll(listName: string, checked: boolean = true): this {
        const list = this.getList(listName);
        list.items.forEach(item => {
            item.checked = checked;
        });
        
        this.emitEvent<ItemsCheckedEvent>('items:checked', { 
            listName, 
            checked, 
            count: list.items.size 
        });
        
        return this;
    }

    // ==================== UTILITY METHODS ====================

    /**
     * Get all items in a list
     */
    getAll<T = any>(listName: string): CacheableItem<T>[] {
        const list = this.getList(listName);
        return Array.from(list.items.values());
    }

    /**
     * Count items in a list
     */
    count(listName: string): number {
        const list = this.getList(listName);
        return list.items.size;
    }

    /**
     * Clear all items from a list
     */
    clear(listName: string): this {
        const list = this.getList(listName);
        const count = list.items.size;
        list.items.clear();
        list.byKey.clear();
        
        this.emitEvent<ListClearedEvent>('list:cleared', { listName, count });
        return this;
    }

    /**
     * Check if a list exists
     */
    hasList(listName: string): boolean {
        return this.cache.has(listName);
    }

    /**
     * Get all list names
     */
    listNames(): string[] {
        return Array.from(this.cache.keys());
    }

    // ==================== EVENT SYSTEM ====================

    /**
     * Add event listener
     */
    on<E extends CustomEvent>(eventName: string, handler: (detail: E['detail']) => void): this {
        this.eventTarget.addEventListener(eventName, ((event: CustomEvent<E['detail']>) => {
            handler(event.detail);
        }) as EventListener);
        return this;
    }

    /**
     * Remove event listener
     */
    off<E extends CustomEvent>(eventName: string, handler: (detail: E['detail']) => void): this {
        this.eventTarget.removeEventListener(eventName, ((event: CustomEvent<E['detail']>) => {
            handler(event.detail);
        }) as EventListener);
        return this;
    }

    // ==================== PRIVATE METHODS ====================

    private getList(listName: string): ListData {
        const list = this.cache.get(listName);
        if (!list) {
            throw new Error(`List "${listName}" does not exist`);
        }
        return list;
    }

    private validateItem(item: CacheableItem): void {
        if (item.id === undefined && item.id !== 0) {
            throw new Error('Item must have an "id" property');
        }
        if (!item.key && item.key !== '') {
            throw new Error('Item must have a "key" property');
        }
        if (item.ref === undefined) {
            throw new Error('Item must have a "ref" property');
        }
        if (!item.props || typeof item.props !== 'object') {
            throw new Error('Item must have a "props" property as an object');
        }
    }

    private searchInProps(props: Record<string, any>, searchTerm: string): boolean {
        if (!props || typeof props !== 'object') return false;
        
        const term = searchTerm.toLowerCase();
        return Object.values(props).some(value => {
            if (typeof value === 'string') {
                return value.toLowerCase().includes(term);
            }
            if (typeof value === 'number') {
                return value.toString().includes(term);
            }
            if (typeof value === 'boolean') {
                return value.toString().toLowerCase().includes(term);
            }
            return false;
        });
    }

    private matchesCriteria(item: CacheableItem, criteria: Record<string, any>): boolean {
        return Object.entries(criteria).every(([key, value]) => {
            // Check main properties
            if (key === 'id') return item.id === value;
            if (key === 'key') return item.key === value;
            if (key === 'ref') return item.ref === value;
            if (key === 'checked') return item.checked === value;
            
            // Check nested properties with dot notation
            if (key.includes('.')) {
                const keys = key.split('.');
                let current: any = item;
                
                for (const k of keys) {
                    if (k === 'props') {
                        current = current.props;
                    } else if (current && typeof current === 'object' && k in current) {
                        current = current[k];
                    } else {
                        return false;
                    }
                }
                
                return current === value;
            }
            
            // Check in props
            return item.props?.[key] === value;
        });
    }

    private emitSearchNotFound(listName: string, searchCriteria: string | Record<string, any>): void {
        const searchEvent: SearchNotFoundEvent = {
            listName,
            searchCriteria,
            timestamp: Date.now()
        };
        
        this.emitEvent<SearchNotFoundEvent>('search:notfound', searchEvent);
        
        // Also emit the main notfound event for dialog
        const notfoundEvent: ListNotFoundEvent = {
            listName,
            searchTerm: searchCriteria,
            timestamp: Date.now()
        };
        
        this.emitEvent<ListNotFoundEvent>('notfound', notfoundEvent);
    }

    private emitEvent<T>(eventName: string, detail: T): void {
        this.eventTarget.dispatchEvent(new CustomEvent(eventName, { detail }));
    }
}

// ==================== TYPE-SAFE EVENT HANDLERS ====================

// Helper types for better TypeScript support
export type AdminListEvents = {
    'list:created': ListCreatedEvent;
    'list:removed': ListRemovedEvent;
    'list:cleared': ListClearedEvent;
    'item:added': ItemAddedEvent;
    'item:removed': ItemRemovedEvent;
    'item:checked': ItemCheckedEvent;
    'items:checked': ItemsCheckedEvent;
    'search:notfound': SearchNotFoundEvent;
    'notfound': ListNotFoundEvent;
};

// Type-safe wrapper for event handling
export class TypedAdminListCacheable extends AdminListCacheable {
    on<K extends keyof AdminListEvents>(
        eventName: K, 
        handler: (detail: AdminListEvents[K]) => void
    ): this {
        super.on(eventName, handler);
        return this;
    }

    off<K extends keyof AdminListEvents>(
        eventName: K, 
        handler: (detail: AdminListEvents[K]) => void
    ): this {
        super.off(eventName, handler);
        return this;
    }
}

// ==================== EXAMPLE USAGE ====================

// Example 1: Basic usage with TypeScript
interface City {
    original: {
        id: number;
        nombre: string;
        pais: string;
    };
}

function example1() {
    const admin = new TypedAdminListCacheable();

    // Create a typed list
    const initialCities: CacheableItem<City>[] = [
        {
            id: 1,
            key: 'madrid',
            ref: { original: { id: 1, nombre: 'Madrid', pais: 'España' } },
            props: {
                nombre: 'Madrid',
                pais: 'España',
                poblacion: 3200000,
                capital: true
            },
            checked: false
        },
        {
            id: 2,
            key: 'barcelona',
            ref: { original: { id: 2, nombre: 'Barcelona', pais: 'España' } },
            props: {
                nombre: 'Barcelona',
                pais: 'España',
                poblacion: 1600000,
                capital: false
            },
            checked: false
        }
    ];

    admin.createList('ciudades', initialCities);

    // Type-safe event listeners
    admin.on('notfound', (event) => {
        console.log(`Not found in ${event.listName}:`, event.searchTerm);
        // TypeScript knows event is ListNotFoundEvent
    });

    admin.on('item:added', (event) => {
        console.log(`Item added to ${event.listName}:`, event.item.key);
        // TypeScript knows event.item is CacheableItem
    });

    // Type-safe search
    const results = admin.find('ciudades', 'madrid');
    // results is CacheableItem<City>[]

    const sorted = admin.sort('ciudades', 'poblacion', 'desc');
    // sorted is CacheableItem<City>[]
}

// Example 2: Generic usage with different types
interface User {
    id: number;
    name: string;
    email: string;
}

function example2() {
    const admin = new AdminListCacheable();

    // Users list
    admin.createList<User>('users', [
        {
            id: 1,
            key: 'john.doe',
            ref: { id: 1, name: 'John Doe', email: 'john@example.com' },
            props: {
                name: 'John Doe',
                email: 'john@example.com',
                role: 'admin',
                active: true
            }
        }
    ]);

    // Products list
    interface Product {
        sku: string;
        name: string;
        price: number;
    }

    admin.createList<Product>('products', [
        {
            id: 'PROD-001',
            key: 'laptop-pro',
            ref: { sku: 'PROD-001', name: 'Laptop Pro', price: 999.99 },
            props: {
                name: 'Laptop Pro',
                category: 'Electronics',
                price: 999.99,
                inStock: true
            }
        }
    ]);

    // Get typed items
    const users = admin.getAll<User>('users');
    const products = admin.getAll<Product>('products');
}

// Example 3: Integration with API
class CityService {
    private admin = new TypedAdminListCacheable();

    constructor() {
        this.init();
    }

    private init() {
        // Create cities list
        this.admin.createList('cities');

        // Listen for not found events
        this.admin.on('notfound', async (event) => {
            if (event.listName === 'cities' && typeof event.searchTerm === 'string') {
                await this.handleCityNotFound(event.searchTerm);
            }
        });
    }

    async searchCity(name: string): Promise<CacheableItem[]> {
        // First try cache
        const cached = this.admin.find('cities', name);
        
        if (cached.length > 0) {
            console.log('Found in cache:', cached.length, 'results');
            return cached;
        }

        // If not found, event will trigger API call
        console.log('Not found in cache, waiting for API response...');
        return [];
    }

    private async handleCityNotFound(cityName: string): Promise<void> {
        console.log(`Searching for "${cityName}" in API...`);
        
        // Simulate API call
        const newCity: CacheableItem = {
            id: Date.now(),
            key: cityName.toLowerCase().replace(/\s+/g, '-'),
            ref: { originalName: cityName },
            props: {
                name: cityName,
                country: 'Unknown',
                population: 0,
                searchedAt: new Date().toISOString()
            }
        };

        // Add to cache
        this.admin.addItem('cities', newCity);
        
        console.log(`Added "${cityName}" to cache`);
    }

    getCities(): CacheableItem[] {
        return this.admin.getAll('cities');
    }
}

// Example 4: Advanced search with dot notation
function example4() {
    const admin = new AdminListCacheable();

    admin.createList('employees', [
        {
            id: 1,
            key: 'emp-001',
            ref: { employeeId: 1, department: { id: 5, name: 'IT' } },
            props: {
                name: 'John Doe',
                department: 'IT',
                salary: 50000,
                details: {
                    hired: '2020-01-15',
                    position: 'Senior Developer'
                }
            }
        }
    ]);

    // Search using dot notation
    const itEmployees = admin.find('employees', { 'props.department': 'IT' });
    const seniorDevs = admin.find('employees', { 'props.details.position': 'Senior Developer' });
}

// ==================== EXPORT FOR MODULE USAGE ====================

export default AdminListCacheable;
