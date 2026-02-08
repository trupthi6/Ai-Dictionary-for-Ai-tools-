import Header from "../../components/Header"
import Footer from "../../components/Footer"
import toolsData from "../../data/tools.json"
import Link from "next/link"
import BackgroundParticles from "../../components/BackgroundParticles"
import { useState, useRef } from "react"

export async function getStaticPaths() {
    const paths = toolsData.tools.map((tool) => ({
        params: { slug: tool.slug },
    }))

    return { paths, fallback: false }
}

export async function getStaticProps({ params }) {
    const tool = toolsData.tools.find((t) => t.slug === params.slug)

    return {
        props: {
            tool,
        },
    }
}

export default function ToolDetail({ tool }) {
    const [searchTerm, setSearchTerm] = useState('')
    const searchRef = useRef(null)

    return (
        <div className="min-h-screen flex flex-col bg-ai-dark text-slate-200 font-sans selection:bg-cyan-500 selection:text-white">
            <BackgroundParticles />
            <Header searchTerm={searchTerm} setSearchTerm={setSearchTerm} searchRef={searchRef} />

            <main className="flex-grow container mx-auto px-4 py-12">
                <Link href="/tools">
                    <a className="inline-flex items-center text-slate-400 hover:text-cyan-400 transition-colors mb-8 font-mono text-sm">
                        &larr; Back to Directory
                    </a>
                </Link>

                <div className="max-w-4xl mx-auto">
                    {/* Hero Card */}
                    <div className="bg-ai-card backdrop-blur-xl rounded-2xl border border-white/10 p-8 md:p-12 shadow-2xl mb-8 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full filter blur-3xl -translate-y-1/2 translate-x-1/2"></div>

                        <div className="relative z-10">
                            <div className="flex flex-col md:flex-row justify-between items-start gap-6 mb-6">
                                <div>
                                    <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">{tool.name}</h1>
                                    <div className="flex items-center gap-3">
                                        <span className="text-cyan-400 font-mono text-lg">{tool.expertise}</span>
                                        <span className="text-slate-600">•</span>
                                        <span className={`px-2 py-0.5 text-xs font-bold uppercase rounded font-mono ${tool.pricing === 'Free' ? 'bg-green-500/20 text-green-300' :
                                                tool.pricing === 'Paid' ? 'bg-red-500/20 text-red-300' :
                                                    'bg-blue-500/20 text-blue-300'
                                            }`}>
                                            {tool.pricing}
                                        </span>
                                    </div>
                                </div>
                                <a
                                    href={tool.website}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white font-bold rounded-lg shadow-lg hover:shadow-cyan-500/25 transition-all text-center whitespace-nowrap"
                                >
                                    Visit Website ↗
                                </a>
                            </div>

                            <p className="text-lg text-slate-300 leading-relaxed max-w-3xl">
                                {tool.description}
                            </p>
                        </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8">
                        {/* Use Cases */}
                        {tool.use_cases && (
                            <div className="bg-slate-900/50 rounded-xl border border-white/5 p-6 md:p-8">
                                <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                                    <span className="text-cyan-500">⚡</span> Ideal Use Cases
                                </h3>
                                <ul className="space-y-3">
                                    {tool.use_cases.map((useCase, i) => (
                                        <li key={i} className="flex items-start gap-3 text-slate-300">
                                            <svg className="w-5 h-5 text-cyan-500/50 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                                            <span>{useCase}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        {/* Getting Started */}
                        {tool.getting_started && (
                            <div className="bg-slate-900/50 rounded-xl border border-white/5 p-6 md:p-8">
                                <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                                    <span className="text-purple-500">🚀</span> Quick Start
                                </h3>
                                <div className="space-y-6">
                                    {tool.getting_started.map((step, i) => (
                                        <div key={i} className="flex gap-4">
                                            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-sm font-bold text-slate-400 font-mono">
                                                {i + 1}
                                            </div>
                                            <p className="text-slate-300 pt-1 text-sm">{step}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    )
}
