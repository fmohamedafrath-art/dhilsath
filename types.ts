
import React from 'react';

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  image: string;
  category: 'Apparel' | 'Digital' | 'Laser' | 'Finishing';
}

export interface NavItem {
  label: string;
  href: string;
  icon: React.ReactNode;
}

export interface ChatMessage {
  role: 'user' | 'model';
  parts: { text: string }[];
}