import React, { useState, useEffect } from 'react';
import { PlayCircle, X } from 'lucide-react';

export default function Gallery() {
  const [images, setImages] = useState([]);
  const [lightboxImage, setLightboxImage] = useState(null);

  useEffect(() => {
    const fetchGallery = async () => {
      try {
        const res = await fetch('/api/gallery');
        if (res.ok) {
          const data = await res.json();
          setImages(data);
        }
      } catch (err) {
        console.error('Failed to fetch gallery', err);
      }
    };
    fetchGallery();
  }, []);

  return (
    <div className="bg-surface min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-primary py-24 text-center overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="relative z-10 max-w-4xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-serif text-white mb-6">Media Gallery</h1>
          <p className="text-white/80 text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
            Explore our facilities, training sessions, and clinical activities. See the impact we're making in the mental health community.
          </p>
          
          <a 
            href="https://www.youtube.com/@TimamuTrainingCounselingCentre" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-[#FF0000] text-white px-8 py-4 rounded-sm font-bold tracking-wide hover:bg-red-700 transition-colors shadow-lg"
          >
            <PlayCircle className="w-6 h-6" />
            Watch Our Videos on YouTube
          </a>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        {images.length === 0 ? (
          <div className="text-center text-gray-500 py-12">
            Photos are currently being updated. Check back soon!
          </div>
        ) : (
          <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-6 space-y-6">
            {images.map((img) => (
              <div 
                key={img.id} 
                className="break-inside-avoid cursor-pointer overflow-hidden rounded-sm shadow-sm hover:shadow-md transition-shadow group"
                onClick={() => setLightboxImage(img.url)}
              >
                <img 
                  src={img.url} 
                  alt="Gallery" 
                  className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500" 
                />
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Lightbox */}
      {lightboxImage && (
        <div 
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
          onClick={() => setLightboxImage(null)}
        >
          <button 
            className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors"
            onClick={() => setLightboxImage(null)}
          >
            <X className="w-8 h-8" />
          </button>
          <img 
            src={lightboxImage} 
            alt="Expanded view" 
            className="max-w-full max-h-[90vh] object-contain rounded-sm" 
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
}
