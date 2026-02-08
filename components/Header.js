import { Disclosure } from "@headlessui/react"
import { MenuIcon, XIcon } from "@heroicons/react/outline"
import Link from "next/link"

const SearchBox = ({ searchTerm, setSearchTerm, searchRef }) => (
   <div className="relative font-mono group">
      <input
         ref={searchRef}
         type="text"
         value={searchTerm}
         onChange={(e) => setSearchTerm(e.target.value)}
         className="w-full py-2 px-4 bg-slate-800/50 border border-slate-600 text-gray-200 rounded-full text-sm focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all placeholder:text-slate-500 group-hover:bg-slate-800"
         placeholder="Search AI terms..."
      />
      {!searchTerm && (
         <div className="hidden lg:flex absolute right-3 top-1/2 -translate-y-1/2 px-2 py-0.5 bg-slate-700 rounded text-xs text-slate-400 border border-slate-600">
            /
         </div>
      )}
   </div>
)

export default function Header({ searchTerm, setSearchTerm, searchRef }) {
   return (
      <Disclosure as="nav" className="sticky top-0 z-50 w-full backdrop-blur-md bg-slate-900/80 border-b border-slate-800 transition-all duration-300">
         {({ open }) => (
            <>
               <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="flex justify-between items-center h-20">

                     {/* Logo */}
                     <div className="flex-shrink-0 flex items-center gap-3">
                        <Link href="/">
                           <a className="flex items-center gap-2 group">
                              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-lg flex items-center justify-center shadow-lg shadow-blue-500/20 group-hover:shadow-blue-500/40 transition-all">
                                 <span className="text-xl">🧠</span>
                              </div>
                              <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400 font-sans tracking-tight group-hover:to-white transition-all">
                                 AI Dictionary
                              </h1>
                           </a>
                        </Link>
                     </div>

                     {/* Desktop Links */}
                     <div className="hidden md:ml-6 md:flex items-center space-x-8">
                        <nav className="flex space-x-6">
                           {[
                              ['Dictionary', '/'],
                              ['AI Tools', '/tools'],
                              ['Assistant', '/assistant'],
                           ].map(([name, href]) => (
                              <Link key={name} href={href}>
                                 <a className="text-sm font-medium text-slate-300 hover:text-cyan-400 transition-colors relative group">
                                    {name}
                                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-cyan-500 transition-all group-hover:w-full"></span>
                                 </a>
                              </Link>
                           ))}
                        </nav>
                        <div className="w-64">
                           <SearchBox searchTerm={searchTerm} setSearchTerm={setSearchTerm} searchRef={searchRef} />
                        </div>
                     </div>

                     {/* Mobile menu button */}
                     <div className="flex items-center md:hidden">
                        <Disclosure.Button className="bg-slate-800 inline-flex items-center justify-center p-2 rounded-md text-slate-400 hover:text-white hover:bg-slate-700 focus:outline-none ring-1 ring-slate-700">
                           <span className="sr-only">Open main menu</span>
                           {open ? (
                              <XIcon className="block h-6 w-6" aria-hidden="true" />
                           ) : (
                              <MenuIcon className="block h-6 w-6" aria-hidden="true" />
                           )}
                        </Disclosure.Button>
                     </div>
                  </div>
               </div>

               {/* Mobile menu */}
               <Disclosure.Panel className="md:hidden border-t border-slate-800 bg-slate-900/95 backdrop-blur-xl">
                  <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                     {[
                        ['Dictionary', '/'],
                        ['AI Tools', '/tools'],
                        ['Assistant', '/assistant'],
                     ].map(([name, href]) => (
                        <Link key={name} href={href}>
                           <a className="block px-3 py-2 rounded-md text-base font-medium text-slate-300 hover:text-white hover:bg-slate-800">
                              {name}
                           </a>
                        </Link>
                     ))}
                     <div className="px-3 py-2">
                        <SearchBox searchTerm={searchTerm} setSearchTerm={setSearchTerm} searchRef={searchRef} />
                     </div>
                  </div>
               </Disclosure.Panel>
            </>
         )}
      </Disclosure>
   )
}

