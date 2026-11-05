import React, { useRef, useEffect } from 'react';
import lottie from 'lottie-web';
import { useParentsHeroAnimation } from '../hooks/useParentsHeroAnimation';

const ParentsHero = () => {
    const heroRef = useRef(null);
    const lottieContainer = useRef(null);

    useParentsHeroAnimation(heroRef);

    useEffect(() => {
        if (!lottieContainer.current) return;

        const instance = lottie.loadAnimation({
            container: lottieContainer.current,
            renderer: 'svg',
            loop: true,
            autoplay: true,
            path: 'https://cdn.prod.website-files.com/622da43f87e21836ee21bed6/682c06db47b07210cc2a282b_Zenda%20Parents%20page%20header%20v01.json'
        });

        return () => instance.destroy();
    }, []);

    return (
        <header className="section_parents-hero" ref={heroRef}>
            <div className="padding-global-v2 padding-section-large">
                <div className="container-large">
                    <div className="parents-hero_wrap">
                        <div className="parents-hero_header">
                            <div p-heading="true" className="max-width-large">
                                <h2 className="parents-hero_heading heading-style-h2">Pay school bills from anywhere, anytime</h2>
                            </div>
                            <div p-copy="true" className="max-width-xsmall">
                                <p className="text-size-large">No long queues, no late payments - just smooth and secure transactions!</p>
                            </div>
                        </div>
                        <div className="parents-hero_bottom">
                            <div p-mobile="true" className="parents-hero_mobile-wrap">
                                <img
                                    src="https://cdn.prod.website-files.com/622da43f87e21836ee21bed6/68766329b9f2716fcb2b0041_7e319c4a2aea8eaa33a9bc0c827df391_mobile_screen.webp"
                                    loading="lazy"
                                    sizes="(max-width: 1152px) 100vw, 1152px"
                                    srcSet="https://cdn.prod.website-files.com/622da43f87e21836ee21bed6/68766329b9f2716fcb2b0041_7e319c4a2aea8eaa33a9bc0c827df391_mobile_screen-p-500.webp 500w, https://cdn.prod.website-files.com/622da43f87e21836ee21bed6/68766329b9f2716fcb2b0041_7e319c4a2aea8eaa33a9bc0c827df391_mobile_screen-p-800.webp 800w, https://cdn.prod.website-files.com/622da43f87e21836ee21bed6/68766329b9f2716fcb2b0041_7e319c4a2aea8eaa33a9bc0c827df391_mobile_screen-p-1080.webp 1080w, https://cdn.prod.website-files.com/622da43f87e21836ee21bed6/68766329b9f2716fcb2b0041_7e319c4a2aea8eaa33a9bc0c827df391_mobile_screen.webp 1152w"
                                    alt=""
                                    className="img-auto"
                                />
                            </div>
                            <div p-lottie="true" className="parents-hero_illustration">
                                <div
                                    className="parents-hero_lottie"
                                    ref={lottieContainer}
                                ></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default ParentsHero;
