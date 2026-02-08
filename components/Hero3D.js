import { useRef } from "react"
import { motion, useMotionValue, useTransform } from "framer-motion"

export default function Hero3D() {
    const cardRef = useRef(null)
    const x = useMotionValue(0)
    const y = useMotionValue(0)

    const rotateX = useTransform(y, [-300, 300], [10, -10])
    const rotateY = useTransform(x, [-300, 300], [-10, 10])

    const handleMouseMove = (e) => {
        const rect = cardRef.current.getBoundingClientRect()
        const centerX = rect.left + rect.width / 2
        const centerY = rect.top + rect.height / 2
        x.set(e.clientX - centerX)
        y.set(e.clientY - centerY)
    }

    return (
        <div className="relative w-full h-[600px] flex items-center justify-center overflow-hidden perspective-1000">
            {/* Floating Elements (Background) */}
            <motion.div
                animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-20 left-10 w-24 h-24 bg-purple-500 rounded-full mix-blend-screen filter blur-3xl opacity-40 animate-pulse"
            />
            <motion.div
                animate={{ y: [0, 30, 0], rotate: [0, -5, 0] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute bottom-20 right-10 w-32 h-32 bg-cyan-500 rounded-full mix-blend-screen filter blur-3xl opacity-40 animate-pulse"
            />

            {/* 3D Card */}
            <motion.div
                ref={cardRef}
                style={{ rotateX, rotateY, z: 100 }}
                onMouseMove={handleMouseMove}
                onMouseLeave={() => { x.set(0); y.set(0) }}
                className="relative z-10 w-full max-w-5xl bg-slate-900/40 backdrop-blur-xl border border-white/10 rounded-3xl shadow-2xl p-12 text-center cursor-pointer transform-preserve-3d group"
            >
                {/* Content Container - Removed layout animations that conflict with GSAP */}
                <div className="transform-preserve-3d relative z-20">

                    {/* Title with Branch Icon */}
                    <div className="flex items-center justify-center gap-4 mb-6">
                        <div className="p-3 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl shadow-lg shadow-cyan-500/30">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                            </svg>
                        </div>
                        <h1 className="text-6xl md:text-8xl font-bold text-white tracking-tight drop-shadow-2xl">
                            AI<span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Dictionary</span>
                        </h1>
                    </div>

                    <p className="text-xl md:text-2xl text-slate-300 mb-10 max-w-3xl mx-auto font-light leading-relaxed">
                        Navigate the <span className="font-semibold text-cyan-300">neural network</span> of artificial intelligence terminology and tools.
                    </p>

                    <div className="flex justify-center gap-6">
                        <a
                            href="/tools"
                            className="px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-full text-white font-bold shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/50 transition-all text-lg"
                        >
                            Explore Tools
                        </a>
                        <a
                            href="/assistant"
                            className="px-8 py-4 bg-white/5 border border-white/10 rounded-full text-white font-bold backdrop-blur-md hover:bg-white/10 transition-all text-lg"
                        >
                            Ask Assistant
                        </a>
                    </div>
                </div>

                {/* Decorative Elements */}
                <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/5 via-transparent to-purple-500/5 rounded-3xl pointer-events-none" />

            </motion.div>
        </div>
    )
}

