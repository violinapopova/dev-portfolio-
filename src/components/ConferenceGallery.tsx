import { GALLERY_IMAGES, type GalleryImage } from '../data/constants';

const sizeClasses: Record<GalleryImage['size'], string> = {
  small: 'col-span-1 row-span-1',
  medium: 'col-span-2 row-span-1 md:col-span-1 md:row-span-2',
  large: 'col-span-2 row-span-2',
};

export const ConferenceGallery = () => {
  return (
    <section className="relative py-16 md:py-24 px-4 md:px-6" id="gallery">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-mono text-cyan-neon mb-12 uppercase tracking-widest text-center">
          Conference Moments
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[120px] md:auto-rows-[160px] gap-2 md:gap-4">
          {GALLERY_IMAGES.map((img, index) => (
            <div
              key={index}
              className={`overflow-hidden rounded-lg group ${sizeClasses[img.size]}`}
              style={{
                background: 'rgba(100, 100, 100, 0.2)',
                backdropFilter: 'blur(10px)',
              }}
            >
              <div className="relative w-full h-full">
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                    target.parentElement?.querySelector('[data-fallback]')?.classList.remove('hidden');
                  }}
                />
                <div
                  className="absolute inset-0 flex items-end p-3 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ pointerEvents: 'none' }}
                >
                  <span className="text-xs font-mono text-white/90">{img.event}</span>
                </div>
                <div
                  data-fallback
                  className="hidden absolute inset-0 flex items-center justify-center bg-gray-800/60 text-gray-400 text-xs font-mono text-center p-3"
                >
                  {img.event}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
