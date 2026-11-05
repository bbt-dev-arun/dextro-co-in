import { useLayoutEffect, useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Swiper, { Navigation } from 'swiper';
import SplitType from 'split-type';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';

gsap.registerPlugin(ScrollTrigger);

const CDN = 'https://cdn.prod.website-files.com/622da43f87e21836ee21bed6';

const StarSVG = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 27 26" fill="none" preserveAspectRatio="xMidYMid meet" aria-hidden="true" role="img">
        <path d="M12.0587 1.71266C12.418 0.607083 13.982 0.607083 14.3413 1.71266L16.5677 8.56494C16.7284 9.05937 17.1891 9.39412 17.709 9.39412H24.9139C26.0764 9.39412 26.5597 10.8817 25.6192 11.5649L19.7903 15.7999C19.3698 16.1055 19.1938 16.6471 19.3544 17.1415L21.5809 23.9938C21.9401 25.0994 20.6747 26.0187 19.7342 25.3354L13.9053 21.1005C13.4848 20.7949 12.9152 20.7949 12.4947 21.1005L6.66576 25.3354C5.7253 26.0187 4.45992 25.0994 4.81915 23.9938L7.04559 17.1415C7.20624 16.6471 7.03025 16.1055 6.60966 15.7999L0.780762 11.5649C-0.159695 10.8817 0.323637 9.39412 1.4861 9.39412H8.69102C9.21089 9.39412 9.67164 9.05937 9.83229 8.56494L12.0587 1.71266Z" fill="currentColor" />
    </svg>
);

const PLACEHOLDER_IMG = 'https://www.alaska.edu/_resources/images/placeholders/profile.png';

const testimonials = [
    {
        name: 'Preeti Sharma', school: 'Student, Grade 12', date: '12 March, 2026',
        quote: 'My favorite part is being able to check my results directly on the app. It’s so easy to see my marks and track my progress throughout the year. I also love how I can see my attendance every day.',
        img: '/student-testimonial/female1.webp',
    },
    {
        name: 'Aarav Verma', school: 'Student, Grade 4', date: '15 February, 2026',
        quote: "Doing homework is much easier now because I can see all my assignments in one place. I never miss a submission because the app sends me reminders. It’s very simple and helps me stay organized.",
        img: '/student-testimonial/male1.png',
    },
    {
        name: 'Amit Bachchan', school: 'Student, Grade 12', date: '28 January, 2026',
        quote: "I can appear for my practice tests online through the Dextro app. The interface is very friendly and works smoothly on my phone. It’s a great way to prepare for my board exams.",
        img: '/student-testimonial/male2.avif',
    },
    {
        name: 'Saiqua Jabeen', school: 'Student, Grade 7', date: '10 March, 2026',
        quote: "Checking our school timetable and exam schedule is so fast now. I don't have to carry a physical diary anymore. Everything I need for school is right here in the app.",
        img: '/student-testimonial/female2.jpg',
    },
    {
        name: 'Aryan Joshi', school: 'Student, Grade 12', date: '05 March, 2026',
        quote: "The app is very easy to use. I can see my daily attendance and get school news instantly. It feels great to have everything digital and modern.",
        img: '/student-testimonial/male32.png',
    },
    {
        name: 'Arjun Rana', school: 'Student, Grade 4', date: '14 March, 2026',
        quote: "The app is super fast and I can check my class notes and project deadlines anytime. It's really helpful for keeping everything in one place.",
        img: '/student-testimonial/male4.avif',
    },
    {
        name: 'Anjali Kohli', school: 'Student, Grade 5', date: '16 March, 2026',
        quote: "I can easily see my attendance and upcoming exams on the app. It makes managing my school life very simple.",
        img: '/student-testimonial/female3.jpg',
    },
    {
        name: 'Ishita Verma', school: 'Student, Grade 10', date: '18 March, 2026',
        quote: "Checking my homework and school alerts on the app is so easy. It helps me stay on top of my studies without any stress.",
        img: '/student-testimonial/female4.jpg',
    },
    {
        name: 'Kavya Singh', school: 'Student, Grade 9', date: '20 March, 2026',
        quote: "I use the app to check my exam schedule and results. It's very fast and I can access it anytime from my phone.",
        img: '/student-testimonial/femal4.jpg',
    },
];

