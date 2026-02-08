import { useRouter } from "next/router"
import { useEffect, useMemo, useRef, useState } from "react"
import { useRecoilState, useRecoilValue } from "recoil"
import { currentTermSlugState, termsState } from "atoms/dictionary"
import Term from "components/Term"
import TermList from "components/TermList"
import Footer from "components/Footer"
import Header from "components/Header"
import Hero3D from "components/Hero3D"
import BackgroundParticles from "components/BackgroundParticles"

/**
 * Sort by title property 
 */
const titleSort = (a, b) => {
   if (a.name < b.name) return -1
   if (b.name < a.name) return 1
   return 0
}

/**
 * Find search query in term titles 
 */
const textSearch = (search, terms) => {
   // Search by acronym first 
   const acronymSearch = terms.filter(term =>
      term.acronym?.toLowerCase().indexOf(search.toLowerCase()) > -1
   ).sort(titleSort)

   // Search by other fields 
   const otherSearch = terms.filter(term =>
      term.name.toLowerCase().indexOf(search.toLowerCase()) > -1 ||
      term.description.toLowerCase().indexOf(search.toLowerCase()) > -1 ||
      term.termCode.toLowerCase().indexOf(search.toLowerCase()) > -1 ||
      term.alternateName?.toLowerCase().indexOf(search.toLowerCase()) > -1
   ).sort(titleSort)

   // Merge and remove duplicates
   return [...new Set([...acronymSearch, ...otherSearch])]
}

export default function Home() {
   const router = useRouter()

   // Shared state
   const terms = useRecoilValue(termsState)
   const [currentTermSlug, setCurrentTermSlug] = useRecoilState(currentTermSlugState)

   // Local state 
   const searchRef = useRef(null)
   const [showTerm, setShowTerm] = useState(false)
   const [searchTerm, setSearchTerm] = useState('')
   const [keyToggle, setKeyToggle] = useState(false)
   const [currentTermIndex, setCurrentTermIndex] = useState(null)
   const filteredTerms = useMemo(() => terms?.length > 0 ? (searchTerm?.length > 0 ? textSearch(searchTerm, terms) : [...terms].sort(titleSort)) : [], [searchTerm, terms])
   const currentTerm = useMemo(() => currentTermIndex !== null ? terms[currentTermIndex] : null, [currentTermIndex, terms])

   /**
    * Term navigation 
    */
   const onPrev = () => showTerm && setCurrentTermIndex((currentTermIndex - 1) < 0 ? (terms.length - 1) : (currentTermIndex - 1))
   const onNext = () => showTerm && setCurrentTermIndex((currentTermIndex + 1) >= terms.length ? 0 : (currentTermIndex + 1))

   // On slug change
   useEffect(() => {
      if (currentTermSlug) {
         setCurrentTermIndex(terms.findIndex(term => term.termCode === currentTermSlug))
      }
   }, [currentTermSlug, terms])

   // Handle keyboard input 
   function handleKeyInput(e) {
      if (e.key === 'ArrowLeft') {
         onPrev()
         e.preventDefault()
      }
      if (e.key === 'ArrowRight') {
         onNext()
         e.preventDefault()
      }
      if (e.key === 'Escape') {
         setShowTerm(false)
         e.preventDefault()
      }
      if (e.key === '/') {
         searchRef.current?.focus()
         e.preventDefault()
      }
      setKeyToggle(!keyToggle)
   }

   // Preload term on page load
   useEffect(() => {
      if (router.query.term) {
         selectTermBySlug(router.query.term)
      }
   }, [router])

   // Rewrite URL on term change 
   useEffect(() => {
      if (!showTerm) router.replace({ pathname: '/', query: null }, undefined, { shallow: true })
      else if (currentTerm && router.query.term !== currentTerm.termCode) router.replace({ pathname: '/', query: { term: currentTerm.termCode } }, undefined, { shallow: true })
   }, [currentTerm, showTerm])

   // Detect key presses
   useEffect(() => {
      window.addEventListener("keydown", handleKeyInput)
      return () => window.removeEventListener("keydown", handleKeyInput)
   }, [showTerm, keyToggle])

   const selectTermBySlug = (termCode) => {
      const matchingIndex = terms.findIndex((term) => term.termCode === termCode)
      if (matchingIndex >= 0) {
         setCurrentTermIndex(matchingIndex)
         setShowTerm(true)
      }
   }

   return (
      <div className="min-h-screen bg-ai-dark text-slate-200 font-sans selection:bg-cyan-500 selection:text-white">
         <BackgroundParticles />

         {/* Active term modal */}
         <Term
            {...currentTerm}
            isOpen={showTerm}
            onClose={() => setShowTerm(false)}
            onNext={onNext}
            onPrev={onPrev}
            onSelectTermSlug={selectTermBySlug}
         />

         <Header searchTerm={searchTerm} searchRef={searchRef} setSearchTerm={setSearchTerm} />

         <main className="relative">
            {/* 3D Hero Section */}
            {!searchTerm && <Hero3D />}

            {/* Dictionary Section */}
            <section id="dictionary" className={`container mx-auto px-4 pb-20 transition-all duration-500 ${searchTerm ? 'pt-8' : 'pt-0'}`}>
               <div className="bg-ai-card backdrop-blur-xl rounded-3xl border border-white/10 shadow-2xl overflow-hidden h-[80vh] flex flex-col relative">

                  {/* Decorative Header for Dictionary Card */}
                  <div className="p-6 border-b border-white/10 bg-gradient-to-r from-blue-900/50 to-purple-900/50 flex justify-between items-center">
                     <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-400 font-mono">
                        {searchTerm ? `Results for "${searchTerm}"` : 'Dictionary Database'}
                     </h2>
                     <span className="text-xs font-mono text-slate-400 bg-slate-800 px-2 py-1 rounded">
                        {filteredTerms.length} Entries
                     </span>
                  </div>

                  {/* List Component (Refactored to fill space) */}
                  <TermList
                     terms={filteredTerms}
                     isShowingTerm={showTerm}
                     onSelectTermSlug={selectTermBySlug}
                  />
               </div>
            </section>
         </main>

         <Footer />
      </div>
   )
}

