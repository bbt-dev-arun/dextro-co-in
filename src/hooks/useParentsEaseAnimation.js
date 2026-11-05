import { useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const useParentsEaseAnimation = (sectionRef) => {
    useLayoutEffect(() => {
        if (!sectionRef.current) return;

        let ctx = gsap.context(() => {
            // Ensure marquee is visible immediately (don't animate opacity on scroll-scrub)
            gsap.set("[parents-ease-marquee]", { opacity: 1, y: "40%" });

            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top top",
                    end: "+=4100px",
                    pin: true,
                    scrub: 1,
                },
            });

            tl.from("[parents-ease-header]", {
                maxWidth: "22rem",
                duration: 1,
                ease: "power2.out",
            })
                .from("[parents-ease-para]", {
                    opacity: 0,
                    y: "2rem",
                    duration: 1,
                    ease: "power2.out",
                }, ">")
                // Only animate y (parallax scroll) — not opacity — for marquee
                .to("[parents-ease-marquee]", {
                    y: "0%",
                    duration: 8,
                    ease: "power2.out",
                }, 0.2);

        }, sectionRef);

        return () => ctx.revert();
    }, [sectionRef]);
};
