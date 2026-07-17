import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const GALLERY_DIR = path.join(__dirname, '..', 'public', 'images', 'gallery');

// Ensure the gallery directory exists
if (!fs.existsSync(GALLERY_DIR)) {
  fs.mkdirSync(GALLERY_DIR, { recursive: true });
}

export const getGalleryImages = () => {
  try {
    const files = fs.readdirSync(GALLERY_DIR);
    return files
      .filter(file => /\.(jpg|jpeg|png|gif|webp)$/i.test(file))
      .map(file => {
        const stats = fs.statSync(path.join(GALLERY_DIR, file));
        return {
          id: file,
          url: `/images/gallery/${file}`,
          name: file,
          createdAt: stats.mtime.toISOString(),
        };
      })
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  } catch (error) {
    console.error('Error reading gallery directory:', error);
    return [];
  }
};

export const deleteGalleryImage = (filename) => {
  try {
    const filePath = path.join(GALLERY_DIR, filename);
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
      return true;
    }
    return false;
  } catch (error) {
    console.error('Error deleting gallery image:', error);
    return false;
  }
};
