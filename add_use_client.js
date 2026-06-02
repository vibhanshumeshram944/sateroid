const fs = require('fs');
const path = require('path');
const files = [
  'src/components/home/Partners.tsx', 
  'src/components/home/TechnologiesSection.tsx', 
  'src/components/home/Testimonials.tsx', 
  'src/components/home/CTABanner.tsx', 
  'src/components/home/AboutSnapshot.tsx', 
  'src/components/home/IndustriesServed.tsx'
]; 
files.forEach(file => { 
  const p = path.join(process.cwd(), file); 
  let c = fs.readFileSync(p, 'utf8'); 
  if (!c.includes('use client')) { 
    fs.writeFileSync(p, "'use client';\n\n" + c); 
    console.log('Added use client to ' + file); 
  } 
});
