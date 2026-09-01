import { createRoot } from 'react-dom/client';
import Home from '../app/page';
import About from '../app/about/page';
import Exhibitions from '../app/exhibitions/page';
import LargeArtwork from '../app/large-artwork/page';
import PsychologicalPortraits from '../app/psychological-portraits/page';
import SmallerWorks from '../app/smaller-works/page';
import '../app/globals.css';
import '../app/scrollbars.css';

const route = window.location.pathname.replace(/\/$/, '') || '/';
const routes: Record<string, React.ReactNode> = {
  '/': <Home />,
  '/about': <About />,
  '/exhibitions': <Exhibitions />,
  '/large-artwork': <LargeArtwork />,
  '/psychological-portraits': <PsychologicalPortraits />,
  '/smaller-works': <SmallerWorks />,
};

createRoot(document.getElementById('root')!).render(routes[route] ?? <Home />);
