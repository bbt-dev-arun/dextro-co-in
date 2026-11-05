import SEO from '../components/SEO';
import React, { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import contactHeroImg from '../assets/contact_hero.png';

const Contact = () => {
    const mainRef = useRef(null);
    const formRef = useRef(null);
    const textRef = useRef(null);
    const imageRef = useRef(null);
    const [formData, setFormData] = useState({ name: '', email: '', contact: '', msg: '' });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(textRef.current.children, {
                y: 40,
                opacity: 0,
                duration: 1,
                stagger: 0.15,
                ease: 'power3.out',
                delay: 0.2
            });

            gsap.fromTo(imageRef.current,
                { scale: 1.1, opacity: 0, rotation: -2 },
                { scale: 1, opacity: 1, rotation: 0, duration: 1.5, ease: 'power3.out', delay: 0.4 }
            );

            gsap.fromTo(formRef.current,
                { x: 50, opacity: 0 },
                { x: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 0.6 }
            );
        }, mainRef);

        return () => ctx.revert();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        const confirmationPayload = {
            to: formData.email,
            subject: "Form Submission Confirmation",
            text: `Dear ${formData.name},\n\nYour form has been submitted successfully.\n\nWe will review your details and get back to you soon.\n\nThank you!\n\nBest regards,\nDextro.co.in`
        };

        const companyPayload = {
            to: "developer@bitbluetech.com",
            subject: `New Contact Submission: ${formData.name}`,
            text: `A new contact form has been submitted from the dextro.co.in website.\n\nName: ${formData.name}\nEmail: ${formData.email}\nContact Number: ${formData.contact}\nMessage: ${formData.msg}`
        };

        const phpPayload = JSON.stringify(formData);

        console.log("Starting form submission...");

        try {
            // Send everything in parallel
            const results = await Promise.allSettled([
                fetch("https://dextro-online.com/dextro.co.in/API/contact.php", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: phpPayload
                }),
                fetch("https://us-central1-deployment-452005.cloudfunctions.net/sendEmail", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(confirmationPayload)
                }),
                fetch("https://us-central1-deployment-452005.cloudfunctions.net/sendEmail", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(companyPayload)
                })
            ]);

            results.forEach((result, index) => {
                const names = ["PHP API", "User Email", "Company Email"];
                if (result.status === "fulfilled") {
                    console.log(`${names[index]} call successful. status: ${result.value.status}`);
                } else {
                    console.error(`${names[index]} call failed:`, result.reason);
                }
            });

            alert('Form submitted successfully! Thank you.');
            setFormData({ name: '', email: '', contact: '', msg: '' });
        } catch (error) {
            console.error("Submission Error:", error);
            alert('Something went wrong. Please check your connection.');
        }
    };

    return (
        <div className="page-wrapper" style={{ backgroundColor: '#F8F9FA', minHeight: '100vh' }}>
            <SEO title="Contact Us" description="Get in touch with Dextro Campus for inquiries about our school enterprise solutions." />
            <Navbar />
            <main ref={mainRef} className="main-wrapper" style={{ overflow: 'hidden' }}>
                <section className="section_contact contact-section">
                    <div className="padding-global-v2">
                        <div className="container-large">
                            <div className="contact-grid">

                                {/* Left Text */}
                                <div ref={textRef} className="contact-left">
                                    <div className="tag is-text" style={{ marginBottom: '1.5rem', display: 'inline-block' }}>
                                        Get In Touch
                                    </div>
                                    <h1 className="heading-style-h1" style={{ marginBottom: '1.5rem' }}>
                                        Contact <span style={{ color: '#1C3B87' }}>Information</span>
                                    </h1>
                                    <p className="text-size-xlarge" style={{ color: '#4b5563', marginBottom: '2rem' }}>
                                        Fill out the form and our team will get back to you within 24 hours.
                                    </p>

                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '3rem' }}>
                                        {/* Phone Block */}
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', padding: '1.5rem', backgroundColor: '#FFFFFF', borderRadius: '16px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)' }}>
                                            <div style={{ minWidth: '48px', height: '48px', backgroundColor: '#3b82f6', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                                                </svg>
                                            </div>
                                            <div>
                                                <h4 style={{ margin: 0, fontSize: '1.2rem', color: '#0B1630', fontWeight: 'bold' }}>Phone</h4>
                                                <div style={{ color: '#4b5563', marginTop: '0.25rem' }}>+91 8069578269</div>
                                                <div style={{ color: '#4b5563' }}>+91 8828020600 (WhatsApp)</div>
                                            </div>
                                        </div>

                                        {/* Email Block */}
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', padding: '1.5rem', backgroundColor: '#FFFFFF', borderRadius: '16px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)' }}>
                                            <div style={{ minWidth: '48px', height: '48px', backgroundColor: '#a855f7', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                                                    <polyline points="22,6 12,13 2,6"></polyline>
                                                </svg>
                                            </div>
                                            <div>
                                                <h4 style={{ margin: 0, fontSize: '1.2rem', color: '#0B1630', fontWeight: 'bold' }}>Email</h4>
                                                <div style={{ color: '#4b5563', marginTop: '0.25rem' }}>contact@bitbluetech.com</div>
                                            </div>
                                        </div>

                                        {/* Address Block */}
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', padding: '1.5rem', backgroundColor: '#FFFFFF', borderRadius: '16px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)' }}>
                                            <div style={{ minWidth: '48px', height: '48px', backgroundColor: '#22c55e', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                                                    <circle cx="12" cy="10" r="3"></circle>
                                                </svg>
                                            </div>
                                            <div>
                                                <h4 style={{ margin: 0, fontSize: '1.2rem', color: '#0B1630', fontWeight: 'bold' }}>Address</h4>
                                                <div style={{ color: '#4b5563', marginTop: '0.25rem' }}>
                                                    Third floor -305, Bhoida Pada, Rajprabha Landmark<br/>
                                                    Industrial Estate Building No 1B, Sativali Rd<br/>
                                                    Vasai East, Mumbai, Maharashtra 401208
                                                </div>
                                            </div>
                                        </div>

                                        {/* Business Hours Block */}
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', padding: '1.5rem', backgroundColor: '#FFFFFF', borderRadius: '16px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)' }}>
                                            <div style={{ minWidth: '48px', height: '48px', backgroundColor: '#ea580c', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                    <circle cx="12" cy="12" r="10"></circle>
                                                    <polyline points="12 6 12 12 16 14"></polyline>
                                                </svg>
                                            </div>
                                            <div>
                                                <h4 style={{ margin: 0, fontSize: '1.2rem', color: '#0B1630', fontWeight: 'bold' }}>Business Hours</h4>
                                                <div style={{ color: '#4b5563', marginTop: '0.25rem' }}>Mon - Sat: 9:00 AM - 5:00 PM</div>
                                                <div style={{ color: '#4b5563' }}>Sunday: Closed</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Right Form */}
                                <div ref={formRef} className="contact-form-wrap">
                                    <h3 className="heading-style-h3" style={{ marginBottom: '2rem' }}>Send Us a Message</h3>
                                    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                                        <div>
                                            <label style={{ display: 'block', fontSize: '0.9rem', color: '#0B1630', marginBottom: '0.5rem', fontWeight: 600 }}>Full Name</label>
                                            <input type="text" name="name" value={formData.name} onChange={handleChange} required style={{ width: '100%', padding: '1rem', borderRadius: '12px', border: '1px solid #C49B47', backgroundColor: '#F8F9FA', color: '#0B1630', outline: 'none', transition: 'border-color 0.2s' }} onFocus={e => e.target.style.borderColor = '#1C3B87'} onBlur={e => e.target.style.borderColor = '#C49B47'} />
                                        </div>
                                        <div>
                                            <label style={{ display: 'block', fontSize: '0.9rem', color: '#0B1630', marginBottom: '0.5rem', fontWeight: 600 }}>Email Address</label>
                                            <input type="email" name="email" value={formData.email} onChange={handleChange} required style={{ width: '100%', padding: '1rem', borderRadius: '12px', border: '1px solid #C49B47', backgroundColor: '#F8F9FA', color: '#0B1630', outline: 'none', transition: 'border-color 0.2s' }} onFocus={e => e.target.style.borderColor = '#1C3B87'} onBlur={e => e.target.style.borderColor = '#C49B47'} />
                                        </div>
                                        <div>
                                            <label style={{ display: 'block', fontSize: '0.9rem', color: '#0B1630', marginBottom: '0.5rem', fontWeight: 600 }}>Contact Number</label>
                                            <input type="text" name="contact" value={formData.contact} onChange={handleChange} required style={{ width: '100%', padding: '1rem', borderRadius: '12px', border: '1px solid #C49B47', backgroundColor: '#F8F9FA', color: '#0B1630', outline: 'none', transition: 'border-color 0.2s' }} onFocus={e => e.target.style.borderColor = '#1C3B87'} onBlur={e => e.target.style.borderColor = '#C49B47'} />
                                        </div>
                                        <div>
                                            <label style={{ display: 'block', fontSize: '0.9rem', color: '#0B1630', marginBottom: '0.5rem', fontWeight: 600 }}>Message</label>
                                            <textarea name="msg" value={formData.msg} onChange={handleChange} required rows="4" style={{ width: '100%', padding: '1rem', borderRadius: '12px', border: '1px solid #C49B47', backgroundColor: '#F8F9FA', color: '#0B1630', outline: 'none', resize: 'vertical', transition: 'border-color 0.2s' }} onFocus={e => e.target.style.borderColor = '#1C3B87'} onBlur={e => e.target.style.borderColor = '#C49B47'}></textarea>
                                        </div>
                                        <button type="submit" className="button w-button" style={{ marginTop: '1rem', width: '100%', padding: '1.2rem', backgroundColor: '#1C3B87', color: '#F8F9FA', border: 'none', cursor: 'pointer', textAlign: 'center' }}>
                                            Send Message
                                        </button>
                                    </form>
                                </div>
                            </div>

                            {/* <div style={{ marginTop: '4rem', width: '100%', borderRadius: '24px', overflow: 'hidden', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.1)' }}>
                                <img ref={imageRef} src={contactHeroImg} alt="Contact Us" style={{ width: '100%', height: '400px', objectFit: 'cover', display: 'block' }} />
                            </div> */}

                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
};

export default Contact;
