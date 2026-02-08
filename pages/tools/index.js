import { useState, useRef } from "react"
import Header from "../../components/Header"
import Footer from "../../components/Footer"
import toolsData from "../../data/tools.json"
import Link from "next/link"
import BackgroundParticles from "../../components/BackgroundParticles"

export default function ToolsIndex() {
    const [searchTerm, setSearchTerm] = useState('')
    const searchRef = useRef(null)

    const filteredTools = toolsData.tools.filter(tool =>
        tool.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        tool.expertise.toLowerCase().includes(searchTerm.toLowerCase()) ||
        tool.description.toLowerCase().includes(searchTerm.toLowerCase())
    )

    return (
        <div className="min-h-screen flex flex-col bg-ai-dark text-slate-200 font-sans selection:bg-cyan-500 selection:text-white">
            <BackgroundParticles />
            <Header searchTerm={searchTerm} setSearchTerm={setSearchTerm} searchRef={searchRef} />

            <main className="flex-grow container mx-auto px-4 py-12">
                <div className="flex flex-col md:flex-row justify-between items-center mb-10">
                    <div>
                        <h2 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-500 font-mono mb-2">
                            AI Tools Directory
                        </h2>
                        <p className="text-slate-400">Discover and compare the best AI tools for your workflow.</p>
                    </div>
                    <div className="mt-4 md:mt-0 text-sm font-mono text-slate-500 bg-slate-900/50 px-3 py-1 rounded border border-slate-700">
                        {filteredTools.length} Tools Available
                    </div>
                </div>

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {filteredTools.map((tool) => (
                        <Link key={tool.slug} href={`/tools/${tool.slug}`}>
                            <a className="group block p-6 bg-ai-card backdrop-blur-sm rounded-xl border border-white/5 hover:border-cyan-500/30 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/10 hover:-translate-y-1 relative overflow-hidden">
                                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>

                                <div className="relative z-10">
                                    <div className="flex justify-between items-start mb-4">
                                        <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors">{tool.name}</h3>
                                        <span className={`px-2 py-1 text-xs font-bold uppercase rounded font-mono ${tool.pricing === 'Free' ? 'bg-green-500/20 text-green-300' :
                                                tool.pricing === 'Paid' ? 'bg-red-500/20 text-red-300' :
                                                    'bg-blue-500/20 text-blue-300'
                                            }`}>
                                            {tool.pricing}
                                        </span>
                                    </div>

                                    <p className="text-xs text-cyan-300 mb-3 font-mono bg-cyan-900/20 inline-block px-2 py-1 rounded border border-cyan-500/20">
                                        {tool.expertise}
                                    </p>

                                    <p className="text-slate-400 line-clamp-3 text-sm leading-relaxed">
                                        {tool.description}
                                    </p>

                                    <div className="mt-4 flex items-center text-sm text-slate-500 font-medium group-hover:text-white transition-colors">
                                        View Details
                                        <span className="ml-1 transform group-hover:translate-x-1 transition-transform">&rarr;</span>
                                    </div>
                                </div>
                            </a>
                        </Link>
                    ))}

                    {filteredTools.length === 0 && (
                        <div className="col-span-full py-20 text-center">
                            <div className="text-6xl mb-4 opacity-20">🔍</div>
                            <p className="text-xl text-slate-400 font-mono">No tools found matching "{searchTerm}"</p>
                            <button
                                onClick={() => setSearchTerm('')}
                                className="mt-4 text-cyan-400 hover:text-white underline"
                            >
                                Clear search
                            </button>
                        </div>
                    )}
                </div>
            </main>

            <Footer />
        </div>
    )
}

