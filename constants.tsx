
import React from 'react';
import { 
  Home, 
  Info, 
  Printer, 
  Image as ImageIcon, 
  Mail, 
  ShieldCheck, 
  Shirt, 
  Monitor, 
  Zap, 
  BookOpen 
} from 'lucide-react';
import { ServiceItem, NavItem } from './types';

export const COLORS = {
  primary: '#2563eb', // blue-600
  secondary: '#1e3a8a', // blue-900
  accent: '#60a5fa', // blue-400
};

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#home', icon: <Home size={20} /> },
  { label: 'About Us', href: '#about', icon: <Info size={20} /> },
  { label: 'Services', href: '#services', icon: <Printer size={20} /> },
  { label: 'Gallery', href: '#gallery', icon: <ImageIcon size={20} /> },
  { label: 'Contact', href: '#contact', icon: <Mail size={20} /> },
];

export const SERVICES: ServiceItem[] = [
  // Apparel & Gifts
  {
    id: 'dtf',
    title: 'DTF Printing',
    description: 'High-quality Direct-to-Film prints with vibrant colors and extreme durability for any fabric.',
    image: 'https://picsum.photos/id/48/800/600',
    category: 'Apparel'
  },
  {
    id: 'sublimation',
    title: 'Sublimation Print',
    description: 'Perfect for sportswear and hard surfaces. Ink bonds directly with the material for zero feel.',
    image: 'https://picsum.photos/id/370/800/600',
    category: 'Apparel'
  },
  {
    id: 'tshirt',
    title: 'Custom T-Shirts',
    description: 'Bespoke apparel printing for businesses, events, and personal collections.',
    image: 'https://picsum.photos/id/225/800/600',
    category: 'Apparel'
  },
  {
    id: 'mug',
    title: 'Mug Printing',
    description: 'Custom ceramic mugs with high-definition photo-quality prints.',
    image: 'https://picsum.photos/id/429/800/600',
    category: 'Apparel'
  },
  // Digital
  {
    id: 'banner',
    title: 'Vinyl Banners',
    description: 'Large-format outdoor banners with weather-resistant inks and reinforced edges.',
    image: 'https://picsum.photos/id/1071/800/600',
    category: 'Digital'
  },
  {
    id: 'sticker',
    title: 'Die-cut Stickers',
    description: 'Custom stickers and decals on high-grade vinyl for branding and promotion.',
    image: 'https://picsum.photos/id/250/800/600',
    category: 'Digital'
  },
  {
    id: 'sandglass',
    title: 'Sandglass Light Board',
    description: 'Premium frosted glass signage with LED backlighting for a sophisticated corporate look.',
    image: 'https://picsum.photos/id/192/800/600',
    category: 'Digital'
  },
  // Laser
  {
    id: 'invitation',
    title: 'Laser Cut Invitations',
    description: 'Intricate laser-cut patterns for luxury wedding and event stationery.',
    image: 'https://picsum.photos/id/352/800/600',
    category: 'Laser'
  },
  {
    id: 'certification',
    title: 'Gold Foil Certificates',
    description: 'Official certification printing with secure laser-etched holograms and gold foiling.',
    image: 'https://picsum.photos/id/312/800/600',
    category: 'Laser'
  },
  // Finishing
  {
    id: 'stamp',
    title: 'Custom Stamp Work',
    description: 'Self-inking and rubber stamps for corporate identity and legal documents.',
    image: 'https://picsum.photos/id/631/800/600',
    category: 'Finishing'
  },
  {
    id: 'binding',
    title: 'Professional Binding',
    description: 'Thermal, spiral, and hardback binding for reports, books, and theses.',
    image: 'https://picsum.photos/id/367/800/600',
    category: 'Finishing'
  },
];
