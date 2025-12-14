import React, { ReactNode } from 'react';

export interface SectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
}

export interface ServiceItem {
  title: string;
  description: string;
  icon: React.ElementType;
}

export interface ProjectItem {
  title: string;
  category: string;
  description: string;
  tags: string[];
}