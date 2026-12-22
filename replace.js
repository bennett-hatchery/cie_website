const fs = require('fs');
const path = 'c:/Projects/CIE/bennett-university-hatchery/resources/js/Components/Navbar.tsx';
let content = fs.readFileSync(path, 'utf8');
content = content.replace(/<Link\s+href="/g, '<Link prefetch href="');
fs.writeFileSync(path, content);
