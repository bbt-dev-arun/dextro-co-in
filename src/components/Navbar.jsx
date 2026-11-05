import { useLayoutEffect, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import logoImg from '../assets/logo.png';

const productsDataNav = [
    { title: 'School Management ERP', desc: 'Complete K-12 administration', icon: '🏫', to: 'school-management-erp' },
    { title: 'College ERP', desc: 'Higher ed lifecycle management', icon: '🎓', to: 'college-university-erp' },
    { title: 'Website Development', desc: 'Custom portals & web presence', icon: '🌐', to: 'website-development' },
    { title: 'Employee Management', desc: 'HR, payroll & attendance workflows', icon: '👥', to: 'employee-management' },
    { title: 'Library Management', desc: 'Digital cataloging & asset tracking', icon: '📚', to: 'library-management' },
    { title: 'Inventory Management', desc: 'Automated stock and asset control', icon: '📦', to: 'inventory-management' },
    { title: 'Transport Management', desc: 'Fleet tracking & optimized routing', icon: '🚌', to: 'transport-management' },
    { title: 'Payment Gateway Integration', desc: 'Secure, multi-channel fee collections', icon: '💳', to: 'payment-gateway-integration' }
];

const svgVariants = [
    `<svg width="310" height="40" viewBox="0 0 310 40" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M5 20.9999C26.7762 16.2245 49.5532 11.5572 71.7979 14.6666C84.9553 16.5057 97.0392 21.8432 109.987 24.3888C116.413 25.6523 123.012 25.5143 129.042 22.6388C135.981 19.3303 142.586 15.1422 150.092 13.3333C156.799 11.7168 161.702 14.6225 167.887 16.8333C181.562 21.7212 194.975 22.6234 209.252 21.3888C224.678 20.0548 239.912 17.991 255.42 18.3055C272.027 18.6422 288.409 18.867 305 17.9999" stroke="currentColor" stroke-width="10" stroke-linecap="round"/></svg>`,
    `<svg width="310" height="40" viewBox="0 0 310 40" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M5 24.2592C26.233 20.2879 47.7083 16.9968 69.135 13.8421C98.0469 9.5853 128.407 4.02322 158.059 5.14674C172.583 5.69708 187.686 8.66104 201.598 11.9696C207.232 13.3093 215.437 14.9471 220.137 18.3619C224.401 21.4596 220.737 25.6575 217.184 27.6168C208.309 32.5097 197.199 34.281 186.698 34.8486C183.159 35.0399 147.197 36.2657 155.105 26.5837C158.11 22.9053 162.993 20.6229 167.764 18.7924C178.386 14.7164 190.115 12.1115 201.624 10.3984C218.367 7.90626 235.528 7.06127 252.521 7.49276C258.455 7.64343 264.389 7.92791 270.295 8.41825C280.321 9.25056 296 10.8932 305 13.0242" stroke="#E55050" stroke-width="10" stroke-linecap="round"/></svg>`,
    `<svg width="310" height="40" viewBox="0 0 310 40" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M5 29.5014C9.61174 24.4515 12.9521 17.9873 20.9532 17.5292C23.7742 17.3676 27.0987 17.7897 29.6575 19.0014C33.2644 20.7093 35.6481 24.0004 39.4178 25.5014C48.3911 29.0744 55.7503 25.7731 63.3048 21.0292C67.9902 18.0869 73.7668 16.1366 79.3721 17.8903C85.1682 19.7036 88.2173 26.2464 94.4121 27.2514C102.584 28.5771 107.023 25.5064 113.276 20.6125C119.927 15.4067 128.83 12.3333 137.249 15.0014C141.418 16.3225 143.116 18.7528 146.581 21.0014C149.621 22.9736 152.78 23.6197 156.284 24.2514C165.142 25.8479 172.315 17.5185 179.144 13.5014C184.459 10.3746 191.785 8.74853 195.868 14.5292C199.252 19.3205 205.597 22.9057 211.621 22.5014C215.553 22.2374 220.183 17.8356 222.979 15.5569C225.4 13.5845 227.457 11.1105 230.742 10.5292C232.718 10.1794 234.784 12.9691 236.164 14.0014C238.543 15.7801 240.717 18.4775 243.356 19.8903C249.488 23.1729 255.706 21.2551 261.079 18.0014C266.571 14.6754 270.439 11.5202 277.146 13.6125C280.725 14.7289 283.221 17.209 286.393 19.0014C292.321 22.3517 298.255 22.5014 305 22.5014" stroke="#E55050" stroke-width="10" stroke-linecap="round"/></svg>`,
    `<svg width="310" height="40" viewBox="0 0 310 40" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M17.0039 32.6826C32.2307 32.8412 47.4552 32.8277 62.676 32.8118C67.3044 32.807 96.546 33.0555 104.728 32.0775C113.615 31.0152 104.516 28.3028 102.022 27.2826C89.9573 22.3465 77.3751 19.0254 65.0451 15.0552C57.8987 12.7542 37.2813 8.49399 44.2314 6.10216C50.9667 3.78422 64.2873 5.81914 70.4249 5.96641C105.866 6.81677 141.306 7.58809 176.75 8.59886C217.874 9.77162 258.906 11.0553 300 14.4892" stroke="#E55050" stroke-width="10" stroke-linecap="round"/></svg>`,
    `<svg width="310" height="40" viewBox="0 0 310 40" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4.99805 20.9998C65.6267 17.4649 126.268 13.845 187.208 12.8887C226.483 12.2723 265.751 13.2796 304.998 13.9998" stroke="currentColor" stroke-width="10" stroke-linecap="round"/></svg>`,
    `<svg width="310" height="40" viewBox="0 0 310 40" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M5 29.8857C52.3147 26.9322 99.4329 21.6611 146.503 17.1765C151.753 16.6763 157.115 15.9505 162.415 15.6551C163.28 15.6069 165.074 15.4123 164.383 16.4275C161.704 20.3627 157.134 23.7551 153.95 27.4983C153.209 28.3702 148.194 33.4751 150.669 34.6605C153.638 36.0819 163.621 32.6063 165.039 32.2029C178.55 28.3608 191.49 23.5968 204.869 19.5404C231.903 11.3436 259.347 5.83254 288.793 5.12258C294.094 4.99476 299.722 4.82265 305 5.45025" stroke="#E55050" stroke-width="10" stroke-linecap="round"/></svg>`
];

const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/about-us', label: 'About' },
    { 
        to: '#', 
        label: 'Products', 
        hasDropdown: true,
        dropdownTitle: 'OVERVIEW',
        dropdownHeader: 'Transform your institution.',
        dropdownDesc: 'Equip your campus with powerful, scalable tools built specifically for modern education.',
        dropdownLink: '/contact',
        dropdownLinkText: 'Book a Demo',
        dropdownData: productsDataNav.map(item => ({ ...item, isAbsolute: false }))
    },
    { 
        to: '/services', 
        label: 'Services'
    },

    // { 
    //     to: '#', 
    //     label: 'Services'
    // },
    { to: '/blogs', label: 'Blogs' },
    { to: '/contact', label: 'Contact' },
];

