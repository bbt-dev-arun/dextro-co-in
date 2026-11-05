import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const ForSchoolsServices = () => {
    const sectionRef = useRef(null);

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            // Logic for sticky cards if needed, though CSS sticky might be used
            // If the original uses GSAP for pinning or transitions, we replicate it here.
            // Based on original HTML, it uses section_services and services_sticky-card.
        }, sectionRef);
        return () => ctx.revert();
    }, []);

    const services = [
        {
            id: "card-1",
            tag: "PAY NOW",
            title: "Improve collection efficiency",
            desc: "Allow transactions anytime, anywhere via multiple payment modes. Fully reconciled & digital.",
            image: "https://cdn.prod.website-files.com/622da43f87e21836ee21bed6/682af437631566afd535ccf2_slide_pay-now_img.webp",
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 25 25" fill="none" preserveAspectRatio="xMidYMid meet">
                    <path d="M20.0493 5H5.0493C4.45256 5 3.88027 5.23705 3.45831 5.65901C3.03635 6.08097 2.7993 6.65326 2.7993 7.25V17.75C2.7993 18.3467 3.03635 18.919 3.45831 19.341C3.88027 19.7629 4.45256 20 5.0493 20H20.0493C20.646 20 21.2183 19.7629 21.6403 19.341C22.0622 18.919 22.2993 18.3467 22.2993 17.75V7.25C22.2993 6.65326 22.0622 6.08097 21.6403 5.65901C21.2183 5.23705 20.646 5 20.0493 5ZM4.2993 9.5H20.7993V11H15.5493C15.3504 11 15.1596 11.079 15.019 11.2197C14.8783 11.3603 14.7993 11.5511 14.7993 11.75C14.7993 12.3467 14.5622 12.919 14.1403 13.341C13.7183 13.7629 13.146 14 12.5493 14C11.9526 14 11.3803 13.7629 10.9583 13.341C10.5364 12.919 10.2993 12.3467 10.2993 11.75C10.2993 11.5511 10.2203 11.3603 10.0796 11.2197C9.93898 11.079 9.74821 11 9.5493 11H4.2993V9.5ZM5.0493 6.5H20.0493C20.2482 6.5 20.439 6.57902 20.5796 6.71967C20.7203 6.86032 20.7993 7.05109 20.7993 7.25V8H4.2993V7.25C4.2993 7.05109 4.37832 6.86032 4.51897 6.71967C4.65962 6.57902 4.85039 6.5 5.0493 6.5ZM20.0493 18.5H5.0493C4.85039 18.5 4.65962 18.421 4.51897 18.2803C4.37832 18.1397 4.2993 17.9489 4.2993 17.75V12.5H8.8743C9.04644 13.3477 9.50635 14.1099 10.1761 14.6573C10.8459 15.2047 11.6843 15.5038 12.5493 15.5038C13.4143 15.5038 14.2527 15.2047 14.9225 14.6573C15.5923 14.1099 16.0522 13.3477 16.2243 12.5H20.7993V17.75C20.7993 17.9489 20.7203 18.1397 20.5796 18.2803C20.439 18.421 20.2482 18.5 20.0493 18.5Z" fill="currentColor" />
                </svg>
            )
        },
        {
            id: "card-2",
            tag: "AUTOPAY",
            title: "Increase predictability via auto-payments",
            desc: "Leverage zenda's modern tools to automate collection, reminders and follow-ups, as well as to change habits.",
            image: "https://cdn.prod.website-files.com/622da43f87e21836ee21bed6/682af4370f20082489b0cf28_slide_autopay_img.webp",
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 25 25" fill="none" preserveAspectRatio="xMidYMid meet">
                    <path d="M21.5489 5H3.54887C3.15105 5 2.76952 5.15804 2.48821 5.43934C2.20691 5.72064 2.04887 6.10218 2.04887 6.5V18.5C2.04887 18.8978 2.20691 19.2794 2.48821 19.5607C2.76952 19.842 3.15105 20 3.54887 20H21.5489C21.9467 20 22.3282 19.842 22.6095 19.5607C22.8908 19.2794 23.0489 18.8978 23.0489 18.5V6.5C23.0489 6.10218 22.8908 5.72064 22.6095 5.43934C22.3282 5.15804 21.9467 5 21.5489 5ZM21.5489 6.5V8.75H3.54887V6.5H21.5489ZM21.5489 18.5H3.54887V10.25H21.5489V18.5ZM20.0489 16.25C20.0489 16.4489 19.9699 16.6397 19.8292 16.7803C19.6886 16.921 19.4978 17 19.2989 17H16.2989C16.1 17 15.9092 16.921 15.7685 16.7803C15.6279 16.6397 15.5489 16.4489 15.5489 16.25C15.5489 16.0511 15.6279 15.8603 15.7685 15.7197C15.9092 15.579 16.1 15.5 16.2989 15.5H19.2989C19.4978 15.5 19.6886 15.579 19.8292 15.7197C19.9699 15.8603 20.0489 16.0511 20.0489 16.25ZM14.0489 16.25C14.0489 16.4489 13.9699 16.6397 13.8292 16.7803C13.6886 16.921 13.4978 17 13.2989 17H11.7989C11.6 17 11.4092 16.921 11.2685 16.7803C11.1279 16.6397 11.0489 16.4489 11.0489 16.25C11.0489 16.0511 11.1279 15.8603 11.2685 15.7197C11.4092 15.579 11.6 15.5 11.7989 15.5H13.2989C13.4978 15.5 13.6886 15.579 13.8292 15.7197C13.9699 15.8603 14.0489 16.0511 14.0489 16.25Z" fill="currentColor" />
                </svg>
            )
        },
        {
            id: "card-3",
            tag: "MARKETPLACE",
            title: "All transactions in one place",
            desc: "Collect payments for all things school like trips, canteen, uniform & more. Fully reconciled with stronger control.",
            image: "https://cdn.prod.website-files.com/622da43f87e21836ee21bed6/682af43784ba2f61fd6164b5_slide_marketplace_img.webp",
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 25 25" fill="none" preserveAspectRatio="xMidYMid meet">
                    <path d="M20.2989 4.25H3.79887C3.40105 4.25 3.01952 4.40804 2.73821 4.68934C2.45691 4.97064 2.29887 5.35218 2.29887 5.75V19.25C2.29887 19.6478 2.45691 20.0294 2.73821 20.3107C3.01952 20.592 3.40105 20.75 3.79887 20.75H20.2989C20.6967 20.75 21.0782 20.592 21.3595 20.3107C21.6408 20.0294 21.7989 19.6478 21.7989 19.25V5.75C21.7989 5.35218 21.6408 4.97064 21.3595 4.68934C21.0782 4.40804 20.6967 4.25 20.2989 4.25ZM20.2989 5.75V7.25H3.79887V5.75H20.2989ZM20.2989 19.25H3.79887V8.75H20.2989V19.25ZM16.5489 11C16.5489 12.1935 16.0748 13.3381 15.2309 14.182C14.3869 15.0259 13.2423 15.5 12.0489 15.5C10.8554 15.5 9.71081 15.0259 8.86689 14.182C8.02298 13.3381 7.54887 12.1935 7.54887 11C7.54887 10.8011 7.62789 10.6103 7.76854 10.4697C7.9092 10.329 8.09996 10.25 8.29887 10.25C8.49779 10.25 8.68855 10.329 8.8292 10.4697C8.96986 10.6103 9.04887 10.8011 9.04887 11C9.04887 11.7956 9.36494 12.5587 9.92755 13.1213C10.4902 13.6839 11.2532 14 12.0489 14C12.8445 14 13.6076 13.6839 14.1702 13.1213C14.7328 12.5587 15.0489 11.7956 15.0489 11C15.0489 10.8011 15.1279 10.6103 15.2685 10.4697C15.4092 10.329 15.6 10.25 15.7989 10.25C15.9978 10.25 16.1886 10.329 16.3292 10.4697C16.4699 10.6103 16.5489 10.8011 16.5489 11Z" fill="currentColor" />
                </svg>
            )
        }
    ];

    return (
        <section className="section_services" ref={sectionRef}>
            <div className="padding-global-v2 padding-section-large">
                <div className="container-large">
                    <div className="services_wrap">
                        <div className="services_header">
                            <div className="tag is-text">SERVICES</div>
                            <div className="padding-bottom padding-small"></div>
                            <div className="max-width-large align-center">
                                <h2 className="services_heading heading-style-h2">Smarter transactions for smarter schools</h2>
                            </div>
                        </div>
                        <div className="padding-bottom padding-xxlarge"></div>
                        <div className="services_list">
                            {services.map((service, index) => (
                                <div key={index} id={service.id} services-card="" className="services_sticky-card">
                                    <div className="services_grid">
                                        <div className="services_content-wrap">
                                            <div className={`services_tag ${service.tag === 'AUTOPAY' ? 'is-autopay' : service.tag === 'MARKETPLACE' ? 'is-marketplace' : ''}`}>
                                                <div className="icon-embed-xsmall">{service.icon}</div>
                                                <div>{service.tag}</div>
                                            </div>
                                            <div className="services_content">
                                                <div className="max-width-xxsmall">
                                                    <h2 className="services_sub-heading heading-style-h2">{service.title}</h2>
                                                </div>
                                                <div className="padding-bottom padding-xsmall"></div>
                                                <div className="max-width is-33rem">
                                                    <div className="max-width is-24rem">
                                                        <p className="services_para">{service.desc}</p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="services_img-wrap">
                                            <img src={service.image} loading="lazy" alt="" className="img-cover" />
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ForSchoolsServices;
