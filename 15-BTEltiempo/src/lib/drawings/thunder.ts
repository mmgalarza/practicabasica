/**
 * Función auxiliar interna (Privada del módulo)
 * Genera el efecto de zigzag fractal para el rayo.
 */
function zipzap(
  ctx: CanvasRenderingContext2D, 
  x1: number, y1: number, 
  x2: number, y2: number, 
  displace: number
) {
  if (displace < 2) {
    ctx.lineTo(x2, y2);
  } else {
    let mid_x = (x1 + x2) / 2 + (Math.random() - 0.5) * displace;
    let mid_y = (y1 + y2) / 2 + (Math.random() - 0.5) * displace;
    
    // Recursividad pura: el rayo se divide en dos segmentos más pequeños
    zipzap(ctx, x1, y1, mid_x, mid_y, displace / 2);
    zipzap(ctx, mid_x, mid_y, x2, y2, displace / 2);
  }
}

/**
 * Técnica Principal: Trueno
 */
export function draw(ctx: CanvasRenderingContext2D, elapsed: number, props: any) {
  // Obtenemos dimensiones del mural
  const { width: w, height: h } = ctx.canvas;

  // El trueno es caótico, solo ocurre a veces (5% de probabilidad por frame)
  if (Math.random() > 0.95) {
    ctx.beginPath();
    ctx.strokeStyle = props.color || '#fff';
    ctx.lineWidth = props.lineWidth || 3;
    
    // Efectos de brillo (Glow)
    ctx.shadowBlur = 15;
    ctx.shadowColor = props.shadowColor || '#00f2ff';
    
    let startX = Math.random() * w;
    ctx.moveTo(startX, 0);
    
    // Llamamos a nuestra función interna
    zipzap(ctx, startX, 0, startX + (Math.random() - 0.5) * 200, h, h / 4);
    
    ctx.stroke();
    
    // IMPORTANTE: Limpiar el shadow para no afectar a otros alumnos
    ctx.shadowBlur = 0;
  }
}