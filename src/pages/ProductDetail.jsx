import SEO from '../components/SEO';
import React, { useLayoutEffect, useRef, useState, useEffect } from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Flip } from 'gsap/Flip';
import { CheckCircle, Zap, Shield, Database, Palette, Code, Smartphone, ShoppingCart, Atom, Server, FileCode, Layout, Leaf, Users, DollarSign, Clock, BarChart, FileText, Calendar, BookOpen, ScanBarcode, Search, TrendingUp, Package, Bell, TrendingDown, MapPin, GitBranch, Truck, CreditCard, Lock, Globe, ShieldCheck, Check } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { productsData } from '../data/productsData';

gsap.registerPlugin(ScrollTrigger, Flip);

const genericIcons = [
    <Zap size={24} />,
    <Shield size={24} />,
    <Database size={24} />,
    <CheckCircle size={24} />
];

const ProductDetail = () => {
    const { productId } = useParams();
    const product = productsData[productId];

    const mainRef = useRef(null);
    const heroRef = useRef(null);
    const [imgLoaded, setImgLoaded] = useState(false);

    useEffect(() => {
        setImgLoaded(false);
    }, [product]);

    useLayoutEffect(() => {
        if (!product || !imgLoaded) return;

        window.scrollTo(0, 0);

        const ctx = gsap.context(() => {
            const tl = gsap.timeline();

            // 1. Text flying in animation from ForSchools
            const titleWords = gsap.utils.toArray('.s-hero_header-span');
            titleWords.forEach((word, i) => {
                tl.from(word, {
                    z: "100rem",
                    x: i % 2 === 0 ? "-400%" : "400%",
                    y: i % 3 === 0 ? "-400%" : "400%",
                    scale: 3.5,
                    duration: 2,
                    ease: "power2.out"
                }, 0);
            });

            const descWords = gsap.utils.toArray('.s-hero_para-span');
            descWords.forEach((word, i) => {
                tl.from(word, {
                    z: "80rem",
                    x: i % 2 === 0 ? "800%" : "-800%",
                    y: i % 3 === 0 ? "300%" : "-300%",
                    scale: 2.5,
                    duration: 2,
                    ease: "power2.out"
                }, 0);
            });

            // 2. Hero Background Elements
            tl.from("[hero-circle-1]", { scale: 0, duration: 2, ease: "back.out(1.7)" }, 0.2);
            tl.from("[hero-circle-2]", { scale: 0, duration: 2.4, ease: "back.out(1.7)" }, "<.2");
            tl.from("[hero-circle-3]", { scale: 0, duration: 2.2, ease: "back.out(1.7)" }, "<.2");

            // 3. Hero Element scaling
            tl.from("[hero-lottie]", { scale: 1.4, opacity: 0, duration: 1.2, ease: "power2.out" }, 1.4);

            // 4. Slide in wrap & remove bg
            tl.to("[hero-wrap]", { y: "0vh", delay: 1.8, duration: 0.8, ease: "power2.out" }, 0);
            tl.to("[hero-bg]", { opacity: 0, display: "none", duration: 0.4, ease: "power2.out" });

            // 5. ScrollTrigger Flip Animation (Removed per user request)

            // 6. Stats Animation (Removed)

            // 7. Dynamic Section Animations
            const sections = [
                { trigger: '.product-features-grid', targets: '.product-features-grid > div' },
                { trigger: '.product-benefits-grid', targets: '.product-benefits-grid > div' },
                { trigger: '.product-modules-grid', targets: '.product-modules-grid > div' },
                { trigger: '.product-tech-grid', targets: '.product-tech-grid > div' },
                { trigger: '.product-services-grid', targets: '.product-services-grid > div' },
                { trigger: '.product-hr-modules-grid', targets: '.product-hr-modules-grid > div' }
            ];

            sections.forEach(sec => {
                const targets = gsap.utils.toArray(sec.targets);
                if (targets.length > 0) {
                    gsap.from(targets, {
                        scrollTrigger: {
                            trigger: sec.trigger,
                            start: 'top 80%',
                        },
                        y: 40,
                        opacity: 0,
                        duration: 0.8,
                        stagger: 0.15,
                        ease: 'power2.out'
                    });
                }
            });

        }, mainRef);

        setTimeout(() => {
            ScrollTrigger.refresh();
        }, 100);

        return () => ctx.revert();
    }, [product]);

    // Force strict layout recalculation when a new hero image completely loads
    useEffect(() => {
        if (imgLoaded) {
            ScrollTrigger.refresh();
        }
    }, [imgLoaded]);

    if (!product) {
        return <Navigate to="/" />;
    }

    const titleWords = product.title.split(' ');
    const descWords = product.description.split(' ');

    return (
        <div className="page-wrapper" style={{ opacity: 1 }}>
            <SEO title={product.title} description={product.description} />
            <Navbar />
            <main ref={mainRef} className="main-wrapper">

                {/* 1. HERO - Exact replica of ForSchoolsHero */}
                <header className="section_schs_hero pt-8 md:pt-0 pb-0 md:pb-16 lg:pb-20 overflow-hidden" ref={heroRef} style={{ perspective: '1000px' }}>
                    <div className="padding-global-v2 pb-0 md:pb-10">
                        <div className="container-large">
                            <div hero-wrap="true" className="schs-hero_wrap">
                                <div className="schs-hero_header">
                                    <h1 aria-label={product.title} className="s-hero_heading heading-style-h2" style={{ maxWidth: '800px', margin: '0 auto' }}>
                                        {titleWords.map((word, i) => (
                                            <div key={i} className="s-hero_header-span" style={{ display: 'inline-block', marginRight: '0.2rem' }}>{word}</div>
                                        ))}
                                    </h1>
                                    <div className="s-hero_para-wrap">
                                        <div aria-label={product.description} className="s-hero_para" style={{ maxWidth: '900px', margin: '0 auto', paddingBottom: '2rem' }}>
                                            {descWords.map((word, i) => (
                                                <div key={i} className="s-hero_para-span" style={{ display: 'inline-block', marginRight: '0.2rem' }}>{word}</div>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                <div js-scrollflip-element="zone" className="schools-hero_lottie-parent">
                                    <div js-scrollflip-element="target" hero-lottie="true" className="schools-hero_lottie-wrap" style={{ aspectRatio: 'auto' }}>
                                        {/* Using Image instead of Lottie */}
                                        <div className="schools_hero_lottie" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', borderRadius: '1.5rem', height: 'auto', width: '100%', backgroundColor: 'transparent' }}>
                                            <picture style={{ width: '100%', height: 'auto', display: 'block' }}>
                                                <source media="(max-width: 768px)" srcSet={product.heroImageMobile} />
                                                <img 
                                                    src={product.heroImage} 
                                                    alt={product.title} 
                                                    style={{ width: '100%', height: 'auto', objectFit: 'contain', borderRadius: '1.5rem' }} 
                                                    onLoad={() => setImgLoaded(true)}
                                                    ref={(img) => {
                                                        if (img && img.complete) {
                                                            setImgLoaded(true);
                                                        }
                                                    }}
                                                />
                                            </picture>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div hero-bg="true" className="schs_hero_bg">
                        <div hero-circle-1="true" className="schs_hero_circle" style={{ borderColor: product.accentColor }}></div>
                        <div hero-circle-2="true" className="schs_hero_circle is-2" style={{ borderColor: product.accentColor }}></div>
                        <div hero-circle-3="true" className="schs_hero_circle-fill" style={{ backgroundColor: product.accentColor }}></div>
                    </div>
                </header>

                {/* 2. ZENDA / INTRO ZONE - Replica of ForSchoolsZenda */}
                <section className="section_schs-zenda">
                    <div className="padding-global-v2 pt-0 md:pt-0 pb-12 md:pb-[5rem]">
                        <div className="schs-zenda_parent">
                            <div className="schs-zenda_wrap pt-0 md:pt-8 pb-8 md:pb-8">
                                <div className="schs-zenda_content" style={{ marginTop: '0rem', paddingBottom: '0rem' }}>
                                    <div className="tag is-text" style={{ borderColor: product.accentColor, color: product.accentColor }}>OVERVIEW</div>
                                    <div className="padding-bottom padding-xsmall"></div>
                                    <h2 className="schs-zenda_heading heading-style-h2">
                                        {product.subtitle}
                                    </h2>
                                    <div className="padding-bottom padding-medium"></div>
                                    <p className="text-size-large text-weight-normal">
                                        Transform your institution effortlessly. All built specifically for modern scalability.
                                    </p>
                                    <div className="padding-bottom padding-medium"></div>
                                    <Link className="button w-button" to="/contact" style={{ backgroundColor: product.accentColor, color: '#fff' }}>
                                        Book a Demo
                                    </Link>
                                </div>
                                <div className="schs-zenda_bg-layer"></div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* 3. STATS (Removed) */}

                {/* 4. FEATURES - Responsive 2-column Grid */}
                <section className="bg-[#F8F9FA] py-12 md:py-20 lg:py-24">
                    <div className="padding-global-v2">
                        <div className="container-large">
                            {/* Section Header */}
                            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                                <div className="tag is-text" style={{ borderColor: product.accentColor, color: product.accentColor, display: 'inline-flex', marginBottom: '1rem' }}>FEATURES</div>
                                <h2 className="heading-style-h2">Purpose-built tools designed for scale</h2>
                            </div>

                            {/* 2-column Feature Grid */}
                            <div style={{
                                display: 'grid',
                                gap: '1.5rem',
                            }} className="grid-cols-1 md:grid-cols-2">
                                {product.features.map((feat, index) => (
                                    <div key={feat.id} style={{
                                        backgroundColor: '#fff',
                                        borderRadius: '16px',
                                        padding: '2rem',
                                        boxShadow: '0 4px 20px rgba(0,0,0,0.06)',
                                        borderLeft: `4px solid ${product.accentColor}`,
                                        display: 'flex',
                                        flexDirection: 'column',
                                        gap: '0.75rem',
                                    }}>
                                        {/* Icon + Number Row */}
                                        <div style={{ display: 'flex', justifyContent: 'center', marginTop: '2.5rem' }} className="mb-4 md:mb-10">
                                            <div style={{
                                                width: '40px',
                                                height: '40px',
                                                borderRadius: '10px',
                                                backgroundColor: product.accentColor + '18',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                color: product.accentColor,
                                                flexShrink: 0,
                                            }}>
                                                {genericIcons[index % genericIcons.length]}
                                            </div>
                                            <span style={{ fontSize: '0.75rem', fontWeight: 700, color: product.accentColor, letterSpacing: '0.08em' }}>
                                                0{index + 1}
                                            </span>
                                        </div>
                                        {/* Title */}
                                        <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#0B1630', margin: 0, lineHeight: 1.3 }}>
                                            {feat.title}
                                        </h3>
                                        {/* Description */}
                                        <p style={{ fontSize: '0.9375rem', color: '#4b5563', lineHeight: 1.65, margin: 0 }}>
                                            {feat.desc}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>


                {/* 5. BENEFITS SECTION - Matches screenshot */}
                {product.benefitsSection && (
                    <section className="bg-white py-12 md:py-20 lg:py-24">
                        <div className="padding-global-v2">
                            <div className="container-large">
                                <div style={{
                                    display: 'grid',
                                    gap: '2.5rem',
                                    alignItems: 'center',
                                }} className="grid-cols-1 md:grid-cols-2">
                                    
                                    {/* Left Content */}
                                    <div>
                                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0B1630] mb-6">
                                            {product.benefitsSection.title}
                                        </h2>
                                        <p style={{ fontSize: '1.05rem', color: '#4b5563', lineHeight: 1.7, marginBottom: '2.5rem' }}>
                                            {product.benefitsSection.description}
                                        </p>
                                        
                                        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                                            {product.benefitsSection.bullets.map((bullet, idx) => (
                                                <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                                                    <div style={{ 
                                                        width: '24px', height: '24px', borderRadius: '50%', 
                                                        backgroundColor: '#dcfce7', color: '#22c55e',
                                                        display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                                                        marginTop: '3px'
                                                    }}>
                                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                                            <polyline points="20 6 9 17 4 12"></polyline>
                                                        </svg>
                                                    </div>
                                                    <span style={{ color: '#333', fontSize: '1rem', lineHeight: 1.4 }}>
                                                        {bullet.title && <strong>{bullet.title} </strong>}
                                                        {bullet.text}
                                                    </span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    {/* Right Image */}
                                    <div style={{ width: '100%', height: 'auto', minHeight: '400px', borderRadius: '1.5rem', overflow: 'hidden', boxShadow: '0 20px 40px -10px rgba(0,0,0,0.1)', display: 'flex', alignItems: 'center' }}>
                                        <picture style={{ width: '100%', height: 'auto', display: 'block' }}>
                                            <source media="(max-width: 768px)" srcSet={product.heroImageMobile} />
                                            <img src={product.heroImage} alt="Benefits" style={{ width: '100%', height: 'auto', objectFit: 'contain', borderRadius: '1.5rem' }} onLoad={() => ScrollTrigger.refresh()} />
                                        </picture>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                )}

                {/* 6. MODULES SECTION (Conditional for College ERP) */}
                {product.modules && (
                    <section className="bg-[#F8F9FB] py-12 md:py-20 lg:py-24">
                        <div className="padding-global-v2">
                            <div className="container-large">
                                <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#1E293B] mb-4">
                                        Complete Module Suite
                                    </h2>
                                    <p style={{ fontSize: '1.05rem', color: '#64748B', margin: 0 }}>
                                        16+ integrated modules covering every aspect of college administration
                                    </p>
                                </div>

                                <div style={{
                                    display: 'grid',
                                    gap: '1.25rem',
                                }} className="grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                                    {product.modules.map((moduleName, idx) => (
                                        <div key={idx} style={{
                                            backgroundColor: '#ffffff',
                                            borderRadius: '12px',
                                            padding: '1.5rem',
                                            boxShadow: '0 2px 4px rgba(0,0,0,0.02), 0 4px 12px rgba(0,0,0,0.02)',
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '1rem',
                                            border: '1px solid #f1f5f9'
                                        }}>
                                            <div style={{
                                                width: '24px', height: '24px', borderRadius: '50%',
                                                backgroundColor: '#e0e7ff', color: '#6366f1',
                                                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
                                            }}>
                                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                                    <polyline points="20 6 9 17 4 12"></polyline>
                                                </svg>
                                            </div>
                                            <span style={{ color: '#475569', fontSize: '0.95rem', fontWeight: 500, lineHeight: 1.4 }}>
                                                {moduleName}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </section>
                )}

                {/* 6.1 WEB DEV SPECIFIC SECTIONS */}
                {/* ... (Web Dev Sections) ... */}
                {product.servicesSection && (
                    <section className="bg-[#f8fafc] py-12 md:py-20 lg:py-24">
                        <div className="padding-global-v2">
                            <div className="container-large">
                                <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                                    <h2 style={{ fontSize: '2.5rem', fontWeight: 700, color: '#0f172a' }}>{product.servicesSection.title}</h2>
                                </div>
                                <div style={{ display: 'grid', gap: '2rem' }} className="grid-cols-1 md:grid-cols-2">
                                    {product.servicesSection.services.map((service, idx) => {
                                        const Icon = service.icon === 'palette' ? Palette : service.icon === 'code' ? Code : service.icon === 'smartphone' ? Smartphone : ShoppingCart;
                                        return (
                                        <div key={idx} style={{ backgroundColor: '#fff', borderRadius: '1rem', padding: '2.5rem', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03)' }}>
                                            <div style={{ width: '50px', height: '50px', borderRadius: '12px', backgroundColor: '#f3e8ff', color: '#8b5cf6', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem' }}>
                                                <Icon size={24} />
                                            </div>
                                            <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#0f172a', margin: '0 0 1rem 0' }}>{service.title}</h3>
                                            <p style={{ color: '#475569', fontSize: '0.95rem', lineHeight: 1.6, margin: '0 0 1.5rem 0' }}>{service.description}</p>
                                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                                {service.features.map((feat, fIdx) => (
                                                    <div key={fIdx} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                                        <div style={{ width: '16px', height: '16px', borderRadius: '50%', backgroundColor: '#dcfce7', color: '#22c55e', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                                            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                                                        </div>
                                                        <span style={{ fontSize: '0.85rem', color: '#64748b' }}>{feat}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>
                    </section>
                )}

                {product.technologiesSection && (
                    <section className="bg-white py-12 md:py-20 lg:py-24">
                        <div className="padding-global-v2">
                            <div className="container-large">
                                <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                                    <h2 style={{ fontSize: '2.5rem', fontWeight: 700, color: '#0f172a' }}>{product.technologiesSection.title}</h2>
                                </div>
                                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '1.5rem' }} className="product-tech-grid">
                                    {product.technologiesSection.technologies.map((tech, idx) => {
                                        let Icon = Atom;
                                        let color = '#61dafb';
                                        if (tech.icon === 'node') { Icon = Server; color = '#339933'; }
                                        if (tech.icon === 'php') { Icon = FileCode; color = '#777bb4'; }
                                        if (tech.icon === 'wordpress') { Icon = Layout; color = '#21759b'; }
                                        if (tech.icon === 'mysql') { Icon = Database; color = '#4479a1'; }
                                        if (tech.icon === 'mongodb') { Icon = Leaf; color = '#47a248'; }

                                        return (
                                        <div key={idx} style={{ backgroundColor: '#fff', borderRadius: '1rem', padding: '1.5rem 2.5rem', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)', border: '1px solid #f1f5f9', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem', minWidth: '150px' }}>
                                            <Icon size={40} color={color} />
                                            <span style={{ fontWeight: 600, color: '#0f172a' }}>{tech.name}</span>
                                        </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>
                    </section>
                )}

                {product.processSection && (
                    <section className="bg-[#f8fafc] py-12 md:py-20 lg:py-24">
                        <div className="padding-global-v2">
                            <div className="container-large">
                                <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                                    <h2 style={{ fontSize: '2.5rem', fontWeight: 700, color: '#0f172a' }}>{product.processSection.title}</h2>
                                </div>
                                <div style={{ display: 'grid', gap: '2rem' }} className="grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
                                    {product.processSection.steps.map((step, idx) => (
                                        <div key={idx} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
                                            <div style={{ width: '64px', height: '64px', borderRadius: '50%', backgroundColor: '#8b5cf6', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', fontWeight: 700, marginBottom: '1.5rem' }}>
                                                {step.id}
                                            </div>
                                            <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#0f172a', margin: '0 0 0.75rem 0' }}>{step.title}</h3>
                                            <p style={{ color: '#64748b', fontSize: '0.9rem', lineHeight: 1.5, margin: 0 }}>{step.description}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </section>
                )}

                {/* 6.2 EMPLOYEE MANAGEMENT SPECIFIC SECTIONS */}
                {/* ... (Employee Management Sections) ... */}
                {product.employeeServices && (
                    <section className="bg-[#f8fafc] py-12 md:py-20 lg:py-24">
                        <div className="padding-global-v2">
                            <div className="container-large">
                                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }} className="product-services-grid">
                                    {product.employeeServices.map((service, idx) => {
                                        let Icon = Users;
                                        if (service.icon === 'dollar-sign') Icon = DollarSign;
                                        if (service.icon === 'clock') Icon = Clock;
                                        if (service.icon === 'bar-chart') Icon = BarChart;
                                        if (service.icon === 'smartphone') Icon = Smartphone;
                                        if (service.icon === 'file-text') Icon = FileText;
                                        return (
                                        <div key={idx} style={{ backgroundColor: '#fff', borderRadius: '1rem', padding: '2.5rem', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)' }}>
                                            <div style={{ width: '50px', height: '50px', borderRadius: '12px', backgroundColor: '#dcfce7', color: '#10b981', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem' }}>
                                                <Icon size={24} />
                                            </div>
                                            <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#0f172a', margin: '0 0 1rem 0' }}>{service.title}</h3>
                                            <p style={{ color: '#475569', fontSize: '0.9rem', lineHeight: 1.6, margin: 0 }}>{service.description}</p>
                                        </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>
                    </section>
                )}

                {product.hrModulesSection && (
                    <section className="bg-[#f8fafc] py-12 md:py-20 lg:py-24">
                        <div className="padding-global-v2">
                            <div className="container-large">
                                <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0f172a] mb-4">{product.hrModulesSection.title}</h2>
                                </div>
                                <div style={{ display: 'grid', gap: '1.25rem' }} className="grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                                    {product.hrModulesSection.modules.map((mod, idx) => (
                                        <div key={idx} style={{ backgroundColor: '#fff', borderRadius: '0.5rem', padding: '1rem 1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem', border: '1px solid #f1f5f9' }}>
                                            <div style={{ width: '20px', height: '20px', borderRadius: '50%', backgroundColor: '#dcfce7', color: '#10b981', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                                            </div>
                                            <span style={{ fontSize: '0.9rem', color: '#475569', fontWeight: 500 }}>{mod}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </section>
                )}

                {product.whyChooseSection && (
                     <section className="bg-[#f8fafc] py-12 md:py-20 lg:py-24">
                        <div className="padding-global-v2">
                            <div className="container-large">
                                <div style={{ display: 'grid', gap: '2.5rem', alignItems: 'center' }} className="grid-cols-1 md:grid-cols-2">
                                    <div>
                                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0f172a] mb-8 md:mb-10">{product.whyChooseSection.title}</h2>
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
                                            {product.whyChooseSection.items.map((item, idx) => {
                                                let Icon = Shield;
                                                if (item.icon === 'calendar') Icon = Calendar;
                                                if (item.icon === 'smartphone') Icon = Smartphone;
                                                return (
                                                    <div key={idx} style={{ display: 'flex', gap: '1rem' }}>
                                                        <div style={{ color: '#10b981', paddingTop: '0.25rem' }}>
                                                            <Icon size={24} />
                                                        </div>
                                                        <div>
                                                            <p style={{ margin: 0, fontSize: '1.05rem', color: '#4b5563', lineHeight: 1.5 }}>
                                                                <strong style={{ color: '#0f172a' }}>{item.title}</strong> {item.description}
                                                            </p>
                                                        </div>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </div>
                                    <div style={{ width: '100%', height: 'auto', minHeight: '400px', borderRadius: '1.5rem', overflow: 'hidden', boxShadow: '0 20px 40px -10px rgba(0,0,0,0.1)', display: 'flex', alignItems: 'center' }}>
                                        <picture style={{ width: '100%', height: 'auto', display: 'block' }}>
                                            <source media="(max-width: 768px)" srcSet={product.heroImageMobile} />
                                            <img src={product.heroImage} alt={product.whyChooseSection.title} style={{ width: '100%', height: 'auto', objectFit: 'contain', borderRadius: '1.5rem' }} onLoad={() => ScrollTrigger.refresh()} />
                                        </picture>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                )}

                {/* 6.3 LIBRARY MANAGEMENT SPECIFIC SECTIONS */}
                {/* ... (Library Management Sections) ... */}
                {product.libraryServices && (
                    <section className="bg-[#f8fafc] py-12 md:py-20 lg:py-24">
                        <div className="padding-global-v2">
                            <div className="container-large">
                                <div style={{ display: 'grid', gap: '2rem' }} className="grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                                    {product.libraryServices.map((service, idx) => {
                                        let Icon = BookOpen;
                                        if (service.icon === 'scan-barcode') Icon = ScanBarcode;
                                        if (service.icon === 'users') Icon = Users;
                                        if (service.icon === 'file-text') Icon = FileText;
                                        if (service.icon === 'search') Icon = Search;
                                        if (service.icon === 'trending-up') Icon = TrendingUp;
                                        return (
                                        <div key={idx} style={{ backgroundColor: '#fff', borderRadius: '1rem', padding: '2.5rem', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)' }}>
                                            <div style={{ width: '50px', height: '50px', borderRadius: '12px', backgroundColor: '#fef3c7', color: '#f59e0b', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem' }}>
                                                <Icon size={24} />
                                            </div>
                                            <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#0f172a', margin: '0 0 1rem 0' }}>{service.title}</h3>
                                            <p style={{ color: '#475569', fontSize: '0.9rem', lineHeight: 1.6, margin: 0 }}>{service.description}</p>
                                        </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>
                    </section>
                )}

                {product.libraryAutomationSection && (
                    <section className="bg-[#f8fafc] py-12 md:py-20 lg:py-24">
                        <div className="padding-global-v2">
                            <div className="container-large">
                                <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0f172a] mb-4">{product.libraryAutomationSection.title}</h2>
                                </div>
                                <div style={{ display: 'grid', gap: '1.5rem' }} className="grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                                    {product.libraryAutomationSection.items.map((item, idx) => (
                                        <div key={idx} style={{ backgroundColor: '#fff', borderRadius: '0.5rem', padding: '1.25rem 1.75rem', display: 'flex', alignItems: 'center', gap: '1rem', border: '1px solid #f1f5f9', boxShadow: '0 1px 3px rgba(0,0,0,0.02)' }}>
                                            <div style={{ width: '24px', height: '24px', borderRadius: '50%', backgroundColor: '#fef3c7', color: '#f59e0b', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                                            </div>
                                            <span style={{ fontSize: '0.95rem', color: '#475569', fontWeight: 500 }}>{item}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </section>
                )}

                {/* 6.4 INVENTORY MANAGEMENT SPECIFIC SECTIONS */}
                {/* ... (Inventory Management Sections) ... */}
                {product.inventoryServices && (
                    <section className="bg-[#f8fafc] py-12 md:py-20 lg:py-24">
                        <div className="padding-global-v2">
                            <div className="container-large">
                                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                                    {product.inventoryServices.map((service, idx) => {
                                        let Icon = Package;
                                        if (service.icon === 'shopping-cart') Icon = ShoppingCart;
                                        if (service.icon === 'bell') Icon = Bell;
                                        if (service.icon === 'trending-down') Icon = TrendingDown;
                                        if (service.icon === 'file-text') Icon = FileText;
                                        if (service.icon === 'bar-chart') Icon = BarChart;
                                        
                                        return (
                                        <div key={idx} style={{ backgroundColor: '#fff', borderRadius: '1rem', padding: '2.5rem', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)' }}>
                                            <div style={{ width: '50px', height: '50px', borderRadius: '12px', backgroundColor: '#f1f5f9', color: '#334155', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem' }}>
                                                <Icon size={24} />
                                            </div>
                                            <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#0f172a', margin: '0 0 1rem 0' }}>{service.title}</h3>
                                            <p style={{ color: '#475569', fontSize: '0.9rem', lineHeight: 1.6, margin: 0 }}>{service.description}</p>
                                        </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>
                    </section>
                )}

                {product.inventoryModulesSection && (
                    <section className="bg-[#f8fafc] py-12 md:py-20 lg:py-24">
                        <div className="padding-global-v2">
                            <div className="container-large">
                                <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0f172a] mb-4">{product.inventoryModulesSection.title}</h2>
                                </div>
                                <div style={{ display: 'grid', gap: '1.25rem' }} className="grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                                    {product.inventoryModulesSection.modules.map((mod, idx) => (
                                        <div key={idx} style={{ backgroundColor: '#fff', borderRadius: '0.5rem', padding: '1.25rem 1.75rem', display: 'flex', alignItems: 'center', gap: '1rem', border: '1px solid #f1f5f9', boxShadow: '0 1px 3px rgba(0,0,0,0.02)' }}>
                                            <div style={{ width: '24px', height: '24px', borderRadius: '50%', backgroundColor: '#f1f5f9', color: '#475569', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                                            </div>
                                            <span style={{ fontSize: '0.95rem', color: '#475569', fontWeight: 500 }}>{mod}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </section>
                )}

                {/* 6.5 TRANSPORT MANAGEMENT SPECIFIC SECTIONS */}
                {/* ... (Transport Management Sections) ... */}
                {product.transportServices && (
                    <section className="bg-[#f8fafc] py-12 md:py-20 lg:py-24">
                        <div className="padding-global-v2">
                            <div className="container-large">
                                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                                    {product.transportServices.map((service, idx) => {
                                        let Icon = MapPin;
                                        if (service.icon === 'git-branch') Icon = GitBranch;
                                        if (service.icon === 'users') Icon = Users;
                                        if (service.icon === 'shield') Icon = Shield;
                                        if (service.icon === 'bell') Icon = Bell;
                                        if (service.icon === 'truck') Icon = Truck;
                                        
                                        return (
                                        <div key={idx} style={{ backgroundColor: '#fff', borderRadius: '1rem', padding: '2.5rem', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)' }}>
                                            <div style={{ width: '50px', height: '50px', borderRadius: '12px', backgroundColor: '#e0f2fe', color: '#0ea5e9', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem' }}>
                                                <Icon size={24} />
                                            </div>
                                            <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#0f172a', margin: '0 0 1rem 0' }}>{service.title}</h3>
                                            <p style={{ color: '#475569', fontSize: '0.9rem', lineHeight: 1.6, margin: 0 }}>{service.description}</p>
                                        </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>
                    </section>
                )}

                {product.transportFeaturesSection && (
                    <section className="bg-[#f8fafc] py-12 md:py-20 lg:py-24">
                        <div className="padding-global-v2">
                            <div className="container-large">
                                <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0f172a] mb-4">{product.transportFeaturesSection.title}</h2>
                                </div>
                                <div style={{ display: 'grid', gap: '1.25rem' }} className="grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                                    {product.transportFeaturesSection.features.map((feature, idx) => (
                                        <div key={idx} style={{ backgroundColor: '#fff', borderRadius: '0.5rem', padding: '1.25rem 1.75rem', display: 'flex', alignItems: 'center', gap: '1rem', border: '1px solid #f1f5f9', boxShadow: '0 1px 3px rgba(0,0,0,0.02)' }}>
                                            <div style={{ width: '24px', height: '24px', borderRadius: '50%', backgroundColor: '#e0f2fe', color: '#0ea5e9', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                                            </div>
                                            <span style={{ fontSize: '0.95rem', color: '#475569', fontWeight: 500 }}>{feature}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </section>
                )}

                {/* 6.6 PAYMENT GATEWAY INTEGRATION SPECIFIC SECTIONS */}
                {product.paymentGateways && (
                    <section className="bg-[#f8fafc] py-12 md:py-20 lg:py-24">
                        <div className="padding-global-v2">
                            <div className="container-large">
                                <div style={{ display: 'grid', gap: '2rem' }} className="grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                                    {product.paymentGateways.map((gw, idx) => {
                                        let Icon = CreditCard;
                                        if (gw.icon === 'lock') Icon = Lock;
                                        if (gw.icon === 'globe') Icon = Globe;
                                        if (gw.icon === 'smartphone') Icon = Smartphone;
                                        let iconColor = '#f59e0b';
                                        let bgColor = '#fef3c7';
                                        
                                        if (gw.title === 'PayU') {
                                            iconColor = '#eab308';
                                            bgColor = '#fef08a';
                                        } else if (gw.title === 'CCAvenue') {
                                            iconColor = '#06b6d4';
                                            bgColor = '#cffafe';
                                        } else if (gw.title === 'Paytm') {
                                            iconColor = '#0284c7';
                                            bgColor = '#e0f2fe';
                                        }

                                        return (
                                        <div key={idx} style={{ backgroundColor: '#fff', borderRadius: '1rem', padding: '2.5rem', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)' }}>
                                            <div style={{ width: '56px', height: '56px', borderRadius: '14px', backgroundColor: bgColor, color: iconColor, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem', border: '2px solid #0f172a' }}>
                                                <Icon size={28} />
                                            </div>
                                            <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#0f172a', margin: '0 0 1rem 0' }}>{gw.title}</h3>
                                            <p style={{ color: '#475569', fontSize: '0.95rem', lineHeight: 1.6, margin: '0 0 1.5rem 0' }}>{gw.description}</p>
                                            
                                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                                {gw.features.map((feature, fIdx) => (
                                                    <div key={fIdx} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                                        <div style={{ color: '#10b981', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                                            <Check size={16} strokeWidth={3} />
                                                        </div>
                                                        <span style={{ fontSize: '0.85rem', color: '#475569', fontWeight: 500 }}>{feature}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>
                    </section>
                )}

                {product.paymentHighlights && (
                    <section className="bg-[#f8fafc] py-12 md:py-20 lg:py-24">
                        <div className="padding-global-v2">
                            <div className="container-large">
                                <div style={{ display: 'grid', gap: '2rem' }} className="grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                                    {product.paymentHighlights.map((highlight, idx) => {
                                        let Icon = ShieldCheck;
                                        if (highlight.icon === 'zap') Icon = Zap;
                                        if (highlight.icon === 'globe') Icon = Globe;

                                        return (
                                        <div key={idx} style={{ backgroundColor: '#fff', borderRadius: '1rem', padding: '2.5rem', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                                            <div style={{ color: highlight.color, marginBottom: '1.5rem' }}>
                                                <Icon size={40} />
                                            </div>
                                            <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#0f172a', margin: '0 0 0.75rem 0' }}>{highlight.title}</h3>
                                            <p style={{ color: '#475569', fontSize: '0.9rem', lineHeight: 1.5, margin: 0 }}>{highlight.description}</p>
                                        </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>
                    </section>
                )}

                {/* 7. FINALE CTA */}
                {/* <section className="section_services" style={{ backgroundColor: '#1C3B87' }}>
                    <div className="padding-global-v2 padding-section-medium">
                        <div className="container-large">
                            <div style={{ padding: '6rem 2rem', textAlign: 'center', color: '#F8F9FA' }}>
                                <h2 className="heading-style-h2" style={{ marginBottom: '1.5rem' }}>Experience the difference today.</h2>
                                <p className="text-size-xlarge" style={{ marginBottom: '3rem', maxWidth: '800px', margin: '0 auto 3rem auto', opacity: 0.9 }}>
                                    Join the thousands of institutions that have completely transformed their workflow using {product.title}.
                                </p>
                                <Link className="button w-button" to="/contact" style={{ backgroundColor: '#C49B47', color: '#FFF' }}>
                                    Let's Talk
                                </Link>
                            </div>
                        </div>
                    </div>
                </section> */}

            </main>
            <Footer />
        </div>
    );
};

export default ProductDetail;
