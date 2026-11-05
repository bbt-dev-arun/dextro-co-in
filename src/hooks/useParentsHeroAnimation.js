import { useLayoutEffect } from 'react';
import gsap from 'gsap';

export const useParentsHeroAnimation = (heroRef) => {
    useLayoutEffect(() => {
        if (!heroRef.current) return;

        let ctx = gsap.context(() => {
            const tl = gsap.timeline({
                defaults: { ease: "power2.out", duration: 0.8, delay: 3 }
            });

            // Set default lottie Y value
            let lottieY = "-24%";
            const width = window.innerWidth;

            if (width <= 478) {
                lottieY = "-112%";
            } else if (width <= 767) {
                lottieY = "-54%";
            } else if (width <= 991) {
                lottieY = "-32%";
            }

            tl.from("[p-lottie]", {
                y: lottieY,
            }, 0)
                .from("[p-heading]", {
                    y: "20%",
                    opacity: 0,
                }, 0)
                .from("[p-copy]", {
                    y: "20%",
                    opacity: 0,
                }, 0.2)
                .from("[p-mobile]", {
                    y: "12%",
                    opacity: 0,
                }, 0.4);

        }, heroRef);

        return () => ctx.revert();
    }, [heroRef]);
};
