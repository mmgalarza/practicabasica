export const draw = (ctx: CanvasRenderingContext2D, elapsed: number, props: any) => {
    const speedFactor = props.speed ?? 1.2 // Un poco más rápidos que los pájaros
    const count = Math.min(30, Math.max(5, props.cantidad || 15))
    const { width: w, height: h } = ctx.canvas

    for (let i = 0; i < count; i++) {
      const uniqueSeed = i * 743.12
      
      // Movimiento horizontal (de derecha a izquierda para variar, o mantén el % para un lado)
      const x = (uniqueSeed + elapsed * 0.07 * speedFactor) % (w + 150) - 75
      
      // El murciélago no vuela en línea recta, "cae" y sube (vuelo errático)
      const erraticY = Math.sin(elapsed * 0.002 + uniqueSeed) * 30 
      const y = (h * 0.4) + erraticY + (i * 8)
      
      const size = 3 + (i % 4)
      // Aleteo más rápido (frecuencia mayor: 0.02)
      const wingFlap = Math.sin(elapsed * 0.02 * speedFactor + uniqueSeed)
      
      ctx.beginPath()
      ctx.fillStyle = `rgba(20, 20, 30, ${0.6 + (i % 4) * 0.1})` // Casi negros
      
      // Cuerpo/Cabeza central pequeña
      ctx.arc(x, y, 1.5, 0, Math.PI * 2)
      
      // Ala izquierda con "picos"
      ctx.moveTo(x, y)
      ctx.quadraticCurveTo(x - size, y + (wingFlap * size * 2), x - size * 3, y + (wingFlap * size))
      ctx.lineTo(x - size * 1.5, y + (wingFlap * size * 0.5)) // El quiebro del ala
      ctx.lineTo(x, y)

      // Ala derecha con "picos"
      ctx.moveTo(x, y)
      ctx.quadraticCurveTo(x + size, y + (wingFlap * size * 2), x + size * 3, y + (wingFlap * size))
      ctx.lineTo(x + size * 1.5, y + (wingFlap * size * 0.5)) // El quiebro del ala
      ctx.lineTo(x, y)
      
      ctx.fill()
    }
  }