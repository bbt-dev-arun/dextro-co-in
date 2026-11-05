import { useEffect, useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Zap, Shield, Heart, Users } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitType from 'split-type';

gsap.registerPlugin(ScrollTrigger);

const CDN = 'https://cdn.prod.website-files.com/622da43f87e21836ee21bed6';

/* ─────────────────────────────────────────────
   LinkedIn SVG icon (reused throughout)
───────────────────────────────────────────── */
const LinkedInSVG = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 23 23" fill="none" preserveAspectRatio="xMidYMid meet" aria-hidden="true" role="img">
        <path d="M20.2794 0.289551C20.9393 0.289551 21.5721 0.551684 22.0387 1.01828C22.5053 1.48488 22.7674 2.11773 22.7674 2.7776V20.1939C22.7674 20.8538 22.5053 21.4867 22.0387 21.9533C21.5721 22.4199 20.9393 22.682 20.2794 22.682H2.86305C2.20318 22.682 1.57033 22.4199 1.10373 21.9533C0.637133 21.4867 0.375 20.8538 0.375 20.1939V2.7776C0.375 2.11773 0.637133 1.48488 1.10373 1.01828C1.57033 0.551684 2.20318 0.289551 2.86305 0.289551H20.2794ZM19.6574 19.5719V12.9786C19.6574 11.903 19.2301 10.8715 18.4696 10.1109C17.709 9.35036 16.6775 8.92308 15.6019 8.92308C14.5444 8.92308 13.3129 9.56998 12.7157 10.5403V9.15945H9.2449V19.5719H12.7157V13.4389C12.7157 12.481 13.487 11.6973 14.4449 11.6973C14.9068 11.6973 15.3498 11.8808 15.6764 12.2074C16.0031 12.534 16.1866 12.977 16.1866 13.4389V19.5719H19.6574ZM5.20182 7.20633C5.75611 7.20633 6.2877 6.98614 6.67964 6.59419C7.07159 6.20225 7.29178 5.67066 7.29178 5.11637C7.29178 3.95942 6.35876 3.01397 5.20182 3.01397C4.64422 3.01397 4.10947 3.23547 3.71519 3.62974C3.32092 4.02402 3.09941 4.55878 3.09941 5.11637C3.09941 6.27331 4.04487 7.20633 5.20182 7.20633ZM6.93101 19.5719V9.15945H3.48506V19.5719H6.93101Z" fill="currentColor" />
    </svg>
);

const LinkedInPostSVG = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 35 34" fill="none" preserveAspectRatio="xMidYMid meet" aria-hidden="true" role="img">
        <path d="M10.2109 14.1709V24.0876" stroke="currentColor" strokeWidth="1.06643" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M16.0391 18.4209V24.0876M16.0391 18.4209C16.0391 16.0736 17.9977 14.1709 20.4141 14.1709C22.8304 14.1709 24.7891 16.0736 24.7891 18.4209V24.0876M16.0391 18.4209V14.1709" stroke="currentColor" strokeWidth="1.06643" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M10.225 9.92188H10.2109" stroke="currentColor" strokeWidth="1.4219" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M3.64844 17.0062C3.64844 10.6619 3.64844 7.48971 5.67733 5.51878C7.70624 3.54785 10.9717 3.54785 17.5026 3.54785C24.0335 3.54785 27.299 3.54785 29.3279 5.51878C31.3568 7.48971 31.3568 10.6619 31.3568 17.0062C31.3568 23.3504 31.3568 26.5226 29.3279 28.4937C27.299 30.4645 24.0335 30.4645 17.5026 30.4645C10.9717 30.4645 7.70624 30.4645 5.67733 28.4937C3.64844 26.5226 3.64844 23.3504 3.64844 17.0062Z" stroke="currentColor" strokeWidth="1.06643" strokeLinejoin="round" />
    </svg>
);

const ALPHABET_CARDS = [
    { src: '/D.svg', bgColor: '#1C3B87', back: '/dextro-img/1.png', wrapClass: 'is-1', frontClass: '', backClass: '' },
    { src: '/E.svg', bgColor: '#F8F9FA', back: '/dextro-img/2.png', wrapClass: 'is-2', frontClass: 'is-a', backClass: 'is-c' },
    { src: '/X.svg', bgColor: '#4DB8E6', back: '/dextro-img/3.png', wrapClass: 'is-3', frontClass: 'is-r', backClass: 'is-h' },
    { src: '/T.svg', bgColor: '#e9e4db', back: '/dextro-img/4.png', wrapClass: 'is-4', frontClass: 'is-e', backClass: 'is-o' },
    { src: '/R.svg', bgColor: '#C49B47', back: '/dextro-img/5.png', wrapClass: 'is-5', frontClass: 'is-n', backClass: 'is-o-second' },
    { src: '/O.svg', bgColor: '#F8F9FA', back: '/dextro-img/6.png', wrapClass: 'is-6', frontClass: 'is-t', backClass: 'is-l', border: '1px solid #C49B47' },
];

