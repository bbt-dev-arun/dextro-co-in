import { useLayoutEffect, useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const CDN = 'https://cdn.prod.website-files.com/622da43f87e21836ee21bed6';

export default function CTA() {
    const sectionRef = useRef(null);

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            const content = sectionRef.current?.querySelector('.cta_content');
            const img = sectionRef.current?.querySelector('.cta_img-wrap');

            if (content) {
                gsap.from(content.children, {
                    y: 40, opacity: 0, stagger: 0.12, duration: 0.8, ease: 'power2.out',
                    scrollTrigger: { trigger: content, start: 'top 80%' }
                });
            }
            if (img) {
                gsap.from(img, {
                    x: 60, opacity: 0, duration: 1, ease: 'power2.out',
                    scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' }
                });
            }
        }, sectionRef);
        return () => ctx.revert();
    }, []);

    useEffect(() => {
        const t = setTimeout(() => {
            ScrollTrigger.refresh();
        }, 500);
        return () => clearTimeout(t);
    }, []);

    return (
        <section className="section_cta" ref={sectionRef}>
            <div className="padding-global-v2 padding-section-large">
                <div className="container-large">
                    <div className="cta_wrap">
                        <div className="cta_content">
                            <h2 className="cta_heading heading-style-h2">Parenting isn't easy, earning rewards should be !</h2>
                            <div className="padding-bottom padding-large"></div>
                            <div className="max-width-small align-center">
                                <div className="button_component">
                                    <a href="#" className="button-v2 w-inline-block is-alternate is-no-cap" target="_blank" rel="noopener noreferrer">
                                        <span className="button-v2_bg is-alternate is-no-cap">
                                            <span style={{ '--index': 0 }} className="button-v2_bg-inner is-first is-alternate is-no-cap"></span>
                                            <span style={{ '--index': 1 }} className="button-v2_bg-inner is-second is-alternate is-no-cap"></span>
                                        </span>
                                        <span data-text="Download App" className="button-v2_inner">
                                            <span className="button-v2_text">Download App</span>
                                        </span>
                                    </a>
                                </div>
                            </div>
                        </div>
                        <div className="cta_img-wrap">
                            <img
                                src={`${CDN}/682589730e02cca2610e3d54_footer-cta-img.webp`}
                                loading="lazy"
                                sizes="100vw"
                                srcSet={`${CDN}/682589730e02cca2610e3d54_footer-cta-img-p-500.webp 500w, ${CDN}/682589730e02cca2610e3d54_footer-cta-img-p-800.webp 800w, ${CDN}/682589730e02cca2610e3d54_footer-cta-img-p-1080.webp 1080w, ${CDN}/682589730e02cca2610e3d54_footer-cta-img.webp 2237w`}
                                alt=""
                                className="img-auto"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
