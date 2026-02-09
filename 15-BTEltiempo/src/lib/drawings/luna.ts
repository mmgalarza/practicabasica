  export const draw = (ctx: CanvasRenderingContext2D, elapsed: number, props: any) => {
    const speedFactor = props.speed ?? 0.1
    // El tick controla la velocidad del giro. 
    // 0.0002 es un valor tranquilo para que no parezca un ventilador.
    const tick = elapsed * (0.0002 * speedFactor) 
    const { width: w, height: h } = ctx.canvas
    
    const x = w * 0.5, y = 100, r = 35

    // 1. Dibujamos el brillo exterior (estático, no gira)
    const glow = ctx.createRadialGradient(x, y, r, x, y, r * 1.2)
    glow.addColorStop(0, 'rgba(200, 220, 255, 0.2)')
    glow.addColorStop(1, 'rgba(0, 0, 0, 0)')
    ctx.fillStyle = glow
    ctx.beginPath(); ctx.arc(x, y, r * 1.5, 0, Math.PI * 2); ctx.fill()

    // 2. Máscara para que las manchas no se salgan del círculo
    //ctx.save()
    ctx.beginPath()
    ctx.arc(x, y, r, 0, Math.PI * 2)
    ctx.clip()

    // 3. LA MAGIA DEL GIRO:
    // Trasladamos al centro de la luna para que el eje de rotación sea su propio centro
    ctx.translate(x, y)
    ctx.rotate(tick) 

    // 4. Dibujamos la base de la luna (en 0,0 porque ya trasladamos el contexto)
    ctx.fillStyle = '#d1d4d9'
    ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill()

    ctx.fillStyle = 'rgba(0, 0, 0, 0.12)'
    
    ctx.beginPath(); ctx.ellipse(-12, -8, 15, 10, 0.5, 0, Math.PI * 2); ctx.fill()
    ctx.beginPath(); ctx.ellipse(10, 12, 10, 6, -0.2, 0, Math.PI * 2); ctx.fill()
    ctx.beginPath(); ctx.arc(5, -15, 4, 0, Math.PI * 2); ctx.fill()

    //ctx.restore() // Restauramos TODO: el clip, el translate y el rotate
  }