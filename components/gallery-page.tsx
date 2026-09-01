import { Gallery } from '@/components/gallery'; import { SiteHeader } from '@/components/site-header';
export function GalleryPage({category}:{category:'large'|'small'|'portraits'}) { return <main><SiteHeader/><Gallery category={category}/></main>; }
