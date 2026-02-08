import { useEffect } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/dist/ScrollTrigger"
import { splitText } from "../utils/textSplitter"
import { useRouter } from "next/router"

gsap.registerPlugin(ScrollTrigger)

export default function useAppleMotion() {
    const router = useRouter()

    useEffect(() => {
        let ctx = gsap.context(() => {

            // 0. Page Transition (Cinematic Lift)
            gsap.fromTo("body",
                { opacity: 0, scale: 0.98, y: 10 },
                { opacity: 1, scale: 1, y: 0, duration: 0.8, ease: "power3.out", clearProps: "all" }
            )

            // 1. Cinematic Text Reveal (Word by Word)
            const headings = gsap.utils.toArray("h1, h2")
            headings.forEach(h => {
                const words = splitText(h)
                if (words && words.length > 0) {
                    gsap.fromTo(words,
                        { y: "100%", opacity: 0, rotateX: -10 },
                        {
                            y: "0%",
                            opacity: 1,
                            rotateX: 0,
                            duration: 1.2,
                            stagger: 0.04,
                            ease: "expo.out",
                            scrollTrigger: {
                                trigger: h,
                                start: "top 90%",
                                toggleActions: "play none none reverse"
                            }
                        }
                    )
                }
            })

            // 2. Standard Reveals (Fade + Slide)
            const revealElements = gsap.utils.toArray("p, .bg-ai-card, ul li, .card, img")
            gsap.fromTo(revealElements,
                { y: 50, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 1,
                    stagger: 0.05,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: revealElements,
                        start: "top 85%"
                    }
                }
            )

            // 3. Magnetic Buttons (Physics)
            const magneticButtons = gsap.utils.toArray("button, a")
            magneticButtons.forEach(btn => {
                btn.addEventListener("mousemove", (e) => {
                    const rect = btn.getBoundingClientRect()
                    const x = e.clientX - rect.left - rect.width / 2
                    const y = e.clientY - rect.top - rect.height / 2

                    gsap.to(btn, {
                        x: x * 0.3, // Strength
                        y: y * 0.3,
                        duration: 0.3,
                        ease: "power2.out"
                    })
                })

                btn.addEventListener("mouseleave", () => {
                    gsap.to(btn, {
                        x: 0,
                        y: 0,
                        duration: 0.8,
                        ease: "elastic.out(1, 0.3)" // Elastic snapback
                    })
                })
            })

            // 4. Parallax (Deep & Smooth)
            const parallaxEls = gsap.utils.toArray("section, .hero-bg, .particles-container")
            parallaxEls.forEach(el => {
                gsap.to(el, {
                    y: (i, target) => -100 * (target.dataset.speed || 0.5),
                    ease: "none",
                    scrollTrigger: {
                        trigger: el,
                        start: "top bottom",
                        end: "bottom top",
                        scrub: 1 // Smooth scrubbing (1s lag)
                    }
                })
            })

        })

        return () => ctx.revert()
    }, [router.pathname]) // Re-run on route change
}

