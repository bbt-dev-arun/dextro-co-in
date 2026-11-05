import SEO from '../components/SEO';
import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ParentsHero from '../components/ParentsHero';
import ParentsEase from '../components/ParentsEase';
import WhyParentsLove from '../components/WhyParentsLove';
import ParentsServices from '../components/ParentsServices';
import ParentsTestimonials from '../components/ParentsTestimonials';
import ParentsFAQ from '../components/ParentsFAQ';

const Services = () => {
    return (
        <div className="page-wrapper" style={{ opacity: 1 }}>
            <SEO title="For Parents" description="Discover how Dextro Campus simplifies school administration for parents." />
            <Navbar />
            <main className="main-wrapper">
                {/* overflow-hidden wraps sections that don't need position:sticky */}
                <div className="overflow-hidden">
                    {/* <ParentsHero /> */}
                    {/* <ParentsEase /> */}
                    {/* <WhyParentsLove /> */}
                </div>
                {/* ParentsServices is OUTSIDE overflow-hidden so position:sticky works */}
                <ParentsServices />
                <div className="overflow-hidden">
                    {/* <ParentsTestimonials /> */}
                    <ParentsFAQ />
                </div>
            </main>
            <Footer />
        </div>
    );
};


export default Services;
