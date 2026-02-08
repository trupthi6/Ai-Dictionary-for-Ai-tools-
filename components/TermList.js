import { motion } from "framer-motion"
import { useState } from "react"
import Badge from "./Badge"

export default function TermList({ terms, isShowingTerm, onSelectTermSlug }) {

   const [firstGradientOpacity, setFirstGradientOpacity] = useState(0)

   return (
      <div className="relative flex-1 flex overflow-hidden bg-transparent">

         {/* Top Fade Gradient */}
         <motion.div
            animate={{ opacity: firstGradientOpacity }}
            transition={{ duration: .2 }}
            className="z-10 absolute left-0 top-0 w-full h-8 bg-gradient-to-b from-slate-900/80 to-transparent pointer-events-none"
         />

         {/* Bottom Fade Gradient */}
         <div className="z-10 absolute left-0 bottom-0 w-full h-12 bg-gradient-to-t from-slate-900/80 to-transparent pointer-events-none"></div>

         {/* List Content */}
         <div
            onScroll={(e) => setFirstGradientOpacity(Math.min(1, e.target.scrollTop))}
            className="flex-1 overflow-y-auto px-6 py-6 scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-transparent"
         >
            <div className={`ease-out flex flex-col items-start space-y-2 duration-300 ${isShowingTerm ? '-translate-x-5 opacity-0' : 'translate-x-0 opacity-100'}`}>

               {terms.length === 0 && (
                  <div className="text-slate-400 text-lg font-mono p-4">No results found.</div>
               )}

               {terms.map((term, index) => (
                  <motion.button
                     initial={{ opacity: 0, x: -10 }}
                     animate={{ opacity: 1, x: 0 }}
                     transition={{ delay: index * 0.02 }}
                     key={term.name + index}
                     type="button"
                     onClick={() => onSelectTermSlug(term.termCode)}
                     className="w-full text-left group p-4 rounded-xl hover:bg-white/5 transition-all border border-transparent hover:border-white/10"
                  >
                     <div className="flex items-center space-x-4">
                        <span className="text-lg md:text-xl font-mono text-slate-300 group-hover:text-cyan-400 transition-colors">
                           {term.name}
                        </span>
                        {term.acronym && <Badge>{term.acronym}</Badge>}
                     </div>
                  </motion.button>
               ))}
            </div>
         </div>

      </div>
   )
}

