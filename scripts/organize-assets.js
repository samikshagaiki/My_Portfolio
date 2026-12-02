const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, '..', 'images_portfolio');
const destDir = path.join(__dirname, '..', 'public', 'guide');
const projectsDestDir = path.join(__dirname, '..', 'public', 'projects');

if (!fs.existsSync(destDir)) {
  fs.mkdirSync(destDir, { recursive: true });
}
if (!fs.existsSync(projectsDestDir)) {
  fs.mkdirSync(projectsDestDir, { recursive: true });
}

// Map the clean stickers and expressive poses
const mapping = {
  'LazySticker.com-8e2b69-21.png': 'guide-wave-joyful.png', // Joyful wave (clean)
  'LazySticker.com-8e2b69-3.png': 'guide-point-right.png',  // Pointing right (clean)
  'LazySticker.com-8e2b69-19.png': 'guide-coffee.png',      // Coffee mug (clean)
  'LazySticker.com-8e2b69-31.png': 'cat-companion.png',    // Calico cat (clean)
  'LazySticker.com-8e2b69-32.png': 'guide-cat-sleeping.png', // Girl resting with cat (clean)
  'LazySticker.com-8e2b69-6.png': 'guide-laptop.png',       // Girl on laptop
  'LazySticker.com-8e2b69-16.png': 'guide-reading.png',     // Girl with books
  'LazySticker.com-8e2b69-20.png': 'guide-thoughtful.png',  // Thoughtful finger on lip
  'LazySticker.com-8e2b69-4.png': 'guide-resting.png',      // Leaning on hand
  'LazySticker.com-8e2b69-10.png': 'hand-pointer.png',      // Pointer hand
  'LazySticker.com-8e2b69-39.png': 'sticker-heart.png',     // Soft heart
  'LazySticker.com-8e2b69-12.png': 'thought-bubble.png',    // Thought bubble
};

for (const [srcName, destName] of Object.entries(mapping)) {
  const srcPath = path.join(srcDir, srcName);
  const destPath = path.join(destDir, destName);
  if (fs.existsSync(srcPath)) {
    fs.copyFileSync(srcPath, destPath);
    console.log(`Copied ${srcName} -> ${destName}`);
  } else {
    console.warn(`File not found: ${srcPath}`);
  }
}

console.log('Guide assets successfully organized in public/guide!');
