/**
 * Técnica de dibujo: Bandada de Pájaros
 * Este módulo es independiente y puede ser cargado bajo demanda.
 */
export const draw = (ctx: CanvasRenderingContext2D, elapsed: number, props: any) => {
  const speedFactor = props.speed ?? 1;
  const count = Math.min(50, Math.max(5, props.cantidad || 20));
  
  // Obtenemos las dimensiones directamente del contexto que nos presta el profe
  const { width: w, height: h } = ctx.canvas;

  for (let i = 0; i < count; i++) {
    // La "semilla" única para que cada pájaro tenga su propio ritmo y posición
    const uniqueSeed = i * 512.34;
    
    // Movimiento horizontal con Wrap-around (reaparecen por la izquierda)
    const x = (uniqueSeed + elapsed * 0.05 * speedFactor) % (w + 100) - 50;
    
    // Movimiento vertical ondulante (senoidal)
    const y = (h * 0.3) + Math.sin(elapsed * 0.001 + uniqueSeed) * 20 + (i * 5);
    
    const size = 2 + (i % 3);
    
    // El aleteo: una oscilación rápida que afecta a los extremos de las líneas
    const wingFlap = Math.sin(elapsed * 0.01 * speedFactor + uniqueSeed);
    
    ctx.beginPath();
    // Variación sutil de opacidad para dar profundidad
    ctx.strokeStyle = `rgba(0, 0, 0, ${0.4 + (i % 5) * 0.1})`;
    ctx.lineWidth = 1.5;
    
    // Dibujo de la "V" del pájaro
    ctx.moveTo(x - size * 2, y + wingFlap * size);
    ctx.lineTo(x, y);
    ctx.lineTo(x + size * 2, y + wingFlap * size);
    
    ctx.stroke();
  }
};