const CITIES = [
    { count: 'Core\nValue', details: 'Constantly pushing boundaries with cutting-edge technology', year: 'Innovation' },
    { count: 'Core\nValue', details: 'Upholding highest ethical standards in all operations', year: 'Integrity' },
    { count: 'Core\nValue', details: 'Delivering superior quality in every solution', year: 'Excellence' },
    { count: 'Core\nValue', details: 'Building long-term relationships with institutions', year: 'Partnership' },
    { count: 'Core\nValue', details: 'Creating meaningful change in education sector', year: 'Impact', isLast: true },
];

const WHY_CHOOSE_DATA = [
    {
        title: "Speed, Security & Accuracy",
        description: "AI-powered, cloud-based ERP solution delivering seamless automation, real-time insights, and superior user experience trusted by 1,300+ schools.",
        imgSrc: "/choose_dextro/Speed, Security & Accuracy.png",
    },
    {
        title: "Secure Cloud Infrastructure",
        description: "Bank-grade encryption with automated backups, ensuring instant access and seamless recovery—eliminating data loss concerns completely.",
        imgSrc: "/choose_dextro/Secure Cloud Infrastructure.png",
    },
    {
        title: "Ethical Standards",
        description: "Highest ethical standards using advanced EdTech solutions to drive institutional efficiency and superior learning experiences.",
        imgSrc: "/choose_dextro/Ethical Standards.png",
    },
    {
        title: "Long-term Partnerships",
        description: "Expert development team fostering partnerships with institutions worldwide, ensuring sustained growth and operational excellence.",
        imgSrc: "/choose_dextro/Long-term Partnerships.png",
    }
];

const VALUES_DATA = [
    { num: '01', title: 'Rooted in Trust', img: "/core_values/Integrity.png", text: "At Dextro Campus, we see every school and family as a long-term partner. That's why we listen closely, build with care, and show up—consistently. Trust in education isn't a one-time win; it's earned every day. And that's exactly what we aim to do." },
    { num: '02', title: 'Stronger together', img: "/core_values/Partnership.png", text: "We believe real care means lifting each other up while pushing for growth. We celebrate wins, learn from mistakes, and blend fun with meaningful work. Because when we're in it together, challenges become easier and successes more rewarding" },
    { num: '03', title: 'Build for Impact', img: "/core_values/Impact.png", text: "We don't adapt generic solutions—we design from scratch, grounded in the realities of schools and families. Excellence means creating what hasn't existed before, with care, conviction, and impactful innovation that truly makes a difference." },
    { num: '04', title: 'Take Charge, Move Fast', img: "/core_values/Innovation.png", text: "We take responsibility—fully, leading by example with urgency and decisiveness - owning outcomes assertively. For us, ownership means caring deeply, acting boldly, and delivering with pride. It's about setting a high standard through swift, confident action—and inspiring others around us to rise with us." },
];

