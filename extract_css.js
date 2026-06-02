const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, 'src');
const globalsCss = path.join(srcDir, 'app', 'globals.css');

let extractedCss = '\n/* --- Extracted Component Styles --- */\n';

function scanDir(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      scanDir(fullPath);
    } else if (fullPath.endsWith('.tsx') || fullPath.endsWith('.jsx')) {
      let content = fs.readFileSync(fullPath, 'utf8');
      
      const regex = /<style\s+jsx>\{\`([\s\S]*?)\`\}<\/style>/g;
      let match;
      let hasChanges = false;
      
      while ((match = regex.exec(content)) !== null) {
        extractedCss += match[1] + '\n';
        hasChanges = true;
      }
      
      if (hasChanges) {
        content = content.replace(/<style\s+jsx>\{\`([\s\S]*?)\`\}<\/style>/g, '');
        fs.writeFileSync(fullPath, content);
        console.log('Removed <style jsx> from', fullPath);
      }
    }
  }
}

scanDir(srcDir);

fs.appendFileSync(globalsCss, extractedCss);
console.log('Appended extracted CSS to globals.css');
