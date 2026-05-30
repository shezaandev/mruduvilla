/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface VillaProperty {
  id: string;
  name: string;
  bhk: string;
  tagline: string;
  description: string;
  bedrooms: number;
  bathrooms: number;
  guests: string;
  sqft: string;
  isPopular?: boolean;
  amenities: string[];
  gradient: string;
}

export interface AmenityItem {
  icon: string;
  title: string;
  description: string;
}

export interface GalleryTag {
  id: string;
  label: string;
}

export interface GalleryImage {
  id: number;
  tag: string;
  title: string;
  gradient: string;
  aspect: 'portrait' | 'landscape' | 'square';
}

export interface Review {
  id: number;
  rating: number;
  text: string;
  author: string;
  details: string;
  stars: number;
}

export interface Attraction {
  icon: string;
  name: string;
  distance: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}
