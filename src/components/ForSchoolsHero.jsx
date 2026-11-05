import React, { useRef, useEffect, useLayoutEffect } from 'react';
import lottie from 'lottie-web';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Flip } from 'gsap/Flip';
import { useHeroAnimation } from '../hooks/useHeroAnimation';

gsap.registerPlugin(ScrollTrigger, Flip);

const ForSchoolsHero = () => {
    const heroRef = useRef(null);
    const lottieContainer = useRef(null);

    useHeroAnimation(heroRef);

    useEffect(() => {
        if (!lottieContainer.current) return;

        const instance = lottie.loadAnimation({
            container: lottieContainer.current,
            renderer: 'svg',
            loop: false,
            autoplay: true,
            path: 'https://cdn.prod.website-files.com/622da43f87e21836ee21bed6/682b47d4f7cb478b244d1245_Zenda%20School%20header%20Illustration%20v01.json'
        });

        return () => instance.destroy();
    }, []);

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            const zones = document.querySelectorAll('[js-scrollflip-element="zone"]');
            const target = document.querySelector('[js-scrollflip-element="target"]');

            if (zones.length >= 2 && target) {
                const tl = gsap.timeline({
                    scrollTrigger: {
                        trigger: zones[0],
                        start: "50% 76%",
                        endTrigger: zones[1],
                        end: "top center",
                        scrub: 1,
                    },
                });

                // Transition from zone 0 to zone 1
                tl.add(
                    Flip.fit(target, zones[1], {
                        duration: 1,
                        ease: "power2.inOut",
                    })
                );
            }
        }, heroRef);

        return () => ctx.revert();
    }, []);


    return (
        <header className="section_schs-hero" ref={heroRef} style={{ perspective: '1000px' }}>
            <div className="padding-global-v2 padding-section-large">
                <div className="container-large">
                    <div hero-wrap="true" className="schs-hero_wrap">
                        <div className="schs-hero_header">
                            <h1 aria-label="Partnered with 500+ esteemed institutes" className="s-hero_heading heading-style-h2">
                                <div header-span-1="true" className="hero_spn_wrap">
                                    <div className="s-hero_header-span is-partnering">Partnering</div>
                                    <div partnering-spn-bg="true" className="hero_spn_bg is-partnering"></div>
                                </div>
                                <div header-span-2="true" className="s-hero_header-span">with</div>
                                <div header-span-3="true" className="s-hero_header-span">schools</div>
                                <div header-span-4="true" className="s-hero_header-span">to shape</div>
                                <div header-span-5="true" className="hero_spn_wrap">
                                    <div className="s-hero_header-span is-tmrw">tomorrow</div>
                                    <div tmrw-spn-bg="true" className="hero_spn_bg"></div>
                                </div>
                            </h1>
                            <div className="s-hero_para-wrap">
                                <div aria-label="A comprehensive platform designed to simplify and enhance the way parents manage their child’s school life." className="s-hero_para">
                                    <div para-span-1="true" className="s-hero_para-span">A</div>
                                    <div para-span-2="true" className="s-hero_para-span">comprehensive</div>
                                    <div para-span-3="true" className="s-hero_para-span">platform</div>
                                    <div para-span-4="true" className="hero_spn_wrap">
                                        <div className="s-hero_para-span is-designed">designed</div>
                                        <div design-spn-bg="true" className="hero_spn_bg is-designed"></div>
                                    </div>
                                    <div para-span-5="true" className="s-hero_para-span">to</div>
                                    <div para-span-6="true" className="s-hero_para-span">simplify</div>
                                    <div para-span-7="true" className="s-hero_para-span">and</div>
                                    <div para-span-8="true" className="s-hero_para-span">enhance</div>
                                    <div para-span-9="true" className="s-hero_para-span">the</div>
                                    <div para-span-10="true" className="s-hero_para-span">way</div>
                                    <div para-span-11="true" className="s-hero_para-span">parents</div>
                                    <div para-span-12="true" className="s-hero_para-span">manage</div>
                                    {/* Webflow wraps child words in hide, but still animates? The original says:
                      <div class="hide">...</div>
                  */}
                                    <div className="hide">
                                        <div para-span-13="true" className="s-hero_para-span">their</div>
                                        <div para-span-14="true" className="s-hero_para-span">child’s</div>
                                    </div>
                                    <div para-span-15="true" className="s-hero_para-span">school</div>
                                    <div para-span-16="true" className="s-hero_para-span">life.</div>
                                </div>
                            </div>
                        </div>

                        <div js-scrollflip-element="zone" className="schools-hero_lottie-parent">
                            <div js-scrollflip-element="target" hero-lottie="true" className="schools-hero_lottie-wrap">
                                <div
                                    className="schools_hero_lottie"
                                    ref={lottieContainer}
                                ></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div hero-bg="true" className="schs_hero_bg">
                <div hero-circle-1="true" className="schs_hero_circle"></div>
                <div hero-circle-2="true" className="schs_hero_circle is-2"></div>
                <div hero-circle-3="true" className="schs_hero_circle-fill"></div>
            </div>
        </header>
    );
};

export default ForSchoolsHero;