const EVENTS_DATA = [
    { img: `${CDN}/686fde88cfd98e865f8cea91_An Evening of Celebration.webp`, title: 'An Evening of Celebration', date: "20 Jun '25  I  Dubai", text: "An evening dedicated to celebrating the people who make it all possible — our peers and partners in schools who are the backbone of our shared success. As we reflected on a year of milestones, from being named among top educational technology providers to expanding to 450+ schools, we were reminded that every achievement is powered by trust and genuine collaboration. Here's to many more! 🚀", linkedin: 'https://www.linkedin.com/posts/dextrocampus_schoolfinance-digitalpayments-educationfinance-activity-7345713136269676544-RkXa?utm_source=share&utm_medium=member_desktop&rcm=ACoAAAuZn40BqlH5Q4xk8u7dW-atrckYUSHFxKk' },
    { img: `${CDN}/6876765d9247a50e460161d3_Higher Education Conference.webp`, title: 'Higher Education Conference', date: "29 May '25  |  Dubai", text: "Financial innovation in higher education is no longer just an idea — it's quickly becoming the norm. The event brought together leaders and experts for an energising morning of ideas, perspectives, and progress. From insightful panel discussions to meaningful new connections, the gathering highlighted the urgent need for efficient, unified solutions to manage transactions across tuition fee and beyond.", linkedin: 'https://www.linkedin.com/posts/dextrocampus_highereducation-universityfinance-smartpayments-ugcPost-7334255343205531649-QtTr?utm_source=share&utm_medium=member_desktop&rcm=ACoAAAvJ33UBF4XFQ6iZjmb4OUAbzzANx5nikgE' },
    { img: `${CDN}/687676e2a29b61e5433ed90d_BSME : Annual School Leaders' Conference.webp`, title: "BSME / Annual School Leaders' Conference", date: "28-30 Jan '25  |  Abu Dhabi", text: "Inspiring sessions and invaluable networking unfolded in Abu Dhabi, bringing together education leaders and British schools from across the region. The BSME Annual Conference showcased a shared commitment to shaping the future of learning through innovation and collaboration. The experience highlighted the power of community in driving positive change in education.", linkedin: 'https://www.linkedin.com/feed/update/urn:li:activity:7293273691721732096' },
    { img: `${CDN}/687677abae66c2745e89d9b3_NESA Fall Leadership conference-min.webp`, title: 'NESA Fall Leadership conference', date: "17-20 Oct '24  |  Dubai", text: "At the NESA Fall Leadership Conference, we connected with forward-thinking school leaders and changemakers dedicated to shaping the future of education in the region. We engaged in meaningful dialogues around building stronger partnerships with schools to support their evolving needs. It was inspiring to witness the energy and ideas shared across the community, to empower schools with seamless, technology-driven solutions.", linkedin: 'https://www.linkedin.com/feed/update/urn:li:activity:7252283019242209280' },
    { img: `${CDN}/687687377f14c4010f765b27_BSME Business Leader's Conference.webp`, title: "BSME Business Leader's Conference", date: "9 Nov '24  |  Dubai", text: "Industry experts and education leaders explored fresh strategies for advancing school operations and leadership in Dubai. Through an engaging workshop, we shared insights on financial innovation and empowering schools to achieve operational excellence. It was an inspiring day of thought leadership and collaboration focused on shaping the future of education across the region.", linkedin: 'https://www.linkedin.com/feed/update/urn:li:activity:7260873919170023424', imgClass: 'events_slider_left_align_img' },
    { img: `${CDN}/68768859aece48920cda7a3a_EdInvest Saudi Arabia.jpg`, title: 'EdInvest Saudi Arabia', date: "3-4 Dec '24  |  Riyadh", text: "Haseeb joined industry experts at the EdInvest platform to talk about 'improving profitability through digital transformations in financial services & classrooms'. As the Kingdom moves towards Vision 2030, the event provided a dynamic platform for leading investors, educators, and policymakers to discuss innovative partnerships and opportunities to meet the growing demand for world-class private education.", linkedin: 'https://www.linkedin.com/feed/update/urn:li:activity:7272194224563920898' },
    { img: `${CDN}/6876889a15733cb1a13f2d99_EdInvest MENA.webp`, title: 'EdInvest MENA', date: "13-14 Nov'24  |  Dubai", text: "EdEx MENA brought together education leaders, investors, and innovators from across the region to explore new ideas, partnerships, and solutions driving the future of learning. From school operators to EdTech pioneers, the event offered a powerful platform to discuss opportunities for growth and collaboration in an evolving education landscape.", linkedin: 'https://www.linkedin.com/feed/update/urn:li:activity:7262395621955751938', imgClass: 'events_slider_right_align_img' },
    { img: `${CDN}/6876788e5c360a23b535be8a_Future 100 by Ministry Of UAE (1).jpg`, title: 'Future 100 by Ministry Of UAE', date: "9 Dec '23  |  Dubai", text: "Dextro Campus is thrilled to be recognized as a Future 100 company by the Ministry Of Economy, UAE and the Government Development and the Future Office! A true testament to Dextro Campus's mission orientation, team spirit, and the unstoppable drive to sculpt the future of school payments! A special thanks to HE Abdulla Bin Touq, and HE Ohood Khalfan Al Roumi for extending this honour.", linkedin: 'https://www.linkedin.com/posts/dextrocampus_future100-activity-7143960167443849216-adFT?utm_source=share&utm_medium=member_desktop&rcm=ACoAAAvJ33UBF4XFQ6iZjmb4OUAbzzANx5nikgE' },
    { img: `${CDN}/68768934e24930b19237b6b5_EdInvest Saudi Arabia %2723.webp`, title: "EdInvest Saudi Arabia '23", date: "5-6 Dec '23  |  Riyadh", text: "At Education Investment Saudi, conversations on transforming financial services for K-12 education were dynamic and enlightening. Our co-Founder Haseeb joined industry experts at the event to talk about 'improving profitability through digital transformations in financial services & classrooms'. Grateful for the opportunity to engage and collaborate with some of the best minds in Saudi's education & technology sector.", linkedin: 'https://www.linkedin.com/feed/update/urn:li:activity:7141765813463678976?utm_source=share&utm_medium=member_desktop&rcm=ACoAAAvJ33UBF4XFQ6iZjmb4OUAbzzANx5nikgE' },
    { img: `${CDN}/6876896f5fb4fd128f40ef15_Fintech Kuwait.webp`, title: 'Fintech Kuwait', date: "20-21 Nov '23  |  Kuwait", text: "A delightful few days discovering the future of digital payments in Kuwait at the Fintech Festival! Our Founder, Raman thiagarajan lead a powerhouse panel featuring experts from LuLu Financial Holdings, McKinsey & Company, and Ahli United Bank & Kem, as he unraveled the blueprint of nurturing fintech ecosystems for key industries.", linkedin: 'https://www.linkedin.com/feed/update/urn:li:activity:7132326686611681281?utm_source=share&utm_medium=member_desktop&rcm=ACoAAAvJ33UBF4XFQ6iZjmb4OUAbzzANx5nikgE' },
    { img: `${CDN}/687689f70e1b0aff898d4187_EdInvest MENA %2723.webp`, title: "EdInvest MENA '23", date: "4-5 Oct '23 | Dubai", text: "A pleasure meeting with our peers, partners & potential associates on this mindfully curated platform. Our Founder & Co-founder, Raman Thiagarajan & Haseeb Ahmed respectively, lent their voice at the conference & shared some key insights on revolutionising financial services in education through technology, creating an unmistakable stir in this melting pot of ideas", linkedin: 'https://www.linkedin.com/posts/dextrocampus_edexmena-Dextro Campus-fintech-ugcPost-7117795182879674368-PJ63?utm_source=share&utm_medium=member_desktop&rcm=ACoAAAvJ33UBF4XFQ6iZjmb4OUAbzzANx5nikgE' },
    { img: `${CDN}/68768a4f8af67700fd111886_Dubai Fintech Summit %2723 by DIFC.webp`, title: "Dubai Fintech Summit '23 by DIFC", date: "8-9 May '23 | Dubai", text: "Packed with a cluster of industry experts coming from beyond the length & breadth of the fintech eco-system, a pleasure to meet with like minded folks that are changing the narrative with their tech. As Dextro Campus leads the walk in providing specialised solutions, our founder & Co-founder, Raman Thiagarajan & Haseeb Ahmed, shared their expertise on leveraging technology to transform financial services in education.", linkedin: 'https://www.linkedin.com/feed/update/urn:li:activity:7067506544203993088?utm_source=share&utm_medium=member_desktop&rcm=ACoAAAvJ33UBF4XFQ6iZjmb4OUAbzzANx5nikgE' },
];



