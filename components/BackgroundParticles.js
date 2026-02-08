import { useEffect, useRef } from "react"

export default function BackgroundParticles() {
    const canvasRef = useRef(null)

    useEffect(() => {
        const canvas = canvasRef.current
        if (!canvas) return
        const ctx = canvas.getContext("2d")
        let animationFrameId

        const resize = () => {
            canvas.width = window.innerWidth
            canvas.height = window.innerHeight
        }
        window.addEventListener("resize", resize)
        resize()

        const particles = []
        const particleCount = 60 // Increased density slightly

        for (let i = 0; i < particleCount; i++) {
            particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                vx: (Math.random() - 0.5) * 0.3, // Slower, smoother movement
                vy: (Math.random() - 0.5) * 0.3,
                size: Math.random() * 2 + 1,
                color: Math.random() > 0.5 ? "rgba(34, 211, 238," : "rgba(168, 85, 247," // Mix of Cyan and Purple
            })
        }

        const draw = () => {
            // Create a "trail" effect or just clear
            ctx.clearRect(0, 0, canvas.width, canvas.height)

            // Draw gradient background directly on canvas if needed, or rely on CSS
            // We'll rely on the CSS class for the background gradient to be more performant

            particles.forEach((p, i) => {
                p.x += p.vx
                p.y += p.vy

                // Wrap around screen
                if (p.x < 0) p.x = canvas.width
                if (p.x > canvas.width) p.x = 0
                if (p.y < 0) p.y = canvas.height
                if (p.y > canvas.height) p.y = 0

                // Draw Particle
                ctx.beginPath()
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
                ctx.fillStyle = p.color + " 0.6)"
                ctx.fill()

                // Draw Connections
                particles.slice(i + 1).forEach(p2 => {
                    const dx = p.x - p2.x
                    const dy = p.y - p2.y
                    const dist = Math.sqrt(dx * dx + dy * dy)

                    if (dist < 150) {
                        ctx.beginPath()
                        ctx.strokeStyle = `rgba(100, 149, 237, ${0.15 * (1 - dist / 150)})` // Subtle blue web
                        ctx.lineWidth = 0.5
                        ctx.moveTo(p.x, p.y)
                        ctx.lineTo(p2.x, p2.y)
                        ctx.stroke()
                    }
                })
            })

            animationFrameId = requestAnimationFrame(draw)
        }

        draw()

        return () => {
            window.removeEventListener("resize", resize)
            cancelAnimationFrame(animationFrameId)
        }
    }, [])

    return (
        <canvas
            ref={canvasRef}
            className="fixed top-0 left-0 w-full h-full -z-10 pointer-events-none bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-slate-900 via-[#0f172a] to-black"
        />
    )
}

