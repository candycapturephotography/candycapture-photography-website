import { motion } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'
import { useBooking } from '../context/BookingContext'

export default function CameraAnimation() {
  const { openBooking } = useBooking()
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [isHovered, setIsHovered] = useState(false)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // Set canvas size
    const dpr = window.devicePixelRatio || 1
    const rect = canvas.getBoundingClientRect()
    canvas.width = rect.width * dpr
    canvas.height = rect.height * dpr
    ctx.scale(dpr, dpr)

    let animationId: number
    let time = 0

    const drawCamera = () => {
      const width = rect.width
      const height = rect.height
      const centerX = width / 2
      const centerY = height / 2

      // Clear canvas with gradient background
      const gradient = ctx.createLinearGradient(0, 0, width, height)
      gradient.addColorStop(0, 'rgba(255, 255, 255, 0.95)')
      gradient.addColorStop(1, 'rgba(255, 240, 245, 0.95)')
      ctx.fillStyle = gradient
      ctx.fillRect(0, 0, width, height)

      // Save context for transformations
      ctx.save()
      ctx.translate(centerX, centerY)

      // Smooth rotation based on time
      const rotationX = Math.sin(time * 0.0015) * 0.3
      const rotationZ = time * 0.0008

      // Simple 3D projection
      const scale = 1 + Math.sin(time * 0.001) * 0.1

      // Apply transformations
      ctx.rotate(rotationZ)
      ctx.scale(scale, scale)

      // Draw camera body (simplified 3D effect)
      drawCameraBody(ctx, rotationX, time)

      // Draw lens with cinematic effect
      drawLens(ctx, time)

      // Draw light effects
      drawLightEffects(ctx, time, centerX, centerY)

      ctx.restore()

      time++
      animationId = requestAnimationFrame(drawCamera)
    }

    const drawCameraBody = (ctx: CanvasRenderingContext2D, rotationX: number, time: number) => {
      // Camera body shadow
      const shadowGradient = ctx.createRadialGradient(0, 0, 0, 0, 0, 120)
      shadowGradient.addColorStop(0, 'rgba(220, 38, 123, 0.08)')
      shadowGradient.addColorStop(1, 'rgba(220, 38, 123, 0)')
      ctx.fillStyle = shadowGradient
      ctx.beginPath()
      ctx.ellipse(0, 60, 150, 80, 0, 0, Math.PI * 2)
      ctx.fill()

      // Main camera body - glossy black
      const bodyGradient = ctx.createLinearGradient(-60, -40, 60, 40)
      bodyGradient.addColorStop(0, '#1a1a1a')
      bodyGradient.addColorStop(0.3, '#2a2a2a')
      bodyGradient.addColorStop(0.7, '#1a1a1a')
      bodyGradient.addColorStop(1, '#0a0a0a')
      ctx.fillStyle = bodyGradient
      ctx.beginPath()
      ctx.roundRect(-70, -40, 140, 120, [15, 15, 10, 10])
      ctx.fill()

      // Metallic highlight on body
      ctx.fillStyle = 'rgba(255, 255, 255, 0.15)'
      ctx.beginPath()
      ctx.roundRect(-68, -38, 50, 30, [12, 0, 0, 0])
      ctx.fill()

      // Lens mount (metallic)
      const mountGradient = ctx.createRadialGradient(-10, -50, 0, 0, -50, 40)
      mountGradient.addColorStop(0, '#d4a574')
      mountGradient.addColorStop(0.5, '#8b7355')
      mountGradient.addColorStop(1, '#654321')
      ctx.fillStyle = mountGradient
      ctx.beginPath()
      ctx.arc(0, -50, 35, 0, Math.PI * 2)
      ctx.fill()

      // Lens mount inner circle
      ctx.fillStyle = '#1a1a1a'
      ctx.beginPath()
      ctx.arc(0, -50, 28, 0, Math.PI * 2)
      ctx.fill()

      // Top plate details
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)'
      ctx.lineWidth = 2
      ctx.beginPath()
      ctx.moveTo(-60, -30)
      ctx.lineTo(60, -30)
      ctx.stroke()

      // Right side highlight (depth effect)
      const sideGradient = ctx.createLinearGradient(70, -40, 90, 40)
      sideGradient.addColorStop(0, 'rgba(255, 182, 193, 0.1)')
      sideGradient.addColorStop(1, 'rgba(220, 38, 123, 0.05)')
      ctx.fillStyle = sideGradient
      ctx.fillRect(70, -40, 15, 120)
    }

    const drawLens = (ctx: CanvasRenderingContext2D, time: number) => {
      // Lens front surface - glossy
      const lensGradient = ctx.createRadialGradient(-10, -55, 10, -10, -50, 30)
      lensGradient.addColorStop(0, 'rgba(220, 38, 123, 0.3)')
      lensGradient.addColorStop(0.4, 'rgba(100, 50, 100, 0.2)')
      lensGradient.addColorStop(0.8, 'rgba(0, 0, 0, 0.6)')
      lensGradient.addColorStop(1, 'rgba(0, 0, 0, 0.9)')
      ctx.fillStyle = lensGradient
      ctx.beginPath()
      ctx.arc(0, -50, 25, 0, Math.PI * 2)
      ctx.fill()

      // Aperture effect - animated
      const apertureSize = 8 + Math.sin(time * 0.002) * 3
      ctx.strokeStyle = `rgba(220, 38, 123, ${0.4 + Math.sin(time * 0.002) * 0.2})`
      ctx.lineWidth = 2
      for (let i = 0; i < 6; i++) {
        const angle = (i / 6) * Math.PI * 2 + time * 0.001
        ctx.beginPath()
        ctx.arc(0, -50, apertureSize, angle, angle + Math.PI / 6)
        ctx.stroke()
      }

      // Lens shine/reflection
      ctx.fillStyle = 'rgba(255, 255, 255, 0.3)'
      ctx.beginPath()
      ctx.arc(-8, -58, 6, 0, Math.PI * 2)
      ctx.fill()

      ctx.fillStyle = 'rgba(255, 182, 193, 0.4)'
      ctx.beginPath()
      ctx.arc(-2, -48, 4, 0, Math.PI * 2)
      ctx.fill()
    }

    const drawLightEffects = (ctx: CanvasRenderingContext2D, time: number, centerX: number, centerY: number) => {
      // Outer glow effect
      const glowGradient = ctx.createRadialGradient(0, 0, 0, 0, 0, 200)
      glowGradient.addColorStop(0, 'rgba(220, 38, 123, 0.08)')
      glowGradient.addColorStop(0.5, 'rgba(220, 38, 123, 0.02)')
      glowGradient.addColorStop(1, 'rgba(220, 38, 123, 0)')
      ctx.fillStyle = glowGradient
      ctx.beginPath()
      ctx.arc(0, 0, 180, 0, Math.PI * 2)
      ctx.fill()

      // Animated particles
      ctx.save()
      for (let i = 0; i < 8; i++) {
        const angle = (time * 0.002 + (i / 8) * Math.PI * 2) % (Math.PI * 2)
        const distance = 100 + Math.sin(time * 0.001 + i) * 20
        const x = Math.cos(angle) * distance
        const y = Math.sin(angle) * distance
        const size = 2 + Math.sin(time * 0.003 + i) * 1.5

        // Pink particles
        ctx.fillStyle = `rgba(220, 38, 123, ${0.4 + Math.sin(time * 0.002 + i) * 0.3})`
        ctx.beginPath()
        ctx.arc(x, y, size, 0, Math.PI * 2)
        ctx.fill()

        // White particle shine
        ctx.fillStyle = `rgba(255, 255, 255, ${0.3 + Math.sin(time * 0.002 + i) * 0.2})`
        ctx.beginPath()
        ctx.arc(x - 1, y - 1, size / 2, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.restore()

      // Center light beam effect
      const beamGradient = ctx.createLinearGradient(0, -80, 0, 80)
      beamGradient.addColorStop(0, 'rgba(220, 38, 123, 0)')
      beamGradient.addColorStop(0.5, 'rgba(220, 38, 123, 0.08)')
      beamGradient.addColorStop(1, 'rgba(220, 38, 123, 0)')
      ctx.fillStyle = beamGradient
      ctx.fillRect(-15, -80, 30, 160)
    }

    drawCamera()

    const handleResize = () => {
      const newRect = canvas.getBoundingClientRect()
      canvas.width = newRect.width * dpr
      canvas.height = newRect.height * dpr
      ctx.scale(dpr, dpr)
    }

    window.addEventListener('resize', handleResize)
    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  return (
    <section className="relative w-full py-20 md:py-32 bg-gradient-to-b from-white via-white to-cream overflow-hidden">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12 md:mb-16"
          >
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold text-neutral-900 mb-4">
              Ready to Capture Your
              <br />
              <span className="text-candy-pink">Perfect Moment?</span>
            </h2>
            <p className="text-neutral-600 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
              Experience professional photography that tells your unique story with cinematic precision and artistic vision.
            </p>
          </motion.div>

          {/* Camera Animation Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="relative bg-white rounded-2xl overflow-hidden shadow-2xl"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            {/* Canvas for camera animation */}
            <canvas
              ref={canvasRef}
              className="w-full h-64 md:h-80 lg:h-96 block"
              style={{ touchAction: 'none' }}
            />

            {/* CTA Button Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: isHovered ? 1 : 0.9 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0 flex items-center justify-center bg-gradient-to-t from-black/40 via-black/10 to-transparent pointer-events-none"
            >
              <motion.button
                onClick={openBooking}
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.96 }}
                className="relative pointer-events-auto group"
              >
                <div className="relative overflow-hidden px-10 md:px-16 py-4 md:py-5 bg-gradient-to-r from-candy-pink to-pink-500 text-white font-semibold text-base md:text-lg tracking-wider text-center shadow-2xl rounded-full border border-pink-300/40">
                  {/* Premium overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  {/* Text */}
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    <span>Book Your Session</span>
                  </span>
                  
                  {/* Glow effect */}
                  <div className="absolute -inset-1 bg-gradient-to-r from-candy-pink to-pink-500 opacity-0 group-hover:opacity-30 blur transition-opacity duration-300 -z-10 rounded-full" />
                </div>
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Bottom Text */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-center text-neutral-600 text-sm md:text-base mt-8 px-4"
          >
            Professional photography sessions tailored to your vision. 
            <br className="hidden md:block" />
            Let's create something extraordinary together.
          </motion.p>
        </div>
      </div>
    </section>
  )
}
