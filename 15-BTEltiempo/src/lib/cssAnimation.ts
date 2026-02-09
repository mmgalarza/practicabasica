/**
 * Generador de animaciones CSS dinámicas para efectos climáticos.
 * @module cssAnimation
 */
export function AnimCssCreator(name: string, obj: any): string {
    let html = "";
    const cantidad = obj.cantidad || 20;
    let _clase="";
    let _direccion=0;

    switch (name) {
        case 'particulas':
            _direccion = obj.direccion || (Math.random() * 0.2 + 2);
            
            for (let i = 0; i < cantidad; i++) {
                const posRand = Math.random() * 100;
                const { coords, vars } = getPhysics(_direccion, posRand);
                const delay = (Math.random() * 2).toFixed(2);
                const variation = Math.floor(Math.random() * 4) + 1;
                
                // La técnica se adapta al tipo de partícula
                let size = {width: 0, height: 0};
                switch (obj.tipo) {
                    case 'rain':
                        size.width = (Math.random() * 2 + 1);
                        size.height =  size.width * 8;
                        html += AnimCssCreateRain(obj.clase, size.width, size.height, variation, coords, vars, parseFloat(delay));
                        break;
                    case 'snow':
                        size.width =  (Math.random() * 5 + 2);
                        size.height = size.width;
                        html += AnimCssCreateSnow(obj.clase, size.width, size.height, variation, coords, vars, parseFloat(delay));
                        break;
                    case 'star':
                        html += AnimCssCreateStars(obj.clase, 40);
                        break;
                    default:
                        html += AnimCssCreatorParticulas(obj.clase, variation, coords, vars, size.width, parseFloat(delay));
                        break;
                }                    
            }
            break;
        case 'masas':
            for (let i = 0; i < cantidad; i++) {
                if (obj.tipo === 'wind') {
                    html += AnimCssCreateWind(obj.clase, obj.cantidad);
                } else if (obj.tipo === 'cloud') {
                    html += AnimCssCreateCloud(obj.clase, obj.cantidad);
                } else {
                    html += AnimCssCreateFog(obj.clase, obj.cantidad);
                }
            }
            break;
        case 'lighting':
            html += AnimCssCreateLighting(obj.clase, obj.variacion || 1);
            break;  
    }

    return html;
}

function getPhysics(dir: number, pos: number): { coords: string; vars: string }  {
    const baseDir = Math.floor(dir);
    const modifier = dir - baseDir;

    const map: Record<number, { coords: string; vars: string }> = {
        1: { coords: `top:${pos}%; left:-10%;`, vars: `--travel-x:120vw; --travel-y:${modifier * 50}vh; --rotation:${90 + modifier * 45}deg;` },
        2: { coords: `left:${pos}%; top:-10%;`, vars: `--travel-x:${modifier * 40}vw; --travel-y:110vh; --rotation:${modifier * 30}deg;` },
        3: { coords: `left:${pos - modifier * 100}%; top:-10%;`, vars: `--travel-x:40vw; --travel-y:110vh; --rotation:${35 + modifier * 20}deg;` },
        4: { coords: `top:${pos}%; right:-10%;`, vars: `--travel-x:-120vw; --travel-y:${modifier * 50}vh; --rotation:${-90 - modifier * 45}deg;` }
    };

    return map[baseDir] ?? {
        coords: `left:${pos}%; top:${pos}%;`,
        vars: `--travel-x:0; --travel-y:0; --rotation:0;`
    };
};    

function AnimCssCreateRain(clase: string, width: number, height: number, variation: number, coords: string, vars: string, delay: number): string {
    const _clase = clase || "gota anim-caer"    
    return `<div class="${_clase}-${variation}" style="${coords} ${vars} width:${width}px; height:${height}px; animation-delay:${delay}s;"></div>`;    
}
function AnimCssCreateSnow(clase: string, width: number, height: number, variation: number, coords: string, vars: string, delay: number): string  {
    const _clase = clase || "copo anim-nevar"
    return `<div class="${_clase}-${variation}" style="${coords} ${vars} width:${width}px; height:${height}px; animation-delay:${delay}s;"></div>`;    
}
function AnimCssCreateStars(clase: string, _cnt: number): string {
    const _clase = clase || "estrellas-activa"
    let _cantidad = _cnt || 10;
    return Array.from({ length: _cantidad }).map(() => {
        const x = Math.random() * 100;
        const y = Math.random() * 100;
        const size = Math.random() * 2 + 1;
        return `<div class="${_clase}" style="position: absolute; left:${x}%; top:${y}%; width:${size}px; height:${size}px; animation-delay:${Math.random()*3}s"></div>`;
    }).join('');
}

function AnimCssCreateWind(clase: string, cantidad: number): string {
    let html = "";
    let _cantidad = cantidad || 10;
    const _clase = clase || "viento-activo"    
    return Array.from({ length: _cantidad }).map(() => {
        const ancho = Math.random() * 200 + 200;
        return `<div class="${_clase}-${Math.floor(Math.random()*4)+1}" style="position:absolute; top:${Math.random()*50}%; left:-${ancho}px; width:${ancho}px; height:10px; filter:blur(20px); animation: flujo-horizontal 30s linear infinite;"></div>`;
    }).join('');
}
function AnimCssCreateCloud(clase: string, cantidad: number): string {
    let html = "";
    let _cantidad = cantidad || 10;
    const _clase = clase || "nubes-activa"
    return Array.from({ length: _cantidad }).map(() => {
        const ancho = Math.random() * 200 + 20;
        const height = Math.random() * 30 + 5;
        return `<div class="${_clase}-${Math.floor(Math.random()*4)+1}" style="position:absolute; top:${Math.random()*100}%; left:-${Math.random()*100}%; width:${ancho}px; height:${height}px; filter:blur(20px); animation: flujo-horizontal 30s linear infinite;"></div>`;
    }).join('');
}
function AnimCssCreateFog(clase: string, cantidad: number): string {
    let html = "";
    let _cantidad = cantidad || 10;
    const _clase = clase || "niebla-activa"
    return Array.from({ length: _cantidad }).map(() => {
        const ancho = Math.random() * 200 + 200;
        return `<div class="${_clase}-${Math.floor(Math.random()*4)+1}" style="position:absolute; top:${Math.random()*100}%; left:-${ancho}px; width:${ancho}px; height:150px; filter:blur(20px); animation: flujo-horizontal 30s linear infinite;"></div>`;
    }).join('');
}
function AnimCssCreateLighting(clase: string, v: number): string {
    const _clase = clase || "flash-pantalla"
    return `<div class="pos-absolute w-100 h-100 top-0 left-0 ${_clase}-${v}"></div>`;
}
function AnimCssCreatorParticulas(clase: string, variation: number, coords: string, vars: string, size: number, delay: number): string {
    const _clase = clase || "particula-activa"
    return `<div class="${_clase}-${variation}" style="${coords} ${vars} width:${size}px; height:${size}px; animation-delay:${delay}s;"></div>`;
}            
