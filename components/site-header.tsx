'use client';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';
const links = [['/large-artwork/','LARGE ARTWORK'],['/smaller-works/','SMALLER WORKS'],['/psychological-portraits/','PSYCHOLOGICAL PORTRAITS'],['/exhibitions/','EXHIBITIONS'],['/about/','ABOUT / CONTACT']] as const;
export function SiteHeader() { const [open,setOpen]=useState(false); return <header className="site-header"><a className="brand" href="/">CURTIS HALL</a><button className="menu-button" onClick={()=>setOpen(!open)} aria-expanded={open} aria-label="Toggle menu">{open?<X/>:<Menu/>}</button><nav className={open?'site-nav open':'site-nav'}>{links.map(([href,label])=><a key={href} href={href}>{label}</a>)}<a href="https://www.instagram.com/curtishall_art/" target="_blank" rel="noreferrer">IG</a></nav></header>; }
