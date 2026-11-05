import { useLayoutEffect } from 'react';
import gsap from 'gsap';

export const useHeroAnimation = (heroRef) => {
    useLayoutEffect(() => {
        if (!heroRef.current) return;

        let ctx = gsap.context(() => {
            const tl = gsap.timeline();

            // 1. Animate header spans (from extreme z, x, y, scale)
            tl.from("[header-span-1]", { z: "100rem", x: "-400%", y: "-380%", scale: 3.8, duration: 2, ease: "power2.out" }, 0);
            tl.from("[header-span-2]", { z: "100rem", x: "0%", y: "-660%", scale: 3.4, duration: 2 }, "<");
            tl.from("[header-span-3]", { z: "100rem", x: "440%", y: "-380%", scale: 3.8, duration: 2 }, "<");
            tl.from("[header-span-4]", { z: "100rem", x: "-880%", y: "680%", scale: 2.5, duration: 2.4 }, "<");
            tl.from("[header-span-5]", { z: "100rem", x: "840%", y: "660%", scale: 2.3, duration: 2.4 }, "<");

            // 2. Para Span Animations (same format as header-span)
            tl.from("[para-span-1]", { z: "80rem", x: "-826%", y: "316%", scale: 2.4, duration: 2 }, 0);
            tl.from("[para-span-2]", { z: "80rem", x: "828%", y: "-318%", scale: 2.4, duration: 2 }, "<");
            tl.from("[para-span-3]", { z: "80rem", x: "-824%", y: "-316%", scale: 2.2, duration: 2 }, "<");
            tl.from("[para-span-4]", { z: "80rem", x: "830%", y: "318%", scale: 2.5, duration: 2 }, "<");
            tl.from("[para-span-5]", { z: "80rem", x: "-822%", y: "-320%", scale: 2.4, duration: 2 }, "<");
            tl.from("[para-span-6]", { z: "80rem", x: "832%", y: "316%", scale: 2.3, duration: 2 }, "<");
            tl.from("[para-span-7]", { z: "80rem", x: "-820%", y: "314%", scale: 2.4, duration: 2 }, "<");
            tl.from("[para-span-8]", { z: "80rem", x: "834%", y: "-314%", scale: 2.6, duration: 2 }, "<");
            tl.from("[para-span-9]", { z: "80rem", x: "-828%", y: "-318%", scale: 2.3, duration: 2 }, "<");
            tl.from("[para-span-10]", { z: "80rem", x: "830%", y: "316%", scale: 2.2, duration: 2 }, "<");
            tl.from("[para-span-11]", { z: "80rem", x: "-826%", y: "314%", scale: 2.3, duration: 2 }, "<");
            tl.from("[para-span-12]", { z: "80rem", x: "832%", y: "-320%", scale: 2.4, duration: 2 }, "<");
            tl.from("[para-span-13]", { z: "80rem", x: "-824%", y: "-322%", scale: 2.2, duration: 2 }, "<");
            tl.from("[para-span-14]", { z: "80rem", x: "828%", y: "318%", scale: 2.3, duration: 2 }, "<");
            tl.from("[para-span-15]", { z: "80rem", x: "-830%", y: "316%", scale: 2.4, duration: 2 }, "<");
            tl.from("[para-span-16]", { z: "80rem", x: "826%", y: "-316%", scale: 2.5, duration: 2 }, "<");

            // 3. Span backgrounds width animation
            tl.from("[partnering-spn-bg]", {
                width: "108%",
                duration: 1.4,
                ease: "power2.out"
            }, 0);
            tl.from("[design-spn-bg]", {
                width: "108%",
                duration: 1.4,
                ease: "power2.out"
            }, "<");
            tl.from("[tmrw-spn-bg]", {
                width: "110%",
                duration: 1.4,
                ease: "power2.out"
            }, "<");

            // 4. Hero circles scale from 0
            tl.from("[hero-circle-1]", {
                scale: 0,
                duration: 2,
                ease: "back.out(1.7)"
            }, 0.2);
            tl.from("[hero-circle-2]", {
                scale: 0,
                duration: 2.4,
                ease: "back.out(1.7)"
            }, "<.2");
            tl.from("[hero-circle-3]", {
                scale: 0,
                duration: 2.2,
                ease: "back.out(1.7)"
            }, "<.2");

            // 5. Hero Lottie (scale + fade)
            tl.from("[hero-lottie]", {
                scale: 1.4,
                opacity: 0,
                duration: 1.2,
                ease: "power2.out"
            }, 1.4);

            // 6. Slide in [hero-wrap]
            tl.to("[hero-wrap]", {
                y: "0vh",
                delay: 1.8,
                duration: 0.8,
                ease: "power2.out"
            }, 0);

            // 7. Set [hero-bg] to display none after animation
            tl.to("[hero-bg]", {
                opacity: 0,
                display: "none",
                duration: .4,
                ease: "power2.out"
            });

        }, heroRef);

        return () => ctx.revert(); // clean up GSAP instance perfectly
    }, [heroRef]);
};
