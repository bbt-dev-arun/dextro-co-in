const fs = require('fs');

const htmlContent = fs.readFileSync('d:\\Wallpaper\\clonev2\\clonev2\\institution-terms-conditions-a567-g8905.html', 'utf8');

// The content we want is inside `<div class="w-richtext">...</div>`
const match = htmlContent.match(/<div class="w-richtext">([\s\S]*?)<\/div><\/div><\/div><\/div><div class="section-2-copy light-background">/);

if (match) {
    let innerHtml = match[1];

    // Convert to JSX:
    // replace zenda with Dextro Campus
    innerHtml = innerHtml.replace(/zenda/g, 'Dextro Campus');
    // case sensitive matching for zenda -> Dextro Campus
    innerHtml = innerHtml.replace(/Zenda/g, 'Dextro Campus');

    // Fix `<br>` to `<br/>`
    innerHtml = innerHtml.replace(/<br>/g, '<br/>');

    // Fix class attributes to className
    innerHtml = innerHtml.replace(/ class="/g, ' className="');

    // Fix inline styles, Though in this case there shouldn't be inline styles we might need to fix them.

    // Create the full component
    const componentStr = `import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const InstitutionTerms = () => {
  return (
    <div className="page-wrapper" style={{ backgroundColor: '#f8fafc', minHeight: '100vh', paddingTop: '8rem' }}>
      <Navbar />
      <main className="main-wrapper" style={{ paddingBottom: '4rem' }}>
        <div className="container" style={{ maxWidth: '800px', margin: '0 auto', padding: '0 1rem' }}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h1 className="heading-style-h1" style={{ color: '#1e293b' }}>Institution <br/>Terms and Conditions</h1>
          </div>
          <div className="terms-content" style={{ color: '#475569', lineHeight: '1.8', fontSize: '1.1rem' }}>
            ${innerHtml}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default InstitutionTerms;
`;

    fs.writeFileSync('d:\\Wallpaper\\clonev2\\clonev2\\react-app\\src\\pages\\InstitutionTerms.jsx', componentStr);
    console.log("Successfully generated InstitutionTerms.jsx");
} else {
    console.err("Could not extract content");
}
