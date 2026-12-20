import { useEffect, useRef } from 'react'

export const useCameraButtonAnimation = (canvasRef: React.RefObject<HTMLCanvasElement | null>) => {
  const animationIdRef = useRef<number | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // Set canvas size to match container
    const updateCanvasSize = () => {
      const dpr = window.devicePixelRatio || 1
      const rect = canvas.getBoundingClientRect()
      canvas.width = rect.width * dpr
      canvas.height = rect.height * dpr
      ctx.scale(dpr, dpr)
    }

    updateCanvasSize()

    let time = 0

    const drawCamera = () => {
      const width = canvas.width / (window.devicePixelRatio || 1)
      const height = canvas.height / (window.devicePixelRatio || 1)
      const centerX = width / 2
      const centerY = height / 2

      // Clear canvas with transparent background
      ctx.clearRect(0, 0, width, height)

      // Save context for transformations
      ctx.save()
      ctx.translate(centerX, centerY)

      // Smooth rotation
      const rotationZ = time * 0.008
      const scale = 0.95 + Math.sin(time * 0.001) * 0.08

      ctx.rotate(rotationZ)
      ctx.scale(scale, scale)

      // Draw mini camera
      drawMiniCamera(ctx, time)

      ctx.restore()

      time++
      animationIdRef.current = requestAnimationFrame(drawCamera)
    }

    const drawMiniCamera = (ctx: CanvasRenderingContext2D, time: number) => {
      // Mini camera body - compact version
      const bodyGradient = ctx.createLinearGradient(-25, -15, 25, 15)
      bodyGradient.addColorStop(0, '#1a1a1a')
      bodyGradient.addColorStop(0.5, '#2a2a2a')
      bodyGradient.addColorStop(1, '#0a0a0a')
      ctx.fillStyle = bodyGradient
      ctx.beginPath()
      ctx.roundRect(-28, -15, 56, 50, [8, 8, 5, 5])
      ctx.fill()

      // Metallic highlight
      ctx.fillStyle = 'rgba(255, 255, 255, 0.12)'
      ctx.beginPath()
      ctx.roundRect(-26, -13, 20, 10, [6, 0, 0, 0])
      ctx.fill()

      // Lens mount
      const mountGradient = ctx.createRadialGradient(-5, -18, 0, 0, -18, 15)
      mountGradient.addColorStop(0, '#d4a574')
      mountGradient.addColorStop(0.5, '#8b7355')
      mountGradient.addColorStop(1, '#654321')
      ctx.fillStyle = mountGradient
      ctx.beginPath()
      ctx.arc(0, -18, 12, 0, Math.PI * 2)
      ctx.fill()

      // Lens inner
      ctx.fillStyle = '#1a1a1a'
      ctx.beginPath()
      ctx.arc(0, -18, 9, 0, Math.PI * 2)
      ctx.fill()

      // Lens front - glossy with pink glow
      const lensGradient = ctx.createRadialGradient(-3, -20, 4, -3, -18, 10)
      lensGradient.addColorStop(0, 'rgba(220, 38, 123, 0.25)')
      lensGradient.addColorStop(0.4, 'rgba(100, 50, 100, 0.15)')
      lensGradient.addColorStop(0.8, 'rgba(0, 0, 0, 0.5)')
      lensGradient.addColorStop(1, 'rgba(0, 0, 0, 0.8)')
      ctx.fillStyle = lensGradient
      ctx.beginPath()
      ctx.arc(0, -18, 8, 0, Math.PI * 2)
      ctx.fill()

      // Animated aperture
      const apertureSize = 3 + Math.sin(time * 0.002) * 1.5
      ctx.strokeStyle = `rgba(220, 38, 123, ${0.3 + Math.sin(time * 0.002) * 0.15})`
      ctx.lineWidth = 1
      for (let i = 0; i < 6; i++) {
        const angle = (i / 6) * Math.PI * 2 + time * 0.001
        ctx.beginPath()
        ctx.arc(0, -18, apertureSize, angle, angle + Math.PI / 6)
        ctx.stroke()
      }

      // Lens shine
      ctx.fillStyle = 'rgba(255, 255, 255, 0.25)'
      ctx.beginPath()
      ctx.arc(-3, -22, 2.5, 0, Math.PI * 2)
      ctx.fill()

      // Pink particle effect
      ctx.save()
      for (let i = 0; i < 4; i++) {
        const angle = (time * 0.003 + (i / 4) * Math.PI * 2) % (Math.PI * 2)
        const distance = 25 + Math.sin(time * 0.001 + i) * 5
        const x = Math.cos(angle) * distance
        const y = Math.sin(angle) * distance
        const size = 1 + Math.sin(time * 0.003 + i) * 0.8

        ctx.fillStyle = `rgba(220, 38, 123, ${0.3 + Math.sin(time * 0.002 + i) * 0.2})`
        ctx.beginPath()
        ctx.arc(x, y, size, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.restore()

      // Subtle glow
      const glowGradient = ctx.createRadialGradient(0, 0, 0, 0, 0, 40)
      glowGradient.addColorStop(0, 'rgba(220, 38, 123, 0.05)')
      glowGradient.addColorStop(1, 'rgba(220, 38, 123, 0)')
      ctx.fillStyle = glowGradient
      ctx.beginPath()
      ctx.arc(0, 0, 40, 0, Math.PI * 2)
      ctx.fill()
    }

    drawCamera()

    const handleResize = updateCanvasSize
    window.addEventListener('resize', handleResize)

    return () => {
      if (animationIdRef.current) {
        cancelAnimationFrame(animationIdRef.current)
      }
      window.removeEventListener('resize', handleResize)
    }
  }, [canvasRef])
}