export default function Testimonials() {
    const sectionRef = useRef(null);
    const swiperRef = useRef(null);
    const swiperInstanceRef = useRef(null);

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            const wrap = sectionRef.current?.querySelector('[testimonial-wrap]');
            if (!wrap) return;

            /* ── testimonialIntro() ── */
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: wrap,
                    start: 'top 95%',
                    end: 'bottom 70%',
                    toggleActions: 'play none none none',
                },
            });

            // 1. Testimonial images scale in immediately
            tl.from(wrap.querySelectorAll('[testimonial-img]'), {
                scale: 0.6,
                opacity: 0,
                duration: 0.5,
                ease: 'power2.out',
            });

            // 2. Header elements: PARENTS VOICE + heading + all elements in slides
            tl.from(wrap.querySelectorAll('[testimonial-element]'), {
                opacity: 0,
                y: '2rem',
                duration: 0.5,
                ease: 'power2.out',
                stagger: 0.05,
            }, '<'); // Start at the same time as images

            // 3. SplitType for quotes
            const quotes = wrap.querySelectorAll('[testimonial-quote]');
            quotes.forEach(quote => {
                const text = new SplitType(quote, { types: 'lines' });
                tl.from(text.lines, {
                    opacity: 0,
                    y: '1.5rem',
                    duration: 0.4,
                    ease: 'power2.out',
                    stagger: 0.03
                }, '-=0.3');
            });
            // 4. Adjacent swiper slides slide in from sides
            const nextSlide = wrap.querySelector('.swiper-slide.is-testimonial.swiper-slide-next');
            if (nextSlide) {
                tl.from(nextSlide, {
                    x: '10%', scale: 0.9, opacity: 0, duration: 0.5, ease: 'power2.out',
                }, '-=0.4');
            }
            // 5. Telescope decoration
            tl.from(wrap.querySelectorAll('[testimonial-scope]'), {
                scale: 0.8, opacity: 0, duration: 0.5, ease: 'power2.out',
            }, '-=0.3');

        }, sectionRef);

        return () => ctx.revert();
    }, []);

    useEffect(() => {
        // Refresh ScrollTrigger after a delay to account for layout shifts
        const t = setTimeout(() => {
            ScrollTrigger.refresh();
            // Force Locomotive/Lenis to natively recalculate the page's final document height 
            // *after* SplitType lines populate and Swiper cards render their images.
            window.dispatchEvent(new Event('resize'));
        }, 800);
        return () => clearTimeout(t);
    }, []);

    useEffect(() => {
        /* ── Swiper init — matches original index.html exactly ── */
        if (swiperRef.current) {
            swiperInstanceRef.current = new Swiper(swiperRef.current, {
                modules: [Navigation],
                speed: 480,
                centeredSlides: true,
                loop: false,
                spaceBetween: '4%',
                mousewheel: false, // Disabled mousewheel so the page scroll isn't hijacked!
                keyboard: { enabled: true, onlyInViewport: true },
                breakpoints: {
                    280: { slidesPerView: 1.1, spaceBetween: '-1%' },
                    768: { slidesPerView: 1, spaceBetween: '-2%' },
                    992: { slidesPerView: 1, spaceBetween: '-2%' },
                },
                navigation: {
                    nextEl: sectionRef.current.querySelector('.swiper-next'),
                    prevEl: sectionRef.current.querySelector('.swiper-prev'),
                    disabledClass: 'is-disabled'
                },
                slideActiveClass: 'is-active',
                slideDuplicateActiveClass: 'is-active',
            });
        }

        return () => {
            if (swiperInstanceRef.current) {
                swiperInstanceRef.current.destroy();
                swiperInstanceRef.current = null;
            }
        };
    }, []);

    return (
        <section className="section_testimonial" ref={sectionRef} style={{ overflow: 'hidden', position: 'relative' }}>
            <div className="padding-global-v2 padding-section-large">
                <div className="container-large">
                    <div testimonial-wrap="" className="testimonial_wrap">
                        <div className="testimonial_header">
                            <div testimonial-element="" className="tag is-text">STUDENT VOICE</div>
                            <div className="padding-bottom padding-xsmall"></div>
                            <h2 testimonial-element="" className="testimonial_heading heading-style-h1">Stories from our Students </h2>
                        </div>
                        <div className="padding-bottom padding-xlarge"></div>
                        <div className="testimonial_swiper_component">
                            <div className="testimonial_swiper_wrap">
                                <div className="swiper is-testimonial" ref={swiperRef}>
                                    <div className="swiper-wrapper is-testimonial">
                                        {testimonials.map((t, i) => (
                                            <div key={i} className="swiper-slide is-testimonial">
                                                <div className="testimonial_slide">
                                                    <div className="testimonial_slide-grid">
                                                        <div className="testimonial_content">
                                                            <div>
                                                                <div testimonial-element="" className="heading-style-h5 text-weight-medium">{t.name}</div>
                                                                <div className="padding-bottom padding-tiny"></div>
                                                                <div testimonial-element="" className="text-size-large">{t.school}</div>
                                                            </div>
                                                            <div className="testimonial_slide_content">
                                                                <div className="testimonial_slide_details">
                                                                    <div testimonial-element="" className="testimonial_slide_rating">
                                                                        {[...Array(5)].map((_, si) => (
                                                                            <div key={si} className="testimonial_slide_star w-embed"><StarSVG /></div>
                                                                        ))}
                                                                    </div>
                                                                    <div testimonial-element="" className="testimonial_slide_date">
                                                                        <div testimonial-element="" className="text-size-medium">{t.date}</div>
                                                                    </div>
                                                                </div>
                                                                <div className="max-width is-27rem">
                                                                    <p testimonial-quote="" className="text-size-large text-weight-normal">{t.quote}</p>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div className="testimonial_img-parent">
                                                            <div testimonial-img="" className="testimonial_img-wrap">
                                                                <img src={t.img} loading="eager" sizes="100vw" alt={t.name} className="img-cover" />
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                <div testimonial-element="" className="testimonial_slider_btn-wrap">
                                    <a href="#" className="testimonial_slider_btn swiper-prev w-inline-block">
                                        <div className="icon-embed-small w-embed">
                                            <svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="img" width="100%" height="100%" viewBox="0 0 24 24">
                                                <path fill="currentColor" d="M12.707 17.293L8.414 13H18v-2H8.414l4.293-4.293l-1.414-1.414L4.586 12l6.707 6.707z"></path>
                                            </svg>
                                        </div>
                                    </a>
                                    <a href="#" className="testimonial_slider_btn swiper-next w-inline-block">
                                        <div className="icon-embed-small w-embed">
                                            <svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="img" width="100%" height="100%" viewBox="0 0 24 24">
                                                <path fill="currentColor" d="m11.293 17.293l1.414 1.414L19.414 12l-6.707-6.707l-1.414 1.414L15.586 11H6v2h9.586z"></path>
                                            </svg>
                                        </div>
                                    </a>
                                </div>
                            </div>
                        </div>
                        <div testimonial-scope="" className="testimonial_abs-wrap">
                            <img src={`${CDN}/67da7e672525f92ae2c877cb_telescope.webp`} loading="lazy" width="174" height="244" alt="" className="img-auto" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
