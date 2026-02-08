import { RecoilRoot } from 'recoil'
import { NextSeo } from 'next-seo'
import useAppleMotion from '../hooks/useAppleMotion' // Import Motion Hook

import 'styles/index.css'

export default function MyApp({ Component, pageProps }) {

   // Initialize Global Apple-Style Animations
   useAppleMotion()

   return (
      <>
         <NextSeo
            title="The AI Dictionary | Interactive Guide"
            description="A modern, interactive dictionary of Artificial Intelligence terms."
            openGraph={{
               title: 'The AI Dictionary | Interactive Guide',
               description: 'A modern, interactive dictionary of Artificial Intelligence terms.',
               images: [
                  {
                     url: '/social-cover.png',
                     width: 1200,
                     height: 630,
                     alt: 'AI Dictionary Social Cover',
                     type: 'image/png',
                  }
               ],
            }}
            twitter={{
               cardType: 'summary_large_image',
            }}
         />
         <RecoilRoot>
            <div className="antialiased opacity-0 animate-fade-in-up"> {/* Added fade-in for initial load */}
               <Component {...pageProps} />
            </div>
         </RecoilRoot>
      </>
   )
}

