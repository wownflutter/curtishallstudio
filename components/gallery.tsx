'use client';

import { ChevronLeft, ChevronRight, Maximize2, Minimize2, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import artworks from '@/app/artworks.json';

type Category = 'large' | 'small' | 'portraits';
type Artwork = (typeof artworks)[number];
type Active = { artworkIndex: number; imageIndex: number };

const assetUrl = (path: string) => path.startsWith('/') ? path : `/${path}`;
const collectionTitles: Record<Category, string> = {
  large: 'Large Artwork',
  small: 'Smaller Works',
  portraits: 'Identity / Psychosis',
};

export function Gallery({ category }: { category: Category }) {
  const items = artworks.filter(artwork => artwork.category === category);
  const [active, setActive] = useState<Active | null>(null);
  const [zoomed, setZoomed] = useState(false);

  const moveArtwork = (direction: number) => {
    setZoomed(false);
    setActive(current => current && ({
      artworkIndex: (current.artworkIndex + direction + items.length) % items.length,
      imageIndex: 0,
    }));
  };

  const moveImage = (direction: number) => {
    setZoomed(false);
    setActive(current => {
      if (!current) return current;
      const imageCount = items[current.artworkIndex].images.length;
      return { ...current, imageIndex: (current.imageIndex + direction + imageCount) % imageCount };
    });
  };

  useEffect(() => {
    if (!active) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActive(null);
      if (event.key === 'ArrowLeft') moveImage(-1);
      if (event.key === 'ArrowRight') moveImage(1);
      if (event.key === 'ArrowUp') moveArtwork(-1);
      if (event.key === 'ArrowDown') moveArtwork(1);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [active]);

  const selected: Artwork | null = active ? items[active.artworkIndex] : null;
  const viewCount = selected ? selected.images.length : 0;

  return <>
    <section className={`artwork-list artwork-list-${category}`}>
      <h1 className="collection-title">{collectionTitles[category]}</h1>
      {items.map((artwork, artworkIndex) => <article className="artwork" key={artwork.title}>
        <button className="artwork-open" onClick={() => setActive({ artworkIndex, imageIndex: 0 })} aria-label={`Enter artwork experience for ${artwork.title}`}>
          <img src={assetUrl(artwork.images[0])} alt={artwork.title} />
          {category === 'large' && <span className="enter-work">ENTER WORK</span>}
        </button>
        <h2>{artwork.title}</h2>
        <p>{artwork.details}</p>
      </article>)}
    </section>

    {active && selected && <div className="artwork-experience" role="dialog" aria-modal="true" aria-label={selected.title}>
      <header className="experience-header">
        <div className="experience-identity">
          <span>CURTIS HALL</span>
          <strong>{String(active.artworkIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}</strong>
        </div>
        <button onClick={() => setActive(null)} aria-label="Close artwork experience"><X /></button>
      </header>

      <div className="experience-stage">
        <button className="artwork-step artwork-step-prev" onClick={() => moveArtwork(-1)} aria-label="Previous artwork"><ChevronLeft /><span>PREVIOUS WORK</span></button>
        <button className={`experience-image ${zoomed ? 'is-zoomed' : ''}`} onClick={() => setZoomed(value => !value)} aria-label={zoomed ? 'Return to full artwork' : 'Explore artwork detail'}>
          <img src={assetUrl(selected.images[active.imageIndex])} alt={`${selected.title}, view ${active.imageIndex + 1}`} />
          <span className="zoom-cue">{zoomed ? <Minimize2 /> : <Maximize2 />}{zoomed ? 'FULL VIEW' : 'EXPLORE SURFACE'}</span>
        </button>
        <button className="artwork-step artwork-step-next" onClick={() => moveArtwork(1)} aria-label="Next artwork"><span>NEXT WORK</span><ChevronRight /></button>
      </div>

      <footer className="experience-footer">
        <div className="experience-copy">
          <p className="experience-kicker">{active.imageIndex === 0 ? 'THE FULL WORK' : `DETAIL ${String(active.imageIndex).padStart(2, '0')}`}</p>
          <h2>{selected.title}</h2>
          <p className="experience-details">{selected.details}</p>
        </div>
        {viewCount > 1 && <div className="experience-views" aria-label="Artwork views">
          {selected.images.map((image, imageIndex) => <button key={image} className={imageIndex === active.imageIndex ? 'active' : ''} onClick={() => { setActive({ ...active, imageIndex }); setZoomed(false); }} aria-label={`View ${imageIndex + 1}`}>
            <img src={assetUrl(image)} alt="" />
          </button>)}
        </div>}
        <div className="experience-image-nav">
          <button onClick={() => moveImage(-1)} aria-label="Previous view"><ChevronLeft /></button>
          <span>{active.imageIndex + 1} / {viewCount}</span>
          <button onClick={() => moveImage(1)} aria-label="Next view"><ChevronRight /></button>
        </div>
      </footer>
    </div>}
  </>;
}
