const rawData = `1) Website Development
Subheading: Fast, responsive, and business-focused websites built for growth.
● Custom website design tailored to your brand
● Mobile-friendly and fully responsive layout
● Fast loading speed and smooth performance
● Scalable structure for future expansion
● User-focused interface for better engagement

2) ERP Solution
Subheading: Smart ERP solutions to simplify operations and improve efficiency.
● End-to-end business process automation
● Real-time reporting and analytics
● Centralized data and workflow management
● Easy integration with existing systems
● Better control with reduced operational cost

3) SMS Solution
Subheading: Reliable bulk SMS services for instant customer communication.
● Promotional and transactional SMS delivery
● Fast, secure, and high-reach messaging
● Instant alerts, reminders, and notifications
● Easy campaign management and scheduling
● Improved customer engagement and response

4) Payroll Management
Subheading: Accurate and automated payroll systems for smooth salary processing.
● Salary, bonus, and deduction management
● Automated tax and statutory compliance
● Error-free payroll processing
● Timely salary generation and reporting
● Reduced manual work and admin burden

5) Bus Tracking
Subheading: Real-time GPS tracking for safer and smarter transport management.
● Live vehicle tracking and route monitoring
● Instant alerts for delays and route changes
● Improved punctuality and trip visibility
● Better safety for students and passengers
● Route optimization for operational efficiency

6) Digital Marketing
Subheading: Result-driven digital marketing to grow your online presence.
● SEO to improve search engine visibility
● Social media marketing for audience engagement
● Paid campaigns for lead generation
● Content strategies to build brand authority
● Performance tracking with measurable results

7) University Software
Subheading: Complete university management software for academic excellence.
● Admission and enrollment management
● Attendance and examination control
● Academic records in one platform
● Transparent reporting and administration
● Improved institutional efficiency and planning

8) Hostel Management App Development
Subheading: Smart hostel management apps for smooth and organized operations.
● Student registration and room allocation
● Attendance and resident monitoring
● Fee collection and payment tracking
● Complaint and maintenance handling
● Better administration and resident experience

9) Custom Software Solutions
Subheading: Tailor-made software designed around your business goals.
● Fully customized application development
● Scalable and flexible digital solutions
● User-friendly design and functionality
● Business-specific workflow implementation
● Future-ready software for growing needs

10) BIT-SMART
Subheading: Unified smart hardware ecosystem for modern institutions.
● Seamless hardware and system integration
● Smart automation for daily operations
● Efficient environmental and utility control
● Reduced manual monitoring and energy waste
● Improved campus-wide operational performance

11) BIO-MATRIX
Subheading: Advanced biometric systems for secure attendance and access control.
● Fast student and staff check-ins
● Proxy-free attendance management
● Cloud-synced access and attendance data
● Enhanced campus security and control
● Ideal for high foot-traffic environments

12) INTERACTIVE PANEL
Subheading: High-definition smart panels for engaging digital learning.
● 4K display with multi-touch interaction
● Interactive teaching and presentation tools
● Live annotation and content sharing
● Better classroom collaboration and engagement
● Immersive visual learning experience

13) CCTV-SOLUTION
Subheading: Enterprise-grade CCTV systems for complete campus surveillance.
● High-resolution 24/7 security monitoring
● Clear footage even in low-light conditions
● Coverage for classrooms, corridors, and gates
● Centralized remote viewing dashboard
● Improved safety for students and staff

14) DIGITAL SCHOOL BROADCAST SYSTEM
Subheading: Smart broadcast and PA systems for instant campus communication.
● Clear campus-wide audio announcements
● Automated bell and schedule management
● Emergency alert broadcasting support
● Zoned communication for selected areas
● Reliable and seamless daily operations

15) ID CARD SOLUTION
Subheading: Smart identity card solutions for secure campus management.
● Durable PVC card printing solutions
● RFID, barcode, and magnetic stripe support
● Custom design for students and staff
● Bulk printing for quick annual issuance
● Better identity and access management

16) BADGES
Subheading: Premium custom badges that reflect pride, authority, and identity.
● Custom badges for students and staff
● Ideal for prefects, captains, and councils
● Durable metal and enamel finish
● Elegant design with premium detailing
● Long-lasting and fade-resistant quality

17) BROCHURES
Subheading: Premium brochure design and printing for impactful communication.
● Professionally designed school brochures
● High-quality printing with premium paper stock
● Strong visual presentation of your brand
● Ideal for admissions and promotions
● Clear communication of academic excellence

18) COMPUTER SOLUTION
Subheading: Complete computer lab solutions for modern digital education.
● Supply of laptops, desktops, and accessories
● Setup for high-performance computer labs
● Reliable networking and peripheral support
● Solutions built for educational environments
● Maintenance support for uninterrupted use

19) ALL TYPE PRINTERS
Subheading: Heavy-duty printing solutions for fast and reliable document handling.
● Commercial printers, scanners, and copiers
● High-speed bulk printing capability
● Suitable for exams and admin records
● Cost-effective printing infrastructure
● Ongoing maintenance and technical support

20) ANY TIME FEES MACHINE
Subheading: Self-service fee payment kiosks for convenient campus transactions.
● 24/7 on-campus fee payment access
● Supports cash, cards, and digital wallets
● Faster fee collection and processing
● Reduces queues at the accounts office
● Enhances parent convenience and satisfaction

21) PLAY GROUND MATERIAL
Subheading: Safe and durable playground solutions for active learning spaces.
● Slides, swings, and play structures
● Weather-resistant and durable materials
● Safe flooring with impact protection
● Designed as per safety standards
● Promotes physical activity and child development`;

const blocks = rawData.split(/\n\n(?=\d+\))/);

const formatted = blocks.map(block => {
    const lines = block.split('\n');
    const titleLine = lines[0].replace(/^\d+\)\s*/, '').trim(); // Remove "1) "
    const subheadingMatch = lines[1].match(/Subheading:\s*(.*)/);
    const subheading = subheadingMatch ? subheadingMatch[1].trim() : '';
    
    const bullets = lines.slice(2).map(line => line.replace(/^●\s*/, '').trim()).filter(line => line.length > 0);
    
    return {
        title: titleLine,
        subheading: subheading,
        bullets: bullets
    };
});

import fs from 'fs';
fs.writeFileSync('c:/Users/BBT/Downloads/Changes_Web/dextro.co.in-New/dextro-co-in/src/data/servicesDataFormatted.json', JSON.stringify(formatted, null, 4));
console.log('Successfully wrote to servicesDataFormatted.json');
