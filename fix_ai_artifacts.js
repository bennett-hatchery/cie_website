const fs = require('fs');
const path = require('path');

const walkSync = (dir, filelist = []) => {
  fs.readdirSync(dir).forEach(file => {
    const dirFile = path.join(dir, file);
    if (fs.statSync(dirFile).isDirectory()) {
      filelist = walkSync(dirFile, filelist);
    } else if (dirFile.endsWith('.tsx') || dirFile.endsWith('.ts')) {
      filelist.push(dirFile);
    }
  });
  return filelist;
};

const files = walkSync('./resources/js');

files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  let originalContent = content;

  // 1. Remove long dashes
  content = content.replace(/═+/g, '');
  content = content.replace(/─+/g, '');

  // 2. Remove AI icons imports and tags
  const aiIcons = ['Sparkles', 'Brain', 'Wand', 'Zap', 'Star', 'Stars', 'Rocket', 'Lightbulb', 'Wand2', 'Gem', 'Cpu', 'Atom', 'Hexagon', 'Globe', 'Compass'];
  aiIcons.forEach(icon => {
    const importRegex = new RegExp('\\\\b' + icon + '\\\\b,?', 'g');
    const tagSelfClosing = new RegExp('<' + icon + '\\\\b[^>]*/>', 'g');
    const tagOpenClose = new RegExp('<' + icon + '\\\\b[^>]*>[\\\\s\\\\S]*?</' + icon + '>', 'g');
    
    content = content.replace(importRegex, '');
    content = content.replace(tagSelfClosing, '');
    content = content.replace(tagOpenClose, '');
  });

  // Clean up empty imports from lucide-react if they become empty
  content = content.replace(/import\\s*\\{\\s*,\\s*\\}\\s*from\\s*['\"]lucide-react['\"];?/g, '');
  content = content.replace(/,\\s*,/g, ',');
  content = content.replace(/\\{\\s*,/g, '{ ');
  content = content.replace(/,\\s*\\}/g, ' }');
  content = content.replace(/import\\s*\\{\\s*\\}\\s*from\\s*['\"]lucide-react['\"];?/g, '');

  // 3. Remove GSAP delays
  content = content.replace(/,\\s*delay:\\s*[0-9.]+/g, '');
  content = content.replace(/delay:\\s*[0-9.]+\\s*,?/g, '');

  // 4. Remove Tailwind delays
  content = content.replace(/\\bdelay-[0-9]+\\b/g, '');
  
  if (content !== originalContent) {
    fs.writeFileSync(file, content, 'utf8');
    console.log('Updated', file);
  }
});
