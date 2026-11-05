import React, { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';

const FAQItem = ({ question, answer, isOpen, onToggle }) => {
    const answerRef = useRef(null);

    useEffect(() => {
        const content = answerRef.current;
        if (!content) return;

        if (isOpen) {
            gsap.to(content, {
                height: content.scrollHeight,
                opacity: 1,
                duration: 0.4,
                ease: "power2.out",
                onComplete: () => {
                    gsap.set(content, { height: "auto" });
                }
            });
        } else {
            const currentHeight = content.offsetHeight;
            if (currentHeight > 0) {
                gsap.set(content, { height: currentHeight });
            }
            gsap.to(content, {
                height: 0,
                opacity: 0,
                duration: 0.4,
                ease: "power2.out"
            });
        }
    }, [isOpen]);

    return (
        <div faq-item="" className={`faq_item ${isOpen ? 'is-active' : ''}`}>
            <div
                faq-question=""
                className="faq_question-wrap"
                onClick={onToggle}
                style={{ cursor: 'pointer' }}
            >
                <div className="faq_question-max-wrap">
                    <h3 className="faq_question">{question}</h3>
                </div>
                <div className="faq_icon">
                    <svg xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 22 13" fill="none" className="svg">
                        <path d="M1.57812 2.01074L10.9375 11.3701L20.2969 2.01074" stroke="black" strokeWidth="2.51285" strokeLinecap="round" strokeLinejoin="round"></path>
                    </svg>
                </div>
            </div>
            <div
                faq-ans=""
                className="faq_answer"
                ref={answerRef}
                style={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0, overflow: 'hidden' }}
            >
                <div className="faq_content">
                    <div className="faq_answer-rich-text w-richtext">
                        {answer}
                    </div>
                </div>
            </div>
        </div>
    );
};

const ParentsFAQ = () => {
    // Only the first item is open by default to keep the interface clean
    const [openItems, setOpenItems] = useState([0]);

    const faqs = [
        {
            question: "Does Dextro Campus store my card information?",
            answer: (
                <>
                    <p>No, Dextro Campus does not store any card information.</p>
                    <p>It works with 3D Secure and PCI DSS compliant partners to process payments.</p>
                </>
            )
        },
        {
            question: "I am a parent, how can I use Dextro Campus?",
            answer: (
                <>
                    <p>You can start using Dextro Campus by downloading it from the Apple App Store and Google Play Store or by clicking on <a href="http://app.dextrocampus.in/getstarted">app.dextrocampus.in/getstarted.</a> In case you need help, reach out to us on the app or write to us at <a href="mailto:help@dextrocampus.in">help@dextrocampus.in</a>.</p>
                    <p>Please note that Dextro Campus is a members-only app and only accessible for parents from select schools.</p>
                </>
            )
        },
        {
            question: "Is there a monthly subscription fee for using this app?",
            answer: <p>No, there are no subscription fees to use Dextro Campus.</p>
        },
        {
            question: "My School isn't registered with Dextro Campus. What should I do?",
            answer: <p>Drop us a line at <a href="mailto:help@dextrocampus.in">help@dextrocampus.in</a> and we'll reach out to your school!</p>
        }
    ];

    const handleToggle = (index) => {
        setOpenItems(prev =>
            prev.includes(index)
                ? prev.filter(i => i !== index)
                : [...prev, index]
        );
    };

    return (
        <section className="section_faq">
            <div className="padding-global-v2 padding-section-medium">
                <div className="container-medium">
                    <div className="faq_wrap">
                        <div className="faq_header">
                            <div className="tag is-text">FAQ<span className="text-style-lowcase">s</span></div>
                            <div className="padding-bottom padding-xsmall"></div>
                            <h2 className="faq_heading heading-style-h2">Got questions? We've got answers!</h2>
                        </div>
                        <div className="padding-bottom padding-xlarge"></div>
                        <style>{`
                            .faq_item.is-active .faq_icon {
                                transform: rotateX(180deg)
                            }
                            .faq_item.is-active .faq_answer-rich-text {
                                opacity: 1;
                                transform: translate(0px, 0%);
                            }
                            .faq_answer-rich-text {
                                color: #1C3B87; /* Dextro Signature Blue for answers instead of gray */
                                font-size: 1.05rem;
                                line-height: 1.6;
                                padding-top: 0.5rem;
                                padding-bottom: 1rem;
                                padding-left: 1.25rem;
                                border-left: 2px solid #C49B47; /* Premium Gold Accent */
                                margin-top: 0.5rem;
                            }
                            .faq_answer-rich-text p {
                                margin-bottom: 0.75rem;
                            }
                            .faq_answer-rich-text p:last-child {
                                margin-bottom: 0;
                            }
                            .faq_question {
                                font-weight: 600; /* Bolder font for questions */
                                color: #111827; /* Darker black for questions */
                            }
                        `}</style>
                        <div faq-list="" className="faq_list">
                            {faqs.map((faq, index) => (
                                <FAQItem
                                    key={index}
                                    question={faq.question}
                                    answer={faq.answer}
                                    isOpen={openItems.includes(index)}
                                    onToggle={() => handleToggle(index)}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ParentsFAQ;
