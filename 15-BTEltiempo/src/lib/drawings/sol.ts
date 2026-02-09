  export const draw = (ctx: CanvasRenderingContext2D, elapsed: number, props: any) => {
    const speedFactor = props.speed ?? 1
    const tick = elapsed * (0.0005 * speedFactor)
    const { width: w, height: h } = ctx.canvas
    const sunStrength = Math.min(100, Math.max(0, props.cantidad || 50)) / 100

    const sunX = w * 0.8
    const sunY = h * 0.2
    
    ctx.globalCompositeOperation = 'screen'

    // Resplandor
    const outerGlowSize = 200 + (sunStrength * 200)
    const outerGlow = ctx.createRadialGradient(sunX, sunY, 0, sunX, sunY, outerGlowSize)
    outerGlow.addColorStop(0, `rgba(255, 180, 100, ${0.3 * sunStrength})`)
    outerGlow.addColorStop(1, 'rgba(0, 0, 0, 0)')
    ctx.fillStyle = outerGlow
    ctx.fillRect(0, 0, w, h)

    // Rayos
    //ctx.save()
    ctx.translate(sunX, sunY)
    ctx.rotate(tick)
    const rayCount = Math.floor(8 + (sunStrength * 8))
    for (let i = 0; i < rayCount; i++) {
      ctx.rotate((Math.PI * 2) / rayCount)
      const rayLength = 150 + (sunStrength * 150)
      const rayGrad = ctx.createLinearGradient(0, 0, 0, rayLength)
      rayGrad.addColorStop(0, `rgba(255, 255, 200, ${0.15 * sunStrength})`)
      rayGrad.addColorStop(1, 'rgba(255, 150, 50, 0)')
      ctx.fillStyle = rayGrad
      ctx.beginPath()
      ctx.moveTo(-10, 0); ctx.lineTo(10, 0); ctx.lineTo(0, rayLength);
      ctx.fill()
    }
    //ctx.restore()
  }