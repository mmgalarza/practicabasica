export const draw = (ctx: CanvasRenderingContext2D, elapsed: number, props: any) => {
    const { width: w, height: h } = ctx.canvas;
    const speedFactor = props.speed ?? 0.3; // Más lento para ser discreto
    
    // Ciclo largo: aparece y desaparece lentamente
    const progress = (elapsed * 0.02 * speedFactor) % (w + 1500);
    const x = progress - 300;
    const y = h * 0.15 + (progress * 0.1); // Leve caída diagonal
    
    const tailLength = 120;

    //ctx.save();

    // 1. La estela (muy sutil y translúcida)
    // Usamos un gradiente que se ensancha un poco al final
    const gradient = ctx.createLinearGradient(x, y, x - tailLength, y - (tailLength * 0.1));
    gradient.addColorStop(0, 'rgba(255, 255, 255, 0.2)'); // Cabeza tenue
    gradient.addColorStop(0.5, 'rgba(200, 210, 220, 0.05)'); // Medio casi invisible
    gradient.addColorStop(1, 'rgba(0, 0, 0, 0)'); // Desvanecido total

    ctx.beginPath();
    ctx.strokeStyle = gradient;
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.moveTo(x, y);
    // Una línea que se va difuminando
    ctx.lineTo(x - tailLength, y - (tailLength * 0.1));
    ctx.stroke();

    // 2. El núcleo (un punto brillante pero pequeño)
    ctx.beginPath();
    const nucleusGlow = ctx.createRadialGradient(x, y, 0, x, y, 3);
    nucleusGlow.addColorStop(0, 'rgba(255, 255, 255, 0.8)');
    nucleusGlow.addColorStop(1, 'rgba(255, 255, 255, 0)');
    
    ctx.fillStyle = nucleusGlow;
    ctx.arc(x, y, 3, 0, Math.PI * 2);
    ctx.fill();

    //ctx.restore();
  }