import { Fragment } from "react"
import { Dialog, Transition } from "@headlessui/react"
import { ArrowLeftIcon, ArrowRightIcon } from "@heroicons/react/solid"
import data from "data/terms.json"
import Badge from "./Badge"

export default function Term({ isOpen, name, description, acronym, alternateName, related, onClose, onNext, onPrev, onSelectTermSlug }) {

   const relatedTerms = related?.length ? related.map(termCode => data.terms.find(term => term.termCode === termCode)) : []

   return (
      <Transition appear show={isOpen} as={Fragment}>
         <Dialog
            as="div"
            className="fixed inset-0 z-[60] overflow-y-auto"
            onClose={onClose}
         >
            <div className="min-h-screen">
               <Transition.Child
                  as={Fragment}
                  enter="ease-out duration-300"
                  enterFrom="opacity-0"
                  enterTo="opacity-100"
                  leave="ease-in duration-200"
                  leaveFrom="opacity-100"
                  leaveTo="opacity-0"
               >
                  <Dialog.Overlay className="fixed inset-0 bg-slate-900/95 backdrop-blur-sm" />
               </Transition.Child>

               <Transition.Child
                  as={Fragment}
                  className="relative z-10 inset-0 px-4 py-8 md:px-8 lg:px-12 max-w-5xl mx-auto mt-12 bg-transparent"
                  enter="ease-out duration-300"
                  enterFrom="opacity-0 translate-y-10"
                  enterTo="opacity-100 translate-y-0"
                  leave="ease-in duration-200"
                  leaveFrom="opacity-100 translate-y-0"
                  leaveTo="opacity-0 translate-y-10"
               >
                  <div className="bg-slate-800/50 border border-white/10 rounded-2xl p-8 md:p-12 shadow-2xl backdrop-blur-lg">

                     {/* Close */}
                     <button
                        type="button"
                        onClick={onClose}
                        className="font-mono text-sm text-cyan-400 hover:text-cyan-300 mb-8 focus:outline-none flex items-center gap-2"
                     >
                        &larr; Back to dictionary
                     </button>

                     <div className="flex justify-between space-x-8 items-start border-b border-white/10 pb-6 mb-6">
                        <div>
                           <Dialog.Title as="h2" className="text-3xl sm:text-4xl lg:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400 font-mono">
                              {name}
                           </Dialog.Title>
                        </div>
                        <div className="flex items-center gap-2">
                           <button type="button" className="p-2 bg-slate-700/50 hover:bg-cyan-600 rounded-full transition-colors text-white" onClick={onPrev}>
                              <ArrowLeftIcon className="w-5 h-5" />
                           </button>
                           <button type="button" className="p-2 bg-slate-700/50 hover:bg-cyan-600 rounded-full transition-colors text-white" onClick={onNext}>
                              <ArrowRightIcon className="w-5 h-5" />
                           </button>
                        </div>
                     </div>

                     <div className="text-lg md:text-xl text-slate-300 leading-relaxed font-light">
                        {(acronym || alternateName) && (
                           <div className="flex flex-wrap gap-3 mb-8">
                              {acronym && (
                                 <Badge className="bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                                    {acronym}
                                 </Badge>
                              )}
                              {alternateName && (
                                 <Badge className="bg-purple-500/20 text-purple-300 border border-purple-500/30">
                                    <span className="opacity-70 mr-1">Also known as:</span>
                                    <span className="font-semibold">{alternateName}</span>
                                 </Badge>
                              )}
                           </div>
                        )}
                        <div id="term-content" className="prose prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: description }}></div>
                     </div>

                     {/* Related terms */}
                     {relatedTerms?.length > 0 && (
                        <div className="mt-12 pt-8 border-t border-white/10">
                           <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-4 font-mono">Related terms</h3>
                           <div className="flex flex-wrap gap-3">
                              {relatedTerms.map((term, index) => (
                                 <button
                                    key={term.name}
                                    type="button"
                                    onClick={() => onSelectTermSlug(term.termCode)}
                                    className="px-4 py-2 bg-slate-700/30 hover:bg-cyan-600/20 border border-white/5 hover:border-cyan-500/50 rounded-lg text-slate-300 hover:text-cyan-400 transition-all text-sm font-mono"
                                 >
                                    {term.name}
                                 </button>
                              ))}
                           </div>
                        </div>
                     )}

                  </div>
               </Transition.Child>
            </div>
         </Dialog>
      </Transition>
   )
}

