const ffmpeg = require('ffmpeg-static');
const { execSync } = require('child_process');

console.log('Extracting desktop frames...');
execSync('"' + ffmpeg + '" -i public/videos/hero-dektop-video.mp4 -vf fps=24,scale=-1:720 -q:v 2 public/video-frames/frame_%04d.jpg', { stdio: 'inherit' });

console.log('Extracting mobile frames...');
execSync('"' + ffmpeg + '" -i public/videos/mobile-hero-video.mp4 -vf fps=24,scale=720:-1 -q:v 2 public/video-frames-mobile/frame_%04d.jpg', { stdio: 'inherit' });

console.log('Done!');
