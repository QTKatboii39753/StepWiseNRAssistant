const fs = require('fs');
const path = require('path');
const { createCanvas } = require('canvas');

const assetsDir = path.join(__dirname, '../assets/images');

// Create assets directory if it doesn't exist
if (!fs.existsSync(assetsDir)) {
  fs.mkdirSync(assetsDir, { recursive: true });
}

// Function to create a simple image
function createImage(filename, width, height, color, text) {
  const canvas = createCanvas(width, height);
  const ctx = canvas.getContext('2d');
  
  // Fill background
  ctx.fillStyle = color;
  ctx.fillRect(0, 0, width, height);
  
  // Add text
  if (text) {
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 48px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, width / 2, height / 2);
  }
  
  // Save to file
  const buffer = canvas.toBuffer('image/png');
  fs.writeFileSync(path.join(assetsDir, filename), buffer);
}

// Create required assets
createImage('icon.png', 1024, 1024, '#6200ee', 'Icon');
createImage('splash.png', 1242, 2436, '#6200ee', 'Splash');
createImage('adaptive-icon.png', 1024, 1024, '#6200ee', 'AI');
createImage('favicon.png', 64, 64, '#6200ee', 'F');

console.log('Created placeholder assets in assets/images/');
