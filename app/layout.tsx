import type { Metadata } from 'next'; import './globals.css'; import './scrollbars.css';
export const metadata:Metadata={title:'Curtis Hall Studio',description:'Large mixed media and smaller oil art explorations by Curtis Hall.'};
export default function RootLayout({children}:Readonly<{children:React.ReactNode}>){return <html lang="en"><body>{children}</body></html>;}
