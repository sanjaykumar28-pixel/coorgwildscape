export type ResortCategory = 'Home Stay' | 'Glass House';

export interface AmenityItem {
  label?: string;
  detail: string;
}

export interface AmenityGroup {
  title: string;
  subtitle?: string;
  items: AmenityItem[];
}

export interface OverviewSpec {
  label: string;
  value: string;
}

export interface ResortGalleryItem {
  src: string;
  caption: string;
}

export interface Resort {
  id: string;
  name: string;
  displayTitle: string;
  slug: string;
  category: ResortCategory;
  shortDescription: string;
  description: string;
  location: string;
  heroImage: string;
  imagePosition?: string;
  gallery: string[];
  galleryItems: ResortGalleryItem[];
  amenities: string[];
  amenityGroups: AmenityGroup[];
  overviewSpecs?: OverviewSpec[];
  propertyHighlights: string[];
  nearbyAttractions: string[];
  idealFor: string;
  mapUrl: string;
  featured: boolean;
  isSampleListing: boolean;
}
