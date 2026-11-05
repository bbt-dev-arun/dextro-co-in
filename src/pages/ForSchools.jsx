import SEO from '../components/SEO';
import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ForSchoolsHero from '../components/ForSchoolsHero';
import ForSchoolsMarquee from '../components/ForSchoolsMarquee';
import ForSchoolsZenda from '../components/ForSchoolsZenda';
import ForSchoolsInstitutes from '../components/ForSchoolsInstitutes';
import ForSchoolsPartners from '../components/ForSchoolsPartners';
import ForSchoolsServices from '../components/ForSchoolsServices';
import ForSchoolsParents from '../components/ForSchoolsParents';
import ForSchoolsStats from '../components/ForSchoolsStats';
import ForSchoolsFeatures from '../components/ForSchoolsFeatures';
import ForSchoolsBlogs from '../components/ForSchoolsBlogs';

const ForSchools = () => {
    return (
        <div className="page-wrapper" style={{ opacity: 1 }}>
            <SEO title="For Schools" description="Empowering educational institutions with Dextro Campus." />
            <Navbar />
            <main className="main-wrapper">
                <div className="overflow-hidden">
                    <ForSchoolsHero />
                    <ForSchoolsMarquee />
                    <ForSchoolsZenda />
                    <ForSchoolsInstitutes />
                    <ForSchoolsPartners />
                    <ForSchoolsServices />
                    <ForSchoolsParents />
                    <ForSchoolsStats />
                    <ForSchoolsFeatures />
                    <ForSchoolsBlogs />
                    {/* We will add subsequent sections here one by one */}
                </div>
            </main>








            <Footer />
        </div>
    );
};

export default ForSchools;