export default function AboutUs() {
    const [activeValue, setActiveValue] = useState(0);

    const parentBtnRef = useRef(null);
    const schoolsBtnRef = useRef(null);
    const cardsWrapRef = useRef(null);
    const headingRef = useRef(null);
    const citiesWrapRef = useRef(null);

    // Section 1: Hero Cards Animation
    useEffect(() => {
        const ctx = gsap.context(() => {
            const btnParents = parentBtnRef.current;
            const btnSchools = schoolsBtnRef.current;
            const cards = gsap.utils.toArray('[hero-card]', cardsWrapRef.current);

            if (!btnParents || !btnSchools || cards.length === 0) return;

            const rotateCards = (yValue) => {
                gsap.to(cards, {
                    rotationY: yValue,
                    duration: 0.6,
                    ease: 'expo.inOut',
                    stagger: 0.2,
                });
            };

            const activateParents = () => {
                btnSchools.classList.remove('is-active');
                btnParents.classList.add('is-active');
                rotateCards(0);
            };

            const activateSchools = () => {
                btnParents.classList.remove('is-active');
                btnSchools.classList.add('is-active');
                rotateCards(180);
            };

            const toggleHeroCardState = () => {
                if (btnParents.classList.contains('is-active')) {
                    activateSchools();
                } else {
                    activateParents();
                }
            };

            const isTouchDevice = window.matchMedia('(pointer: coarse)').matches;

            if (isTouchDevice) {
                btnParents.addEventListener('click', activateParents);
                btnSchools.addEventListener('click', activateSchools);
                cards.forEach(card => card.addEventListener('click', toggleHeroCardState));
            } else {
                btnParents.addEventListener('mouseenter', activateParents);
                btnSchools.addEventListener('mouseenter', activateSchools);
                cards.forEach(card => card.addEventListener('mouseenter', toggleHeroCardState));
            }

            return () => {
                if (isTouchDevice) {
                    btnParents.removeEventListener('click', activateParents);
                    btnSchools.removeEventListener('click', activateSchools);
                    cards.forEach(card => card.removeEventListener('click', toggleHeroCardState));
                } else {
                    btnParents.removeEventListener('mouseenter', activateParents);
                    btnSchools.removeEventListener('mouseenter', activateSchools);
                    cards.forEach(card => card.removeEventListener('mouseenter', toggleHeroCardState));
                }
            };
        });

        // Initialize Values Accordion on mount for desktop
        let vCards = gsap.utils.toArray('[v-card]');
        if (window.matchMedia("(min-width: 991px)").matches && vCards.length > 0) {
            vCards.forEach((card, i) => {
                if (i === 0) {
                    gsap.set(card, { width: '100%' });
                    gsap.set(card.querySelector('[v-card-content]'), { autoAlpha: 1 });
                    gsap.set(card.querySelector('[v-card-side-bar-text]'), { autoAlpha: 0 });
                } else {
                    gsap.set(card, { width: '8rem' });
                    gsap.set(card.querySelector('[v-card-content]'), { autoAlpha: 0 });
                    gsap.set(card.querySelector('[v-card-side-bar-text]'), { autoAlpha: 1 });
                }
            });
        }

        return () => ctx.revert();
    }, []);

    // Effect for Values Accordion interaction

    // Section 2: What We Do (SplitType) Animation
    useEffect(() => {
        if (!headingRef.current) return;

        let typeSplit1;
        let setupAnimation = () => {
            if (typeSplit1) typeSplit1.revert();

            typeSplit1 = new SplitType(headingRef.current, {
                types: 'words, chars'
            });

            gsap.from(headingRef.current.querySelectorAll('.char'), {
                color: '#9F9F9F',
                duration: 0.2,
                stagger: 0.05,
                scrollTrigger: {
                    trigger: headingRef.current,
                    start: 'top 70%',
                    end: 'bottom 55%',
                    scrub: 0.1
                }
            });
        };

        const ctx = gsap.context(() => {
            setupAnimation();

            let resizeTimer;
            const handleResize = () => {
                clearTimeout(resizeTimer);
                resizeTimer = setTimeout(() => {
                    // Only revert THIS specific context's animations/triggers
                    // Instead of destroying the entire website's triggers globally!
                    ctx.revert();
                    setupAnimation();
                    ScrollTrigger.refresh();
                }, 250);
            };

            window.addEventListener('resize', handleResize);

            return () => {
                window.removeEventListener('resize', handleResize);
                clearTimeout(resizeTimer);
            };
        });

        return () => {
            if (typeSplit1) typeSplit1.revert();
            ctx.revert();
        };
    }, []);

    // Section 8: Values Accordion Interaction
    const handleValueInteraction = (index) => {
        if (activeValue === index) return;

        setActiveValue(index);

        if (window.matchMedia("(min-width: 991px)").matches) {
            const ctx = gsap.context(() => {
                const cards = gsap.utils.toArray('[v-card]');

                // Deactivate all
                cards.forEach((card, i) => {
                    if (i === index) return;
                    gsap.to(card, { width: '8rem', duration: 0.6, ease: 'power2.out' });
                    gsap.to(card.querySelector('[v-card-content]'), { autoAlpha: 0, duration: 0.4, ease: 'power2.out' });
                    gsap.to(card.querySelector('[v-card-side-bar-text]'), { autoAlpha: 1, duration: 0.4, ease: 'power2.out' });
                });

                // Activate chosen
                const targetCard = cards[index];
                gsap.to(targetCard, { width: '100%', duration: 0.6, ease: 'power2.out' });
                gsap.to(targetCard.querySelector('[v-card-content]'), { autoAlpha: 1, duration: 0.5, ease: 'power2.out' }, '>-0.3');
                gsap.to(targetCard.querySelector('[v-card-side-bar-text]'), { autoAlpha: 0, duration: 0.5, ease: 'power2.out' });
            });
            return () => ctx.revert();
        }
    };

    // Section 3: Growth Cities Animation
    useEffect(() => {
        if (!citiesWrapRef.current) return;

        const ctx = gsap.context(() => {
            const trigger = citiesWrapRef.current;
            const items = gsap.utils.toArray('[about-cities-item]', trigger);

            if (items.length === 0) return;

            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: trigger,
                    start: 'top 60%',
                    toggleActions: 'play none none none'
                }
            });

            const isMobile = window.matchMedia("(max-width: 991px)").matches;

            items.forEach((item, i) => {
                const block = item.querySelector('[about-cities-block]');
                const content = item.querySelector('[about-cities-content]');

                if (!block || !content) return;

                if (isMobile) {
                    tl.from(block, {
                        opacity: 0,
                        x: '8%',
                        duration: 0.6,
                        ease: 'power2.out'
                    }, i * 0.3);
                } else {
                    tl.from(block, {
                        right: 'auto',
                        left: '0%',
                        duration: 1,
                        backgroundColor: '#F8F9FA',
                        ease: 'power2.out'
                    }, i * 0.3); // stagger
                }

                tl.from(content, {
                    opacity: 0,
                    x: '8%',
                    duration: 0.6,
                    ease: 'power2.out'
                }, `-=${0.8 - i * 0.1}`); // overlap
            });
        });

        return () => ctx.revert();
    }, []);


    return (
        <main className="main-wrapper">

            {/* ══════════════════════════════════════════
                SECTION 1 — About Hero
            ══════════════════════════════════════════ */}
            <section className="section_about-hero">
                <div className="padding-global-v2 padding-section-large">
                    <div className="container-large">
                        <div className="about-hero_wrap">
                            <div className="about-hero_header">
                                <div className="tag is-text">WHO ARE WE</div>
                                <div className="padding-bottom padding-xsmall"></div>
                                <h1 className="about-hero_heading">
                                    <div className="about-hero_inline">We deliver advanced school and college management solutions through specialized web and app services </div>
                                    <button ref={parentBtnRef} className="about-hero_btn is-active is-a">
                                        <div>dextro</div>
                                    </button>
                                    <div className="about-hero_inline">&amp;</div>
                                    <button ref={schoolsBtnRef} className="about-hero_btn is-schools">
                                        <div>schools</div>
                                    </button>
                                </h1>
                            </div>
                            <div className="padding-bottom padding-huge"></div>
                            <div className="about-hero_list" ref={cardsWrapRef}>
                                {ALPHABET_CARDS.map((card, i) => (
                                    <div key={i} className={`about-hero_card_component ${card.wrapClass}`}>
                                        <div hero-card="" className="about-hero_card_item">
                                            <div className={`about-hero_card_front padding-0 ${card.frontClass || ''}`}>
                                                <div className="about-hero_card_img-wrap" style={{ height: '100%' }}>
                                                    <img src={card.src} loading="lazy" alt="letter" className="img-auto" style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block', mixBlendMode: 'multiply' }} />
                                                </div>
                                            </div>
                                            <div className={`about-hero_card_back${card.backClass ? ' ' + card.backClass : ''}`}>
                                                <div className="about-hero_card_img-wrap" style={{ height: '100%' }}>
                                                    <img src={card.back} loading="lazy" alt="school feature" className="img-auto" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', borderRadius: '14px', border: '2px solid rgba(0,0,0,0.05)', backgroundColor: '#fff' }} />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ══════════════════════════════════════════
                SECTION 2 — What We Do
            ══════════════════════════════════════════ */}
            <section className="section_about-work">
                <div className="padding-global-v2 padding-section-large">
                    <div className="about-work_container" style={{ maxWidth: '1400px', margin: '0 auto' }}>
                        {/* The "Rectangle" Layout */}
                        <div className="bg-white rounded-[1.5rem] p-5 sm:p-8 md:p-10 lg:px-20 lg:py-10 relative w-full mx-auto" style={{ 
                            boxShadow: '0 0 0 1px rgba(0,0,0,0.05), 0 20px 40px -10px rgba(0,0,0,0.1)'
                        }}>
                            
                            <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 items-stretch justify-between">
                                {/* Left Column: Text, Features, & Stats */}
                                <div className="flex-1 lg:flex-[1.2] w-full text-left flex flex-col items-start py-2">
                                    {/* Subtitle / Tag */}
                                    <div className="text-blue-700 text-sm font-semibold tracking-wider uppercase mb-3">
                                        WHAT WE DO
                                    </div>
                                    
                                    {/* Heading */}
                                    <h2 ref={headingRef} className="text-[1.6rem] sm:text-[2rem] md:text-[2.5rem] lg:text-[2.75rem] leading-tight font-medium m-0 mb-4 max-w-[750px] text-gray-900">
                                        Smart ERP for Modern Education
                                    </h2>

                                    {/* Description */}
                                    <p className="text-base sm:text-lg text-gray-600 leading-relaxed m-0 mb-8 max-w-[650px]">
                                        A unified ERP solution designed to simplify and digitize educational institutions. It connects administrators, teachers, students, and parents on one platform, efficiency, and overall management while supporting the shift to smart, tech-enabled campuses
                                    </p>

                                    {/* Vertical List of Features with Glowing Dots */}
                                    <ul className="flex flex-col gap-5 m-0 p-0 list-none w-full">
                                        {[
                                            'All-in-one ERP system for institutions',
                                            'Connects all stakeholders digitally',
                                            'Enables quick and easy communication',
                                            'Improves administrative efficiency',
                                            'Supports smart campus transformation',
                                            'User-friendly and intuitive system',
                                            'Cost-effective and scalable solution',
                                        ].map((point, i) => {
                                            const colors = [
                                                'shadow-[0_0_10px_rgba(34,211,238,0.9)] bg-cyan-400',
                                                'shadow-[0_0_10px_rgba(45,212,191,0.9)] bg-teal-400',
                                                'shadow-[0_0_10px_rgba(74,222,128,0.9)] bg-green-400',
                                                'shadow-[0_0_10px_rgba(56,189,248,0.9)] bg-sky-400',
                                                'shadow-[0_0_10px_rgba(167,139,250,0.9)] bg-purple-400',
                                                'shadow-[0_0_10px_rgba(251,146,60,0.9)] bg-orange-400',
                                                'shadow-[0_0_10px_rgba(244,114,182,0.9)] bg-pink-400',
                                            ];
                                            return (
                                                <li key={i} className="flex items-start gap-4">
                                                    <span className={`w-3.5 h-3.5 mt-1.5 rounded-full flex-shrink-0 ${colors[i % colors.length]}`}></span>
                                                    <span className="text-gray-800 font-medium text-base sm:text-lg text-left">{point}</span>
                                                </li>
                                            );
                                        })}
                                    </ul>

                                    {/* Stats */}
                                    <div className="flex flex-row gap-10 sm:gap-16 items-center justify-center sm:justify-start w-full mt-10 pt-8 border-t border-gray-100">
                                        <div className="text-center sm:text-left">
                                            <div className="text-3xl sm:text-4xl font-bold text-[#1C3B87] leading-tight">100+</div>
                                            <div className="text-[10px] sm:text-[11px] font-semibold text-gray-500 uppercase tracking-wider mt-1.5">Schools Onboarded</div>
                                        </div>
                                        <div className="text-center sm:text-left">
                                            <div className="text-3xl sm:text-4xl font-bold text-[#1C3B87] leading-tight">24x7</div>
                                            <div className="text-[10px] sm:text-[11px] font-semibold text-gray-500 uppercase tracking-wider mt-1.5">Technical Support</div>
                                        </div>
                                    </div>
                                </div>

                                {/* Right Column: Image scaling naturally to display full content */}
                                <div className="flex-1 w-full max-w-full lg:max-w-[500px] mx-auto lg:mx-0 relative mt-10 md:mt-12 lg:mt-0 flex items-center justify-center">
                                    <div className="relative w-full rounded-2xl overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.15)] flex-grow">
                                        <img 
                                            src="/dextro-img/ChatGPT Image Mar 20, 2026, 01_18_37 PM.png" 
                                            loading="lazy" 
                                            alt="Smart ERP Hub" 
                                            className="w-full h-auto block object-contain"
                                        />
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </section>



            {/* ══════════════════════════════════════════
                SECTION 3 — Growth Cities
            ══════════════════════════════════════════ */}
            <section className="section_about-cities">
                <div className="padding-global-v2 padding-section-large">
                    <div className="container-medium">
                        <div className="about-cities_wrap">
                            <div className="about-cities_header">
                                <div className="about-cities_icon">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 70 94" fill="none" className="svg">
                                        <g clipPath="url(#clip0_2638_962)">
                                            <path d="M7.63639 52.7519L36.5285 94.353L63.6115 51.5522C77.764 29.1863 61.6936 0 35.2261 0C8.10702 0 -7.83312 30.4777 7.63639 52.7519Z" fill="#C49B47" />
                                            <circle cx="34.3054" cy="31.781" r="15.3953" fill="#F8F9FA" stroke="#C49B47" strokeWidth="3.13685" />
                                        </g>
                                    </svg>
                                </div>
                                <div>
                                    <h2 className="about-cities_heading heading-style-h2">Our Core Values</h2>
                                    <p className="text-size-xlarge">The Pillars Behind Our Progress</p>
                                </div>
                            </div>
                            <div className="padding-bottom padding-large"></div>
                            <div about-cities-wrap="" className="about-cities_list" ref={citiesWrapRef}>
                                {CITIES.map((item, i) => (
                                    <div key={i} about-cities-item="" className="about-cities_item">
                                        <div about-cities-content="" className="about-cities_content">
                                            <div className="about-cities_partner-wrap">
                                                <div className="text-size-xlarge font-semibold text-gray-800 md:text-black">{item.count.split('\n').map((line, j) => <span key={j}>{line}{j < item.count.split('\n').length - 1 && <br />}</span>)}</div>
                                            </div>
                                            <div className={`about-cities_details${item.isLast ? ' is-last' : ''} w-full md:w-auto`}>
                                                <div className="about-cities_details-text text-gray-600 md:text-black">{item.details}</div>
                                            </div>
                                        </div>
                                        <div about-cities-block="" className="about-cities_year-block" style={{ padding: 0, overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                            <img 
                                                src={`/core_values/${item.year}.png`} 
                                                alt={item.year} 
                                                style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ══════════════════════════════════════════
                SECTION 4 — Why Choose Dextro Campus?
            ══════════════════════════════════════════ */}
            <section className="section_why-choose">
                <div className="why-choose_container">
                    <div className="why-choose_header text-center lg:text-left mb-8 md:mb-12">
                        <h2 className="why-choose_heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-3">Why Choose Dextro Campus?</h2>
                        <p className="why-choose_subtitle text-sm sm:text-base md:text-lg text-gray-600 max-w-2xl mx-auto lg:mx-0">
                            Trusted by 1,300+ schools for our commitment to excellence, innovation, and customer success.
                        </p>
                    </div>

                    <div className="why-choose_grid">
                        {WHY_CHOOSE_DATA.map((card, index) => {
                            return (
                                <div
                                    key={index}
                                    className="why-choose_card w-full flex flex-col bg-white rounded-[1.25rem] overflow-hidden shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl cursor-pointer"
                                >
                                    {/* Top Box: Image */}
                                    <div className="w-full aspect-video bg-slate-50 flex items-center justify-center overflow-hidden">
                                        <img 
                                            src={card.imgSrc} 
                                            alt={card.title} 
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                    
                                    {/* Bottom Box: Text */}
                                    <div className="p-5 sm:p-6 md:p-8 flex flex-col flex-1">
                                        <h3 className="why-choose_card-title text-lg sm:text-xl md:text-2xl font-semibold text-gray-900 mb-2">
                                            {card.title}
                                        </h3>
                                        <p className="why-choose_card-description text-sm sm:text-base text-gray-500 leading-relaxed m-0">
                                            {card.description}
                                        </p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>




            {/* ══════════════════════════════════════════
                SECTION 7 — Our Mission
            ══════════════════════════════════════════ */}
            <section className="section_about-mission">
                <div className="padding-global-v2 padding-section-large pt-0 lg:pt-16">
                    <div className="container-large">
                        <div className="about-mission_wrap flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
                            {/* Left Side: Header & Image */}
                            <div className="about-mission_content-left flex-[1.2] w-full flex flex-col">
                                <div className="about-mission_header mb-6 lg:mb-10 text-center lg:text-left">
                                    <div className="text-blue-700 text-xs sm:text-sm font-semibold tracking-wider uppercase mb-3">
                                        MEASURABLE IMPACT
                                    </div>
                                    <h2 className="text-[1.8rem] sm:text-[2.2rem] lg:text-[2.75rem] leading-tight font-medium m-0 text-gray-900">
                                        Measurable Impact & Benefits
                                    </h2>
                                </div>
                                <div className="about-mission_img-wrap w-full lg:max-w-none">
                                    <img 
                                        src="/choose_dextro/Gemini_Generated_Image_1xtcqb1xtcqb1xtc (1).png" 
                                        loading="lazy" 
                                        alt="Measurable Impact" 
                                        className="w-full aspect-[4/3] sm:aspect-[16/9] lg:aspect-auto lg:h-auto object-cover rounded-[1.5rem] lg:rounded-[2rem] shadow-[0_10px_30px_rgba(0,0,0,0.1)]" 
                                    />
                                </div>
                            </div>
                            
                            {/* Right Side: Stats Card */}
                            <div className="about-mission_content flex-1 w-full bg-white p-6 sm:p-8 lg:p-12 rounded-[1.5rem] lg:rounded-[2rem] shadow-[0_10px_40px_rgba(0,0,0,0.06)] border border-gray-100 flex flex-col justify-center">
                                <div className="space-y-6 sm:space-y-8">
                                    <p className="text-base sm:text-lg lg:text-xl font-medium text-gray-800 leading-relaxed border-b border-gray-100 pb-5 m-0">
                                        Institutions report improvements within the first semester:
                                    </p>
                                    
                                    <ul className="space-y-6 sm:space-y-8 pt-2 m-0 p-0 list-none">
                                        <li className="flex items-start gap-4 sm:gap-6">
                                            <div className="flex-none w-[50px] h-[50px] sm:w-[60px] sm:h-[60px] rounded-full bg-blue-50 text-blue-700 flex items-center justify-center text-lg sm:text-[1.1rem] font-bold shrink-0 border border-blue-100">70%</div>
                                            <div>
                                                <h4 className="text-base sm:text-lg font-bold text-gray-900 mb-1 mt-0">Administrative Workload</h4>
                                                <p className="text-sm sm:text-base text-gray-600 m-0 leading-relaxed">Reduction in workload managed through intelligent automation.</p>
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-4 sm:gap-6">
                                            <div className="flex-none w-[50px] h-[50px] sm:w-[60px] sm:h-[60px] rounded-full bg-blue-50 text-blue-700 flex items-center justify-center text-lg sm:text-[1.1rem] font-bold shrink-0 border border-blue-100">50%</div>
                                            <div>
                                                <h4 className="text-base sm:text-lg font-bold text-gray-900 mb-1 mt-0">Cost Reduction</h4>
                                                <p className="text-sm sm:text-base text-gray-600 m-0 leading-relaxed">Overall savings significantly boosted by eliminating paper processes.</p>
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-4 sm:gap-6">
                                            <div className="flex-none w-[50px] h-[50px] sm:w-[60px] sm:h-[60px] rounded-full bg-blue-50 text-blue-700 flex items-center justify-center text-lg sm:text-[1.1rem] font-bold shrink-0 border border-blue-100">100%</div>
                                            <div>
                                                <h4 className="text-base sm:text-lg font-bold text-gray-900 mb-1 mt-0">Real-Time Connectivity</h4>
                                                <p className="text-sm sm:text-base text-gray-600 m-0 leading-relaxed">Instant and unified access between students, teachers, and parents.</p>
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-4 sm:gap-6">
                                            <div className="flex-none w-[50px] h-[50px] sm:w-[60px] sm:h-[60px] rounded-full bg-blue-50 text-blue-700 flex items-center justify-center text-lg sm:text-[1.1rem] font-bold shrink-0 border border-blue-100">95%</div>
                                            <div>
                                                <h4 className="text-base sm:text-lg font-bold text-gray-900 mb-1 mt-0">Parent Satisfaction</h4>
                                                <p className="text-sm sm:text-base text-gray-600 m-0 leading-relaxed">Achieved through greatly enhanced transparency and active engagement.</p>
                                            </div>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ══════════════════════════════════════════
                SECTION 8 — Our Values
            ══════════════════════════════════════════ */}
            <section className="section_about-values">
                <div className="padding-global-v2 padding-section-large">
                    <div className="container-large">
                        <div className="about-values_wrap">
                            <div className="about-values_header">
                                <div className="tag is-text">Our Values</div>
                                <div className="padding-bottom padding-xxsmall"></div>
                                <h2 className="about-values_heading heading-style-h2">
                                    At the heart of our organisation is a culture that <span className="about-values_heading-span">values</span> creativity, collaboration &amp; growth
                                </h2>
                            </div>
                            <div className="padding-bottom padding-huge"></div>
                            <div className="about-values_grid" style={{ minHeight: '100%', height: 'auto' }}>
                                {VALUES_DATA.map((v, i) => (
                                    <div
                                        key={i}
                                        v-card=""
                                        className={`about-values_card${activeValue === i ? ' is-active' : ''} !h-[500px] sm:!h-[520px] md:!h-[560px] lg:!h-[600px] !max-h-none relative`}
                                        onClick={() => handleValueInteraction(i)}
                                        onMouseEnter={() => handleValueInteraction(i)}
                                    >
                                        <div v-card-content="" className="about-values_content absolute inset-0 w-full h-full flex flex-col justify-start" style={{ padding: 0, justifyContent: 'flex-start' }}>
                                            {/* Floating rounded image banner tweaked for perfect visual balance */}
                                            <div className="w-full flex-none p-6 pb-2 md:p-8 md:pb-4 h-[200px] sm:h-[240px] md:h-[280px] lg:h-[320px]">
                                                <div className="w-full h-full overflow-hidden rounded-[1.5rem] md:rounded-[2rem] bg-white shadow-sm border border-black/5 relative">
                                                    <img src={v.img} loading="lazy" alt={v.title} className="absolute inset-0 w-full h-full object-cover object-top" />
                                                </div>
                                            </div>
                                            {/* Text content area securely expanding without any risk of bottom crop */}
                                            <div className="w-full relative z-10 px-6 pb-6 md:px-8 md:pb-8 pt-2 md:pt-4 flex flex-col justify-start flex-grow overflow-hidden">
                                                <h3 className="about-values_card-heading heading-style-h3 mt-0 mb-3">{v.title}</h3>
                                                <p className="text-size-medium !mb-6 leading-relaxed text-slate-800 opacity-95">{v.text}</p>
                                            </div>
                                        </div>
                                        <div className="about-values_left-wrap">
                                            <div className="about-values_number">{v.num}</div>
                                            <div v-card-side-bar-text="" className="about-values_text-vertical">{v.title}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>



        </main>
    );
}