const Navbar = () => {
    const sectionRef = useRef(null);
    const megaMenuRef = useRef(null);
    const nextIndexRef = useRef(0);
    const [dropdownOpen, setDropdownOpen] = useState(null);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [activeMobileDropdown, setActiveMobileDropdown] = useState(null);

    useEffect(() => {
        if (mobileMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => {
            document.body.style.overflow = '';
        };
    }, [mobileMenuOpen]);

    useEffect(() => {
        if (dropdownOpen && megaMenuRef.current) {
            gsap.fromTo(
                megaMenuRef.current.querySelectorAll('.mega-menu-item'),
                { y: 20, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.4, stagger: 0.05, ease: 'power3.out', overwrite: true }
            );
            gsap.fromTo(
                megaMenuRef.current.querySelector('.mega-menu-cta'),
                { scale: 0.95, opacity: 0 },
                { scale: 1, opacity: 1, duration: 0.5, ease: 'power3.out', delay: 0.1, overwrite: true }
            );
        }
    }, [dropdownOpen]);

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            const nav = document.querySelector('#mainNav');
            const menuBtn = document.querySelector('[nav-menu-btn]');
            const links = gsap.utils.toArray(document.querySelectorAll('[nav-link], [data-app-store-btn]'));

            // Initial load animation for desktop
            if (window.innerWidth > 991) {
                gsap.fromTo(links,
                    { x: 30, opacity: 0 },
                    { x: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power2.out', delay: 1.8 }
                );
            }

            /* ── 1. Scroll hide/show nav ── */
            let lastScrollTop = 0;
            const handleScroll = () => {
                const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
                if (nav) {
                    // Always show at top
                    if (scrollTop <= 5) {
                        gsap.to(nav, { y: '0%', duration: 0.4, ease: 'power2.out', overwrite: true });
                    } else if (scrollTop > lastScrollTop && scrollTop > 100) {
                        // Scrolling down: Hide
                        gsap.to(nav, { y: '-100%', duration: 0.4, ease: 'power2.out', overwrite: true });
                    } else if (scrollTop < lastScrollTop) {
                        // Scrolling up: Show
                        gsap.to(nav, { y: '0%', duration: 0.4, ease: 'power2.out', overwrite: true });
                    }
                }
                lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
            };
            window.addEventListener('scroll', handleScroll, { passive: true });

            // Mobile menu logic handled via React state (mobileMenuOpen)

            /* ── 3. Drawing Underline Effect ── */
            links.forEach(container => {
                const box = container.querySelector('[data-draw-line-box]');
                if (!box) return;

                let enterTween = null;
                let leaveTween = null;

                const onEnter = () => {
                    if (enterTween && enterTween.isActive()) return;
                    if (leaveTween && leaveTween.isActive()) leaveTween.kill();

                    const idx = nextIndexRef.current;
                    box.innerHTML = svgVariants[idx];
                    const svg = box.querySelector('svg');

                    if (svg) {
                        svg.setAttribute('class', 'text-draw__box-svg');
                        svg.setAttribute('preserveAspectRatio', 'none');
                        const path = svg.querySelector('path');
                        if (path) {
                            path.setAttribute('stroke', 'currentColor');
                            const length = path.getTotalLength();
                            gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
                            enterTween = gsap.to(path, {
                                strokeDashoffset: 0,
                                duration: 0.5,
                                ease: 'power2.inOut',
                                onComplete: () => { enterTween = null; }
                            });
                        }
                    }
                    nextIndexRef.current = (idx + 1) % svgVariants.length;
                    gsap.to(container, { color: '#E55050', duration: 0.3 });
                };

                const onLeave = () => {
                    const path = box.querySelector('path');
                    const originalColor = container.getAttribute('data-original-color') || '#4b5563';
                    if (!path) {
                        gsap.to(container, { color: originalColor, duration: 0.3 });
                        return;
                    }

                    const playOut = () => {
                        if (leaveTween && leaveTween.isActive()) return;
                        const length = path.getTotalLength();
                        leaveTween = gsap.to(path, {
                            strokeDashoffset: -length, // Play "out" the other side
                            duration: 0.5,
                            ease: 'power2.inOut',
                            onComplete: () => {
                                leaveTween = null;
                                if (!container.matches(':hover')) {
                                    box.innerHTML = '';
                                }
                            }
                        });
                        const originalColor = container.getAttribute('data-original-color') || '#4b5563';
                        gsap.to(container, { color: originalColor, duration: 0.3 });
                    };

                    if (enterTween && enterTween.isActive()) {
                        enterTween.eventCallback('onComplete', playOut);
                    } else {
                        playOut();
                    }
                };

                container.addEventListener('mouseenter', onEnter);
                container.addEventListener('mouseleave', onLeave);
            });

        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <nav id="mainNav" nav-component="" className="nav_component w-nav" ref={sectionRef} style={{ backgroundColor: '#F8F9FA', zIndex: 99999, minHeight: '5rem', width: '100%', position: 'sticky', top: 0, marginBottom: '2rem' }}>
            <div className="nav_wrap" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1rem' }}>

                {/* Logo */}
                <Link to="/" hero-logo="" aria-label="Go to the Home page" aria-current="page"
                    className="nav_logo-link w-nav-brand w--current" style={{ display: 'flex', alignItems: 'center', gap: '0', textDecoration: 'none', maxWidth: 'none', width: 'auto', float: 'none', padding: 0 }}>
                    <img loading="lazy" src={logoImg} alt="extro Campus Logo" className="img-auto" style={{ height: '3.2rem', width: 'auto', display: 'block', flexShrink: 0 }} />
                    <span style={{ color: '#254ba3', fontSize: '1.75rem', fontWeight: '800', fontFamily: 'Montserrat, sans-serif', letterSpacing: '-0.02em', whiteSpace: 'nowrap', flexShrink: 0, marginTop: '2px' }}>
                        extro Campus<sup style={{ fontSize: '0.45em', fontWeight: '700', marginLeft: '0.1rem', position: 'relative', top: '-0.8em' }}>TM</sup>
                    </span>
                </Link>

                {/* Menu items — desktop only */}
                <div className="nav-desktop-menu" style={{ alignItems: 'center', gap: '1rem' }}>
                    {navLinks.map((navItem) => (
                        <div key={navItem.label} style={{ position: 'relative', display: 'flex', alignItems: 'center', marginTop: '25px' }}
                            onMouseEnter={() => navItem.hasDropdown && setDropdownOpen(navItem.label)}
                            onMouseLeave={() => navItem.hasDropdown && setDropdownOpen(null)}
                        >
                            <Link nav-link="" hero-link="" data-draw-line="" data-original-color={navItem.hasDropdown && dropdownOpen === navItem.label ? '#1C3B87' : '#4b5563'} to={navItem.to} onClick={(e) => navItem.hasDropdown && e.preventDefault()} className="nav_link w-inline-block" style={{
                                color: navItem.hasDropdown && dropdownOpen === navItem.label ? '#1C3B87' : '#4b5563',
                                backgroundColor: navItem.hasDropdown && dropdownOpen === navItem.label ? '#f4f6fa' : 'transparent',
                                fontSize: '1.15rem',
                                fontWeight: 600,
                                padding: '0.4rem 0.8rem',
                                textDecoration: 'none',
                                whiteSpace: 'nowrap',
                                transition: 'all 0.2s ease',
                                display: 'block'
                            }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                                    {navItem.label}
                                    {navItem.hasDropdown && (
                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: dropdownOpen === navItem.label ? '#1C3B87' : '#6b7280', transition: 'transform 0.2s ease', transform: dropdownOpen === navItem.label ? 'rotate(180deg)' : 'rotate(0deg)' }}><path d="M6 9l6 6 6-6" /></svg>
                                    )}
                                </div>
                                <div data-draw-line-box="" className="link-draw__box"></div>
                            </Link>

                            {/* MEGA MENU DROPDOWN */}
                            {navItem.hasDropdown && (
                                <div style={{
                                    position: 'absolute',
                                    top: '100%',
                                    left: '50%',
                                    transform: dropdownOpen === navItem.label ? 'translateX(-50%) translateY(0)' : 'translateX(-50%) translateY(20px)',
                                    paddingTop: '1.5rem',
                                    opacity: dropdownOpen === navItem.label ? 1 : 0,
                                    visibility: dropdownOpen === navItem.label ? 'visible' : 'hidden',
                                    transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                                    zIndex: 1000,
                                    pointerEvents: dropdownOpen === navItem.label ? 'auto' : 'none'
                                }}>
                                    <div ref={dropdownOpen === navItem.label ? megaMenuRef : null} style={{
                                        backgroundColor: '#FFFFFF',
                                        borderRadius: '24px',
                                        boxShadow: '0 40px 80px rgba(0,0,0,0.15), 0 10px 20px rgba(0,0,0,0.05)',
                                        width: '900px',
                                        padding: '2rem',
                                        border: '1px solid #f3f4f6',
                                        display: 'grid',
                                        gridTemplateColumns: '1fr 2fr',
                                        gap: '2.5rem',
                                        position: 'relative',
                                        overflow: 'hidden'
                                    }}>
                                        {/* Colored Accent Bar */}
                                        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '6px', background: 'linear-gradient(90deg, #1C3B87, #4DB8E6, #C49B47)' }}></div>

                                        {/* Left Side: Featured CTA (Zenda ForSchools Style) */}
                                        <div className="mega-menu-cta" style={{ backgroundColor: '#F8F9FA', borderRadius: '16px', padding: '2rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                                            <div style={{ color: '#1C3B87', fontSize: '0.85rem', fontWeight: 700, letterSpacing: '2px', marginBottom: '1rem' }}>{navItem.dropdownTitle}</div>
                                            <h3 style={{ fontSize: '1.8rem', fontWeight: 700, color: '#0B1630', lineHeight: 1.2, marginBottom: '1rem' }}>{navItem.dropdownHeader}</h3>
                                            <p style={{ color: '#6b7280', lineHeight: 1.5, marginBottom: '2rem' }}>{navItem.dropdownDesc}</p>
                                            <Link to={navItem.dropdownLink} style={{ display: 'inline-block', backgroundColor: '#1C3B87', color: '#fff', padding: '0.8rem 1.5rem', borderRadius: '50px', fontWeight: 600, textDecoration: 'none', textAlign: 'center', transition: 'background-color 0.2s' }}
                                                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#0f245c'}
                                                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#1C3B87'}
                                            >
                                                {navItem.dropdownLinkText}
                                            </Link>
                                        </div>

                                        {/* Right Side: Product Grid */}
                                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                                            {navItem.dropdownData?.map((item) => (
                                                <Link key={item.title} className="mega-menu-item" to={item.isAbsolute ? item.to : `/products/${item.to}`} style={{
                                                    display: 'flex',
                                                    alignItems: 'flex-start',
                                                    gap: '1rem',
                                                    padding: '1rem',
                                                    borderRadius: '12px',
                                                    textDecoration: 'none',
                                                    transition: 'all 0.2s ease',
                                                    backgroundColor: 'transparent'
                                                }}
                                                    onMouseEnter={(e) => {
                                                        e.currentTarget.style.backgroundColor = '#f4f6fa';
                                                    }}
                                                    onMouseLeave={(e) => {
                                                        e.currentTarget.style.backgroundColor = 'transparent';
                                                    }}
                                                >
                                                    <div style={{
                                                        minWidth: '40px',
                                                        height: '40px',
                                                        borderRadius: '8px',
                                                        backgroundColor: '#1C3B8715',
                                                        color: '#1C3B87',
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        justifyContent: 'center',
                                                        fontSize: '1.25rem'
                                                    }}>
                                                        {item.icon}
                                                    </div>
                                                    <div>
                                                        <h4 style={{ margin: 0, color: '#0B1630', fontSize: '1rem', fontWeight: 600 }}>{item.title}</h4>
                                                        <p style={{ margin: '0.2rem 0 0 0', color: '#6b7280', fontSize: '0.8rem', lineHeight: 1.4 }}>{item.desc}</p>
                                                    </div>
                                                </Link>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}

                    <div style={{ marginLeft: '1rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        {/* Desktop Language Picker */}
                        <div style={{ position: 'relative', display: 'flex', alignItems: 'center', height: '100%' }}
                            onMouseEnter={() => setDropdownOpen('language')}
                            onMouseLeave={() => setDropdownOpen(null)}
                        >
                            <button style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#4b5563', fontSize: '1.15rem', fontWeight: 600, padding: '0.5rem' }}>
                                <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129"></path></svg>
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ transition: 'transform 0.2s', transform: dropdownOpen === 'language' ? 'rotate(180deg)' : 'rotate(0deg)' }}><path d="M6 9l6 6 6-6" /></svg>
                            </button>

                            {/* Dropdown Menu */}
                            <div style={{
                                position: 'absolute',
                                top: '100%',
                                right: 0,
                                backgroundColor: '#fff',
                                borderRadius: '12px',
                                boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
                                padding: '0.5rem',
                                opacity: dropdownOpen === 'language' ? 1 : 0,
                                visibility: dropdownOpen === 'language' ? 'visible' : 'hidden',
                                transition: 'all 0.2s ease',
                                transform: dropdownOpen === 'language' ? 'translateY(10px)' : 'translateY(20px)',
                                display: 'flex',
                                flexDirection: 'column',
                                minWidth: '180px',
                                maxHeight: '300px',
                                overflowY: 'auto',
                                zIndex: 1000,
                                border: '1px solid #f1f5f9'
                            }}>
                                <button onClick={() => window.triggerGoogleTranslate('en')} style={{ padding: '0.8rem 1rem', textAlign: 'left', background: 'none', border: 'none', cursor: 'pointer', fontSize: '1rem', color: '#4b5563', borderRadius: '8px', fontWeight: 500 }} onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f4f6fa'} onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}>English</button>
                                <button onClick={() => window.triggerGoogleTranslate('hi')} style={{ padding: '0.8rem 1rem', textAlign: 'left', background: 'none', border: 'none', cursor: 'pointer', fontSize: '1rem', color: '#4b5563', borderRadius: '8px', fontWeight: 500 }} onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f4f6fa'} onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}>Hindi</button>
                                <button onClick={() => window.triggerGoogleTranslate('mr')} style={{ padding: '0.8rem 1rem', textAlign: 'left', background: 'none', border: 'none', cursor: 'pointer', fontSize: '1rem', color: '#4b5563', borderRadius: '8px', fontWeight: 500 }} onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f4f6fa'} onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}>Marathi</button>
                                <button onClick={() => window.triggerGoogleTranslate('gu')} style={{ padding: '0.8rem 1rem', textAlign: 'left', background: 'none', border: 'none', cursor: 'pointer', fontSize: '1rem', color: '#4b5563', borderRadius: '8px', fontWeight: 500 }} onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f4f6fa'} onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}>Gujarati</button>
                                <button onClick={() => window.triggerGoogleTranslate('bn')} style={{ padding: '0.8rem 1rem', textAlign: 'left', background: 'none', border: 'none', cursor: 'pointer', fontSize: '1rem', color: '#4b5563', borderRadius: '8px', fontWeight: 500 }} onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f4f6fa'} onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}>Bengali</button>
                                <button onClick={() => window.triggerGoogleTranslate('ta')} style={{ padding: '0.8rem 1rem', textAlign: 'left', background: 'none', border: 'none', cursor: 'pointer', fontSize: '1rem', color: '#4b5563', borderRadius: '8px', fontWeight: 500 }} onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f4f6fa'} onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}>Tamil</button>
                                <button onClick={() => window.triggerGoogleTranslate('te')} style={{ padding: '0.8rem 1rem', textAlign: 'left', background: 'none', border: 'none', cursor: 'pointer', fontSize: '1rem', color: '#4b5563', borderRadius: '8px', fontWeight: 500 }} onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f4f6fa'} onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}>Telugu</button>
                                <button onClick={() => window.triggerGoogleTranslate('ml')} style={{ padding: '0.8rem 1rem', textAlign: 'left', background: 'none', border: 'none', cursor: 'pointer', fontSize: '1rem', color: '#4b5563', borderRadius: '8px', fontWeight: 500 }} onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f4f6fa'} onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}>Malayalam</button>
                                <button onClick={() => window.triggerGoogleTranslate('pa')} style={{ padding: '0.8rem 1rem', textAlign: 'left', background: 'none', border: 'none', cursor: 'pointer', fontSize: '1rem', color: '#4b5563', borderRadius: '8px', fontWeight: 500 }} onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f4f6fa'} onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}>Punjabi</button>
                                <button onClick={() => window.triggerGoogleTranslate('kn')} style={{ padding: '0.8rem 1rem', textAlign: 'left', background: 'none', border: 'none', cursor: 'pointer', fontSize: '1rem', color: '#4b5563', borderRadius: '8px', fontWeight: 500 }} onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f4f6fa'} onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}>Kannada</button>
                                <button onClick={() => window.triggerGoogleTranslate('or')} style={{ padding: '0.8rem 1rem', textAlign: 'left', background: 'none', border: 'none', cursor: 'pointer', fontSize: '1rem', color: '#4b5563', borderRadius: '8px', fontWeight: 500 }} onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f4f6fa'} onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}>Odia</button>
                                <button onClick={() => window.triggerGoogleTranslate('as')} style={{ padding: '0.8rem 1rem', textAlign: 'left', background: 'none', border: 'none', cursor: 'pointer', fontSize: '1rem', color: '#4b5563', borderRadius: '8px', fontWeight: 500 }} onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f4f6fa'} onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}>Assamese</button>
                                <button onClick={() => window.triggerGoogleTranslate('ne')} style={{ padding: '0.8rem 1rem', textAlign: 'left', background: 'none', border: 'none', cursor: 'pointer', fontSize: '1rem', color: '#4b5563', borderRadius: '8px', fontWeight: 500 }} onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f4f6fa'} onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}>Nepali</button>
                                <button onClick={() => window.triggerGoogleTranslate('ur')} style={{ padding: '0.8rem 1rem', textAlign: 'left', background: 'none', border: 'none', cursor: 'pointer', fontSize: '1rem', color: '#4b5563', borderRadius: '8px', fontWeight: 500 }} onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f4f6fa'} onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}>Urdu</button>
                                <button onClick={() => window.triggerGoogleTranslate('es')} style={{ padding: '0.8rem 1rem', textAlign: 'left', background: 'none', border: 'none', cursor: 'pointer', fontSize: '1rem', color: '#4b5563', borderRadius: '8px', fontWeight: 500 }} onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f4f6fa'} onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}>Spanish</button>
                                <button onClick={() => window.triggerGoogleTranslate('fr')} style={{ padding: '0.8rem 1rem', textAlign: 'left', background: 'none', border: 'none', cursor: 'pointer', fontSize: '1rem', color: '#4b5563', borderRadius: '8px', fontWeight: 500 }} onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f4f6fa'} onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}>French</button>
                                <button onClick={() => window.triggerGoogleTranslate('de')} style={{ padding: '0.8rem 1rem', textAlign: 'left', background: 'none', border: 'none', cursor: 'pointer', fontSize: '1rem', color: '#4b5563', borderRadius: '8px', fontWeight: 500 }} onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f4f6fa'} onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}>German</button>
                            </div>
                        </div>

                        <a data-app-store-btn="" href="https://staff-app-store.firebaseapp.com/" target="_blank" rel="noopener noreferrer" className="button-v2 is-primary w-inline-block" style={{ textDecoration: 'none' }}>
                            <span className="button-v2_bg">
                                <span style={{ '--index': 0 }} className="button-v2_bg-inner is-first"></span>
                                <span style={{ '--index': 1 }} className="button-v2_bg-inner is-second"></span>
                            </span>
                            <span className="button-v2_inner" data-text="App Store">
                                <span className="button-v2_text">App Store</span>
                            </span>
                        </a>
                    </div>
                </div>

                {/* Hamburger button — mobile only */}
                <button
                    className="nav-mobile-btn"
                    onClick={() => setMobileMenuOpen(o => !o)}
                    aria-label="Toggle menu"
                    style={{ flexDirection: 'column', gap: '5px', background: 'none', border: 'none', cursor: 'pointer', padding: '8px', zIndex: 100001 }}
                >
                    <span style={{ display: 'block', width: '24px', height: '2px', backgroundColor: '#0B1630', borderRadius: '2px', transition: 'transform 0.3s ease, opacity 0.3s ease', transform: mobileMenuOpen ? 'translateY(7px) rotate(45deg)' : 'none' }}></span>
                    <span style={{ display: 'block', width: '24px', height: '2px', backgroundColor: '#0B1630', borderRadius: '2px', transition: 'opacity 0.3s ease', opacity: mobileMenuOpen ? 0 : 1 }}></span>
                    <span style={{ display: 'block', width: '24px', height: '2px', backgroundColor: '#0B1630', borderRadius: '2px', transition: 'transform 0.3s ease, opacity 0.3s ease', transform: mobileMenuOpen ? 'translateY(-7px) rotate(-45deg)' : 'none' }}></span>
                </button>

                {/* Mobile full-screen drawer */}
                <div style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    width: '100%',
                    height: '100dvh',
                    zIndex: 100000,
                    display: mobileMenuOpen ? 'flex' : 'none',
                    flexDirection: 'column',
                    padding: '6rem 2rem 2rem',
                    overflowY: 'auto',
                    overflowX: 'hidden',
                    backgroundColor: '#FFFFFF',
                }} className="mobile-nav-drawer">

                    <div style={{
                        display: 'flex', flexDirection: 'column',
                        position: 'relative',
                        zIndex: 1,
                        minHeight: '100%',
                    }}>
                        {navLinks.map((navItem) => (
                            <div key={navItem.label}>
                                {navItem.hasDropdown ? (
                                    <>
                                        <button onClick={() => setActiveMobileDropdown(activeMobileDropdown === navItem.label ? null : navItem.label)} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', background: 'none', border: 'none', cursor: 'pointer', padding: '1rem 0', borderBottom: '1px solid #C49B47', fontSize: '1.35rem', fontWeight: 700, color: '#0B1630' }}>
                                            {navItem.label}
                                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ transition: 'transform 0.3s', transform: activeMobileDropdown === navItem.label ? 'rotate(180deg)' : 'rotate(0deg)' }}><path d="M6 9l6 6 6-6" /></svg>
                                        </button>
                                        {activeMobileDropdown === navItem.label && (
                                            <div style={{ paddingLeft: '1rem', paddingBottom: '0.5rem' }}>
                                                {navItem.dropdownData?.map(item => (
                                                    <Link key={item.title} to={item.isAbsolute ? item.to : `/products/${item.to}`} onClick={() => { setMobileMenuOpen(false); setActiveMobileDropdown(null); }} style={{ display: 'block', padding: '0.7rem 0', color: '#4b5563', textDecoration: 'none', fontSize: '1.1rem', borderBottom: '1px solid #f1f5f9' }}>{item.title}</Link>
                                                ))}
                                            </div>
                                        )}
                                    </>
                                ) : (
                                    <Link to={navItem.to} onClick={() => setMobileMenuOpen(false)} style={{ display: 'block', padding: '1rem 0', borderBottom: '1px solid #C49B47', fontSize: '1.35rem', fontWeight: 700, color: '#0B1630', textDecoration: 'none' }}>{navItem.label}</Link>
                                )}
                            </div>
                        ))}
                        <a href="https://staff-app-store.firebaseapp.com/" target="_blank" rel="noopener noreferrer" onClick={() => setMobileMenuOpen(false)} className="button-v2 is-primary w-inline-block" style={{ marginTop: '2rem', textDecoration: 'none' }}>
                            <span className="button-v2_bg">
                                <span style={{ '--index': 0 }} className="button-v2_bg-inner is-first"></span>
                                <span style={{ '--index': 1 }} className="button-v2_bg-inner is-second"></span>
                            </span>
                            <span className="button-v2_inner" data-text="App Store">
                                <span className="button-v2_text">App Store</span>
                            </span>
                        </a>

                        {/* Mobile Language Picker */}
                        <div style={{ marginTop: '2rem', paddingTop: '2rem', borderTop: '1px solid #e2e8f0' }}>
                            <div style={{ fontSize: '1.2rem', fontWeight: 700, color: '#0B1630', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129"></path></svg>
                                Language
                            </div>
                            <div style={{ display: 'flex', gap: '0.8rem', flexWrap: 'wrap' }}>
                                <button onClick={() => { window.triggerGoogleTranslate('en'); setMobileMenuOpen(false); }} style={{ padding: '0.6rem 1rem', border: '1px solid #cbd5e1', borderRadius: '8px', background: '#fff', fontSize: '0.9rem', cursor: 'pointer', fontWeight: 600, color: '#4b5563' }}>English</button>
                                <button onClick={() => { window.triggerGoogleTranslate('hi'); setMobileMenuOpen(false); }} style={{ padding: '0.6rem 1rem', border: '1px solid #cbd5e1', borderRadius: '8px', background: '#fff', fontSize: '0.9rem', cursor: 'pointer', fontWeight: 600, color: '#4b5563' }}>Hindi</button>
                                <button onClick={() => { window.triggerGoogleTranslate('mr'); setMobileMenuOpen(false); }} style={{ padding: '0.6rem 1rem', border: '1px solid #cbd5e1', borderRadius: '8px', background: '#fff', fontSize: '0.9rem', cursor: 'pointer', fontWeight: 600, color: '#4b5563' }}>Marathi</button>
                                <button onClick={() => { window.triggerGoogleTranslate('gu'); setMobileMenuOpen(false); }} style={{ padding: '0.6rem 1rem', border: '1px solid #cbd5e1', borderRadius: '8px', background: '#fff', fontSize: '0.9rem', cursor: 'pointer', fontWeight: 600, color: '#4b5563' }}>Gujarati</button>
                                <button onClick={() => { window.triggerGoogleTranslate('bn'); setMobileMenuOpen(false); }} style={{ padding: '0.6rem 1rem', border: '1px solid #cbd5e1', borderRadius: '8px', background: '#fff', fontSize: '0.9rem', cursor: 'pointer', fontWeight: 600, color: '#4b5563' }}>Bengali</button>
                                <button onClick={() => { window.triggerGoogleTranslate('ta'); setMobileMenuOpen(false); }} style={{ padding: '0.6rem 1rem', border: '1px solid #cbd5e1', borderRadius: '8px', background: '#fff', fontSize: '0.9rem', cursor: 'pointer', fontWeight: 600, color: '#4b5563' }}>Tamil</button>
                                <button onClick={() => { window.triggerGoogleTranslate('te'); setMobileMenuOpen(false); }} style={{ padding: '0.6rem 1rem', border: '1px solid #cbd5e1', borderRadius: '8px', background: '#fff', fontSize: '0.9rem', cursor: 'pointer', fontWeight: 600, color: '#4b5563' }}>Telugu</button>
                                <button onClick={() => { window.triggerGoogleTranslate('ml'); setMobileMenuOpen(false); }} style={{ padding: '0.6rem 1rem', border: '1px solid #cbd5e1', borderRadius: '8px', background: '#fff', fontSize: '0.9rem', cursor: 'pointer', fontWeight: 600, color: '#4b5563' }}>Malayalam</button>
                                <button onClick={() => { window.triggerGoogleTranslate('pa'); setMobileMenuOpen(false); }} style={{ padding: '0.6rem 1rem', border: '1px solid #cbd5e1', borderRadius: '8px', background: '#fff', fontSize: '0.9rem', cursor: 'pointer', fontWeight: 600, color: '#4b5563' }}>Punjabi</button>
                                <button onClick={() => { window.triggerGoogleTranslate('kn'); setMobileMenuOpen(false); }} style={{ padding: '0.6rem 1rem', border: '1px solid #cbd5e1', borderRadius: '8px', background: '#fff', fontSize: '0.9rem', cursor: 'pointer', fontWeight: 600, color: '#4b5563' }}>Kannada</button>
                                <button onClick={() => { window.triggerGoogleTranslate('or'); setMobileMenuOpen(false); }} style={{ padding: '0.6rem 1rem', border: '1px solid #cbd5e1', borderRadius: '8px', background: '#fff', fontSize: '0.9rem', cursor: 'pointer', fontWeight: 600, color: '#4b5563' }}>Odia</button>
                                <button onClick={() => { window.triggerGoogleTranslate('as'); setMobileMenuOpen(false); }} style={{ padding: '0.6rem 1rem', border: '1px solid #cbd5e1', borderRadius: '8px', background: '#fff', fontSize: '0.9rem', cursor: 'pointer', fontWeight: 600, color: '#4b5563' }}>Assamese</button>
                                <button onClick={() => { window.triggerGoogleTranslate('ne'); setMobileMenuOpen(false); }} style={{ padding: '0.6rem 1rem', border: '1px solid #cbd5e1', borderRadius: '8px', background: '#fff', fontSize: '0.9rem', cursor: 'pointer', fontWeight: 600, color: '#4b5563' }}>Nepali</button>
                                <button onClick={() => { window.triggerGoogleTranslate('ur'); setMobileMenuOpen(false); }} style={{ padding: '0.6rem 1rem', border: '1px solid #cbd5e1', borderRadius: '8px', background: '#fff', fontSize: '0.9rem', cursor: 'pointer', fontWeight: 600, color: '#4b5563' }}>Urdu</button>
                                <button onClick={() => { window.triggerGoogleTranslate('es'); setMobileMenuOpen(false); }} style={{ padding: '0.6rem 1rem', border: '1px solid #cbd5e1', borderRadius: '8px', background: '#fff', fontSize: '0.9rem', cursor: 'pointer', fontWeight: 600, color: '#4b5563' }}>Spanish</button>
                                <button onClick={() => { window.triggerGoogleTranslate('fr'); setMobileMenuOpen(false); }} style={{ padding: '0.6rem 1rem', border: '1px solid #cbd5e1', borderRadius: '8px', background: '#fff', fontSize: '0.9rem', cursor: 'pointer', fontWeight: 600, color: '#4b5563' }}>French</button>
                                <button onClick={() => { window.triggerGoogleTranslate('de'); setMobileMenuOpen(false); }} style={{ padding: '0.6rem 1rem', border: '1px solid #cbd5e1', borderRadius: '8px', background: '#fff', fontSize: '0.9rem', cursor: 'pointer', fontWeight: 600, color: '#4b5563' }}>German</button>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </nav>
    );
};

export default Navbar;
