import { useState, useEffect } from "react"
import { useRouter } from "next/router"
import Link from "next/link"
import Header from "../components/Header"
import Footer from "../components/Footer"
import toolsData from "../data/tools.json"
import BackgroundParticles from "../components/BackgroundParticles"

export default function Compare() {
    const router = useRouter()
    const [selectedTools, setSelectedTools] = useState([])
    const [simulationResults, setSimulationResults] = useState({}) // Store results by slug
    const [loading, setLoading] = useState({})
    const [searchTerm, setSearchTerm] = useState('')
    const [customPrompt, setCustomPrompt] = useState('')

    useEffect(() => {
        if (router.query.tools) {
            const slugs = router.query.tools.split(',')
            const tools = toolsData.tools.filter(t => slugs.includes(t.slug))
            setSelectedTools(tools)
        }
    }, [router.query.tools])

    const generateSimulatedResponse = (tool, prompt) => {
        const isCode = tool.expertise.toLowerCase().includes('code') || tool.expertise.toLowerCase().includes('programm')
        const isImage = tool.expertise.toLowerCase().includes('image') || tool.expertise.toLowerCase().includes('video') || tool.expertise.toLowerCase().includes('design')
        const isAudio = tool.expertise.toLowerCase().includes('voice') || tool.expertise.toLowerCase().includes('speech')

        let output = ""
        if (prompt) {
            if (isCode) {
                output = `// Generated code for: ${prompt}\n\nfunction solution() {\n  console.log("Processing ${prompt}...");\n  return true;\n}`
            } else if (isImage) {
                output = `[Image Generation]\nSubject: ${prompt}\nStyle: High Fidelity, 4K\nRender Time: 1.2s`
            } else if (isAudio) {
                output = `[Audio File Generated]\nScript: "${prompt}"\nVoice: AI Synthesized\nDuration: 0:15`
            } else {
                output = `Based on your request "${prompt}", here is the analysis:\n- Key Insight 1: Relevance found.\n- Key Insight 2: Optimization possible.\n(Full text content generated...)`
            }
        } else {
            output = tool.example_output || "No example available"
        }

        // Dynamic Score Calculation (Base score +/- random 0.5)
        const baseScore = tool.efficiency_score || 8.5
        const randomVar = (Math.random() * 1) - 0.5
        const dynamicScore = Math.max(1, Math.min(10, (baseScore + randomVar).toFixed(1)))

        return {
            output,
            score: dynamicScore,
            analysis: `Processed "${prompt || 'Example'}" using ${tool.name}'s ${tool.expertise} engine. Latency: ${Math.floor(Math.random() * 500 + 200)}ms.`
        }
    }

    const runSimulation = (slug) => {
        setLoading(prev => ({ ...prev, [slug]: true }))

        // Simulate API delay
        setTimeout(() => {
            const tool = selectedTools.find(t => t.slug === slug)
            const result = generateSimulatedResponse(tool, customPrompt)

            setLoading(prev => ({ ...prev, [slug]: false }))
            setSimulationResults(prev => ({
                ...prev,
                [slug]: result
            }))
        }, 1500 + Math.random() * 1000)
    }

    const runAllSimulations = () => {
        selectedTools.forEach(tool => runSimulation(tool.slug))
    }

    const getScoreColor = (score) => {
        if (score >= 9.0) return 'bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.5)]'
        if (score >= 8.0) return 'bg-cyan-500 shadow-[0_0_10px_rgba(6,182,212,0.5)]'
        if (score >= 7.0) return 'bg-yellow-500 shadow-[0_0_10px_rgba(234,179,8,0.5)]'
        return 'bg-red-500'
    }

    return (
        <div className="min-h-screen flex flex-col bg-ai-dark text-slate-200 selection:bg-cyan-500 selection:text-white">
            <BackgroundParticles />
            <Header searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

            <main className="flex-grow container mx-auto px-4 py-8 relative z-10">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-3xl font-bold font-mono bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
                        Compare AI Tools
                    </h1>
                    <button
                        onClick={() => router.back()}
                        className="px-4 py-2 border border-slate-600 text-slate-300 rounded hover:bg-slate-800 hover:text-white transition-all font-mono text-sm"
                    >
                        &larr; Back
                    </button>
                </div>

                {/* Shared Input Area */}
                {selectedTools.length > 0 && (
                    <div className="bg-ai-card backdrop-blur-xl p-8 rounded-2xl shadow-2xl border border-white/10 mb-10 max-w-4xl mx-auto">
                        <label className="block text-cyan-400 font-bold mb-3 font-mono text-lg">Test Prompt Simulator</label>
                        <div className="flex flex-col md:flex-row gap-4">
                            <input
                                type="text"
                                value={customPrompt}
                                onChange={(e) => setCustomPrompt(e.target.value)}
                                placeholder="Enter a prompt to test all tools (e.g., 'Write a poem about space')"
                                className="flex-grow p-4 bg-slate-900/50 border border-slate-700 rounded-xl focus:ring-2 focus:ring-cyan-500 outline-none text-white font-mono placeholder:text-slate-600"
                            />
                            <button
                                onClick={runAllSimulations}
                                className="px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white font-bold rounded-xl shadow-lg shadow-cyan-500/20 transition-all active:scale-95 whitespace-nowrap"
                            >
                                Run All Tests
                            </button>
                        </div>
                        <p className="text-xs text-slate-500 mt-3 font-mono flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                            Simulating backend environment via client-side logic.
                        </p>
                    </div>
                )}

                {selectedTools.length === 0 ? (
                    <div className="text-center py-32 text-slate-500">
                        <div className="text-6xl mb-4 opacity-20">📊</div>
                        <p className="text-xl">No tools selected for comparison.</p>
                        <p className="mt-4 text-sm">Select tools from the <Link href="/assistant"><a className="text-cyan-400 hover:underline">Assistant</a></Link> page.</p>
                    </div>
                ) : (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 overflow-x-auto pb-8">
                        {selectedTools.map(tool => {
                            const result = simulationResults[tool.slug]
                            const currentScore = result ? result.score : (tool.efficiency_score || 'N/A')

                            return (
                                <div key={tool.slug} className="bg-ai-card backdrop-blur-md rounded-2xl border border-white/10 flex flex-col overflow-hidden hover:border-cyan-500/30 transition-all duration-300">

                                    {/* Header */}
                                    <div className="p-6 border-b border-white/5 bg-slate-900/40">
                                        <h2 className="text-2xl font-bold text-white mb-1">{tool.name}</h2>
                                        <p className="text-sm text-cyan-400 font-mono mb-4">{tool.expertise}</p>
                                        <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${tool.pricing === 'Free' ? 'bg-green-500/20 text-green-300 border border-green-500/30' :
                                            tool.pricing === 'Paid' ? 'bg-red-500/20 text-red-300 border border-red-500/30' :
                                                'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                                            }`}>
                                            {tool.pricing}
                                        </span>
                                    </div>

                                    {/* Stats */}
                                    <div className="p-6 space-y-6 flex-grow">
                                        <div>
                                            <div className="flex justify-between mb-2">
                                                <span className="text-xs uppercase tracking-widest text-slate-400 font-mono">Efficiency Score</span>
                                                <span className="text-sm font-bold text-white">{currentScore}/10</span>
                                            </div>
                                            <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                                                <div
                                                    className={`h-full rounded-full ${getScoreColor(currentScore)} transition-all duration-1000 ease-out`}
                                                    style={{ width: `${(currentScore || 0) * 10}%` }}
                                                ></div>
                                            </div>
                                        </div>

                                        <div className="text-sm text-slate-400 leading-relaxed border-t border-white/5 pt-4">
                                            <p>{tool.description}</p>
                                        </div>

                                        {/* Simulation Area */}
                                        <div className="bg-black/80 rounded-lg p-4 font-mono text-sm mt-4 min-h-[240px] flex flex-col border border-slate-800 shadow-inner">
                                            <div className="mb-3 border-b border-slate-800 pb-2">
                                                <span className="text-[10px] text-slate-500 uppercase tracking-widest select-none">Input &gt;</span>
                                                <div className="mt-1 text-green-400 break-words text-xs">
                                                    {customPrompt || tool.example_input || "No input"}
                                                </div>
                                            </div>

                                            <div className="flex-grow flex items-center justify-center relative">
                                                {!result && !loading[tool.slug] && (
                                                    <button
                                                        onClick={() => runSimulation(tool.slug)}
                                                        className="px-5 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded border border-slate-600 hover:border-cyan-500 transition-all text-xs uppercase tracking-wider font-bold"
                                                    >
                                                        Run Simulation
                                                    </button>
                                                )}

                                                {loading[tool.slug] && (
                                                    <div className="flex flex-col items-center">
                                                        <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-cyan-500 mb-3"></div>
                                                        <span className="text-xs text-slate-500 blink">PROCESSING...</span>
                                                    </div>
                                                )}

                                                {result && (
                                                    <div className="w-full animate-fade-in text-xs">
                                                        <span className="text-[10px] text-slate-500 uppercase tracking-widest block mb-1 select-none">Analysis</span>
                                                        <div className="text-yellow-500 mb-3 italic opacity-80 border-l-2 border-yellow-500/50 pl-2">
                                                            {result.analysis}
                                                        </div>
                                                        <span className="text-[10px] text-slate-500 uppercase tracking-widest block mb-1 select-none">Output</span>
                                                        <div className="text-slate-300 whitespace-pre-wrap p-2 bg-slate-900/50 rounded border border-slate-800">
                                                            {result.output}
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </div>

                                    <div className="p-4 border-t border-white/5 text-center bg-slate-900/40">
                                        <a
                                            href={tool.website}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-cyan-400 hover:text-white transition-colors text-xs font-bold uppercase tracking-widest group"
                                        >
                                            Visit Website <span className="inline-block transform group-hover:translate-x-1 transition-transform">-&gt;</span>
                                        </a>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                )}
            </main>

            <Footer />
        </div>
    )
}

