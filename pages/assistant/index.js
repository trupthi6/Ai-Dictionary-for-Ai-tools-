import { useState, useRef, useEffect } from "react"
import Header from "../../components/Header"
import Footer from "../../components/Footer"
import toolsData from "../../data/tools.json"
import Link from "next/link"
import { useRouter } from "next/router"
import BackgroundParticles from "../../components/BackgroundParticles"

export default function Assistant() {
    const router = useRouter()
    const [messages, setMessages] = useState([
        {
            role: 'bot',
            text: "Hi! I'm your AI Assistant. Describe the work you want to do (e.g., 'I want to edit a video' or 'I need help writing code'), and I'll suggest the best tool for you."
        }
    ])
    const [input, setInput] = useState('')
    const [isTyping, setIsTyping] = useState(false)
    const [searchTerm, setSearchTerm] = useState('')
    const [selectedForCompare, setSelectedForCompare] = useState([])

    const searchRef = useRef(null)
    const messagesEndRef = useRef(null)

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
    }

    useEffect(() => {
        scrollToBottom()
    }, [messages])

    const toggleCompare = (slug) => {
        if (selectedForCompare.includes(slug)) {
            setSelectedForCompare(prev => prev.filter(s => s !== slug))
        } else {
            if (selectedForCompare.length < 3) {
                setSelectedForCompare(prev => [...prev, slug])
            } else {
                alert("You can compare up to 3 tools at a time.")
            }
        }
    }

    const goToCompare = () => {
        router.push(`/compare?tools=${selectedForCompare.join(',')}`)
    }

    const findBestTools = (query) => {
        const q = query.toLowerCase()
        // Match against name, expertise, description, and use_cases
        const matches = toolsData.tools.filter(tool => {
            const matchName = tool.name.toLowerCase().includes(q)
            const matchExpertise = tool.expertise.toLowerCase().includes(q)
            const matchDesc = tool.description.toLowerCase().includes(q)
            // Check if any use case matches individual words in the query
            const queryWords = q.split(' ').filter(w => w.length > 3)
            const matchUseCase = tool.use_cases?.some(uc =>
                uc.toLowerCase().includes(q) || queryWords.some(w => uc.toLowerCase().includes(w))
            )

            return matchName || matchExpertise || matchDesc || matchUseCase
        })

        // Sort by relevance (exact matches first)
        return matches.sort((a, b) => {
            const aExact = a.use_cases?.some(uc => uc.toLowerCase().includes(q))
            const bExact = b.use_cases?.some(uc => uc.toLowerCase().includes(q))
            return bExact - aExact
        }).slice(0, 3) // Return top 3
    }

    const handleSend = async (e) => {
        e.preventDefault()
        if (!input.trim()) return

        const userMsg = { role: 'user', text: input }
        setMessages(prev => [...prev, userMsg])
        setInput('')
        setIsTyping(true)

        // Simulate network delay
        setTimeout(() => {
            const tools = findBestTools(userMsg.text)
            let botMsg

            if (tools.length > 0) {
                botMsg = {
                    role: 'bot',
                    text: `Here are the best tools I found for "${userMsg.text}":`,
                    recommendations: tools
                }
            } else {
                botMsg = {
                    role: 'bot',
                    text: "I couldn't find a specific tool for that. Could you try describing your task differently? (Try 'generate images', 'write code', 'edit text')"
                }
            }

            setMessages(prev => [...prev, botMsg])
            setIsTyping(false)
        }, 1000)
    }

    return (
        <div className="min-h-screen lg:h-screen flex flex-col bg-ai-dark text-slate-200">
            <BackgroundParticles />
            <Header searchTerm={searchTerm} setSearchTerm={setSearchTerm} searchRef={searchRef} />

            <main className="flex-grow container mx-auto px-4 py-8 flex flex-col max-w-4xl relative z-10">
                <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-500 mb-6 font-mono text-center drop-shadow-lg">
                    AI Consultant
                </h2>

                <div className="flex-grow bg-slate-900/80 backdrop-blur-md rounded-2xl shadow-2xl border border-white/10 overflow-hidden flex flex-col h-[600px] mb-8">
                    {/* Chat Area */}
                    <div className="flex-grow overflow-y-auto p-6 space-y-6 scrollbar-thin scrollbar-thumb-slate-700">
                        {messages.map((msg, idx) => (
                            <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                <div className={`max-w-[85%] rounded-2xl p-5 shadow-lg ${msg.role === 'user'
                                        ? 'bg-gradient-to-br from-blue-600 to-cyan-600 text-white rounded-tr-none'
                                        : 'bg-slate-800 text-slate-200 rounded-tl-none border border-slate-700'
                                    }`}>
                                    <p className="text-lg leading-relaxed">{msg.text}</p>

                                    {/* Recommendations Cards */}
                                    {msg.recommendations && (
                                        <div className="mt-4 space-y-4">
                                            {msg.recommendations.map(tool => (
                                                <div key={tool.slug} className={`bg-slate-900/50 p-4 rounded-xl border transition-all ${selectedForCompare.includes(tool.slug) ? 'border-cyan-500 shadow-lg shadow-cyan-500/20' : 'border-slate-700 hover:border-slate-600'}`}>
                                                    <div className="flex justify-between items-start">
                                                        <div className="flex items-center gap-3">
                                                            <input
                                                                type="checkbox"
                                                                checked={selectedForCompare.includes(tool.slug)}
                                                                onChange={() => toggleCompare(tool.slug)}
                                                                className="w-5 h-5 text-cyan-500 rounded bg-slate-800 border-slate-600 focus:ring-cyan-500 focus:ring-offset-slate-900"
                                                            />
                                                            <h4 className="font-bold text-cyan-400 text-lg">{tool.name}</h4>
                                                        </div>
                                                        <span className={`px-2 py-1 text-xs font-bold uppercase rounded font-mono ${tool.pricing === 'Free' ? 'bg-green-500/20 text-green-300' :
                                                                tool.pricing === 'Paid' ? 'bg-red-500/20 text-red-300' :
                                                                    'bg-blue-500/20 text-blue-300'
                                                            }`}>
                                                            {tool.pricing}
                                                        </span>
                                                    </div>
                                                    <p className="text-sm text-slate-400 mt-2 mb-3 ml-8">{tool.description}</p>

                                                    {tool.getting_started && (
                                                        <div className="bg-black/20 p-3 rounded mt-2 ml-8 border border-white/5">
                                                            <p className="font-bold text-xs text-slate-500 uppercase mb-2 font-mono">Quick Start:</p>
                                                            <ol className="list-decimal list-inside text-sm space-y-1 text-slate-300">
                                                                {tool.getting_started.slice(0, 3).map((step, i) => (
                                                                    <li key={i}>{step}</li>
                                                                ))}
                                                            </ol>
                                                        </div>
                                                    )}

                                                    <div className="flex justify-between items-center mt-4 ml-8">
                                                        <Link href={`/tools/${tool.slug}`}>
                                                            <a className="text-sm text-cyan-400 hover:text-white font-mono flex items-center gap-1 group">
                                                                View Details
                                                                <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
                                                            </a>
                                                        </Link>
                                                        <button
                                                            onClick={() => toggleCompare(tool.slug)}
                                                            className="text-xs text-slate-500 hover:text-cyan-400 underline transition-colors"
                                                        >
                                                            {selectedForCompare.includes(tool.slug) ? 'Remove from Compare' : 'Add to Compare'}
                                                        </button>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                        {isTyping && (
                            <div className="flex justify-start">
                                <div className="bg-slate-800 rounded-lg p-4 text-slate-500 italic flex gap-2 items-center">
                                    <span className="w-2 h-2 bg-slate-500 rounded-full animate-bounce"></span>
                                    <span className="w-2 h-2 bg-slate-500 rounded-full animate-bounce delay-100"></span>
                                    <span className="w-2 h-2 bg-slate-500 rounded-full animate-bounce delay-200"></span>
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Input Area */}
                    <form onSubmit={handleSend} className="p-4 border-t border-white/10 bg-slate-900/50 backdrop-blur-md">
                        <div className="flex space-x-4">
                            <input
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                placeholder="Describe what you want to do..."
                                className="flex-grow p-4 bg-slate-800 border border-slate-700 text-white rounded-xl focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none placeholder:text-slate-500 transition-all font-mono text-sm"
                            />
                            <button
                                type="submit"
                                disabled={!input.trim()}
                                className="px-8 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-bold rounded-xl hover:shadow-lg hover:shadow-cyan-500/20 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform active:scale-95"
                            >
                                Send
                            </button>
                        </div>
                    </form>
                </div>
            </main>

            {/* Floating Compare Button */}
            {selectedForCompare.length > 0 && (
                <div className="fixed bottom-8 right-8 z-50 animate-bounce-in">
                    <button
                        onClick={goToCompare}
                        className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-4 rounded-full shadow-2xl hover:shadow-purple-500/40 font-bold transition-all transform hover:-translate-y-1 flex items-center gap-3 border border-white/20"
                    >
                        <span>Compare ({selectedForCompare.length})</span>
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                        </svg>
                    </button>
                </div>
            )}

            <Footer />
        </div>
    )
}

