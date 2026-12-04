import { Resort } from '../models/resort.model';
import { buildGoogleMapsSearchUrl } from '../services/maps.service';

export const RESORTS: Resort[] = [
  {
    id: 'stay-kootuholey-riverside',
    name: 'Kootuholey River Side Home Stay',
    displayTitle: 'Kootuholey River Side Home Stay | Riverside Stay in Madikeri, Coorg',
    slug: 'kootuholey-river-side-home-stay',
    category: 'Home Stay',
    shortDescription:
      'Book a peaceful riverside stay at Kootuholey River Side Home Stay near Kootuhole Dam, Madikeri. Enjoy clean rooms, private balconies, Wi-Fi, parking, and 24/7 host support.',
    description:
      'Nestled near the scenic Kootuhole Dam in Kalakeri Nidugane, Madikeri, Kootuholey River Side Home Stay offers a peaceful retreat away from the bustle of city life. Designed for families, couples, and nature lovers, the property combines the quiet charm of a riverside getaway with easy access to Madikeri’s popular viewpoints and coffee estates. Whether you are waking up to misty river views from your balcony or relaxing in the cozy living area, every stay is backed by attentive, round-the-clock host support.',
    location: 'Kalakeri Nidugane, near Kootuhole Dam, Madikeri, Coorg',
    heroImage: '/assets/stays/kootuholey-12.jpg',
    imagePosition: 'center center',
    gallery: [
      '/assets/stays/kootuholey-12.jpg',
      '/assets/stays/kootuholey-01.jpg',
      '/assets/stays/kootuholey-10.jpg',
      '/assets/stays/kootuholey-05.jpg',
      '/assets/stays/kootuholey-06.jpg',
      '/assets/stays/kootuholey-08.jpg',
      '/assets/stays/kootuholey-07.jpg',
      '/assets/stays/kootuholey-13.jpg',
      '/assets/stays/kootuholey-11.jpg',
      '/assets/stays/kootuholey-03.jpg',
      '/assets/stays/kootuholey-09.jpg',
      '/assets/stays/kootuholey-02.jpg',
      '/assets/stays/kootuholey-14.jpg',
    ],
    galleryItems: [
      {
        src: '/assets/stays/kootuholey-12.jpg',
        caption: 'Traditional Mangalore-tiled roof & upper veranda overlooking greenery',
      },
      {
        src: '/assets/stays/kootuholey-01.jpg',
        caption: 'Front facade with dedicated on-site parking and potted veranda garden',
      },
      {
        src: '/assets/stays/kootuholey-10.jpg',
        caption: 'Private sit-out balcony with outdoor seating and misty valley views',
      },
      {
        src: '/assets/stays/kootuholey-05.jpg',
        caption: 'Spacious guest room with wooden lounge chair, TV, and twin beds',
      },
      {
        src: '/assets/stays/kootuholey-06.jpg',
        caption: 'Clean twin-bed room opening directly onto a bright green balcony',
      },
      {
        src: '/assets/stays/kootuholey-08.jpg',
        caption: 'Comfortable double bedroom with natural light and fresh linens',
      },
      {
        src: '/assets/stays/kootuholey-07.jpg',
        caption: 'Shared living room lounge and dining veranda space',
      },
      {
        src: '/assets/stays/kootuholey-13.jpg',
        caption: 'Covered dining porch with handcrafted wall art and veranda breeze',
      },
      {
        src: '/assets/stays/kootuholey-11.jpg',
        caption: 'Guest bedroom equipped with television, ceiling fan, and washbasin',
      },
      {
        src: '/assets/stays/kootuholey-03.jpg',
        caption: 'Cozy private bedroom for couples and small families',
      },
      {
        src: '/assets/stays/kootuholey-09.jpg',
        caption: 'Clean, well-maintained attached private bathroom',
      },
      {
        src: '/assets/stays/kootuholey-02.jpg',
        caption: 'Quiet garden hedge perimeter surrounded by Kodagu trees',
      },
      {
        src: '/assets/stays/kootuholey-14.jpg',
        caption: 'Private gated entrance nestled along Kalakeri Nidugane',
      },
    ],
    amenities: [
      'Private balcony with scenic views',
      'Attached private bathroom',
      'Comfortable seating area (sofa and chairs)',
      'Television and ceiling fan',
      'Electronic safe for valuables',
      'Complimentary mineral water and daily newspaper',
      'High-speed Wi-Fi access',
      'Uninterrupted power backup',
      'Shared living room lounge',
      'On-site parking space',
      'In-room dining and room service',
      'Daily housekeeping and dedicated caretaker',
    ],
    amenityGroups: [
      {
        title: 'In-Room Comforts',
        items: [
          { detail: 'Private balcony with scenic views' },
          { detail: 'Attached private bathroom' },
          { detail: 'Comfortable seating area (sofa and chairs)' },
          { detail: 'Television and ceiling fan' },
          { detail: 'Electronic safe for valuables' },
          { detail: 'Complimentary mineral water and daily newspaper' },
        ],
      },
      {
        title: 'Property & Guest Services',
        items: [
          { detail: 'High-speed Wi-Fi access' },
          { detail: 'Uninterrupted power backup' },
          { detail: 'Shared living room lounge' },
          { detail: 'On-site parking space' },
          { detail: 'In-room dining and room service' },
          { detail: 'Daily housekeeping and dedicated caretaker' },
        ],
      },
    ],
    overviewSpecs: [
      { label: 'Setting', value: 'Near Kootuhole Dam, Kalakeri Nidugane' },
      { label: 'Host Support', value: '24/7 Attentive Host & Dedicated Caretaker' },
      { label: 'Highlight', value: 'Misty river views from private balconies & cozy shared lounge' },
    ],
    propertyHighlights: [
      'Peaceful riverside setting near scenic Kootuhole Dam in Kalakeri Nidugane, Madikeri',
      'Private balconies opening onto misty river and hillside views',
      'Backed by attentive, round-the-clock host support and dedicated caretaker',
      'Easy access to Madikeri viewpoints and surrounding coffee estates',
    ],
    nearbyAttractions: ['Kootuhole Dam', "Raja's Seat", 'Abbey Falls', 'Madikeri Fort'],
    idealFor: 'Families, couples, and nature lovers',
    mapUrl: buildGoogleMapsSearchUrl('Kootuhole Dam Kalakeri Nidugane Madikeri Kodagu'),
    featured: true,
    isSampleListing: false,
  },
  {
    id: 'stay-crystal-leaf-glass-house',
    name: 'Crystal Leaf Estate – Glass House',
    displayTitle: 'Crystal Leaf Estate – Glass House: Family Room with Balcony',
    slug: 'crystal-leaf-estate-glass-house',
    category: 'Glass House',
    shortDescription:
      'Wake up to misty hills, lush coffee plantations, and uninterrupted forest views in our signature Family Room with Balcony at Crystal Leaf Estate – Glass House in Galibeedu, Madikeri.',
    description:
      'Ideal for families, couples, and nature lovers seeking a tranquil getaway, this spacious room lets you soak in panoramic garden and plantation views right from the comfort of your bed. Step out onto your private balcony with a hot cup of freshly brewed Coorg coffee and breathe in the crisp mountain air.',
    location: 'Galibeedu, Madikeri, Coorg',
    heroImage: '/assets/stays/crystal-leaf-01.jpg',
    imagePosition: 'center center',
    gallery: [
      '/assets/stays/crystal-leaf-01.jpg',
      '/assets/stays/crystal-leaf-16.jpg',
      '/assets/stays/crystal-leaf-04.jpg',
      '/assets/stays/crystal-leaf-05.jpg',
      '/assets/stays/crystal-leaf-13.jpg',
      '/assets/stays/crystal-leaf-14.jpg',
      '/assets/stays/crystal-leaf-06.jpg',
      '/assets/stays/crystal-leaf-08.jpg',
      '/assets/stays/crystal-leaf-15.jpg',
      '/assets/stays/crystal-leaf-10.jpg',
      '/assets/stays/crystal-leaf-03.jpg',
      '/assets/stays/crystal-leaf-09.jpg',
      '/assets/stays/crystal-leaf-12.jpg',
    ],
    galleryItems: [
      {
        src: '/assets/stays/crystal-leaf-01.jpg',
        caption: 'Twilight view of the two-level stone-and-glass estate architecture',
      },
      {
        src: '/assets/stays/crystal-leaf-16.jpg',
        caption: 'Illuminated dusk exterior nestled in Galibeedu coffee slopes',
      },
      {
        src: '/assets/stays/crystal-leaf-04.jpg',
        caption: 'Large King Bed framed by floor-to-ceiling forest views',
      },
      {
        src: '/assets/stays/crystal-leaf-05.jpg',
        caption: 'Signature three-sided glass wall architecture surrounded by canopy',
      },
      {
        src: '/assets/stays/crystal-leaf-13.jpg',
        caption: 'Private sit-out balcony overlooking dense estate forest',
      },
      {
        src: '/assets/stays/crystal-leaf-14.jpg',
        caption: 'Seamless indoor-outdoor glass corner opening to mountain air',
      },
      {
        src: '/assets/stays/crystal-leaf-06.jpg',
        caption: 'Air-conditioned interior with warm timber ceiling and full-height drapes',
      },
      {
        src: '/assets/stays/crystal-leaf-08.jpg',
        caption: 'Spacious Family Room with direct doorway access to private balcony',
      },
      {
        src: '/assets/stays/crystal-leaf-15.jpg',
        caption: 'Panoramic garden, forest, and coffee plantation view right from bed',
      },
      {
        src: '/assets/stays/crystal-leaf-10.jpg',
        caption: 'Upper balcony deck looking out toward the mist-wrapped hills',
      },
      {
        src: '/assets/stays/crystal-leaf-03.jpg',
        caption: 'Crisp mountain sky and private estate terrace elevation',
      },
      {
        src: '/assets/stays/crystal-leaf-09.jpg',
        caption: 'Private en-suite bathroom with hot/cold shower and wooden ceiling',
      },
      {
        src: '/assets/stays/crystal-leaf-12.jpg',
        caption: 'Modern vanity basin, mirror cabinet, and complimentary toiletries',
      },
    ],
    amenities: [
      'Air conditioning and heating for year-round comfort',
      'Scenic outdoor seating overlooking the lush estate',
      'Private bathroom with bath, hot/cold shower, towels & toiletries',
      'Tea and coffee maker, refrigerator, and dedicated dining area',
      'Complimentary high-speed Wi-Fi throughout the property',
    ],
    amenityGroups: [
      {
        title: 'Room Amenities & Comforts',
        subtitle: 'Every detail is curated to ensure a relaxing and convenient stay:',
        items: [
          {
            label: 'Climate & Comfort',
            detail: 'Air conditioning and heating for year-round comfort',
          },
          {
            label: 'Private Balcony',
            detail: 'Scenic outdoor seating overlooking the lush estate',
          },
          {
            label: 'En-Suite Bathroom',
            detail:
              'Private bathroom equipped with a bath, hot/cold shower, towels, and complimentary toiletries',
          },
          {
            label: 'In-Room Refreshments',
            detail: 'Tea and coffee maker, refrigerator, and dedicated dining area',
          },
          {
            label: 'Connectivity',
            detail: 'Complimentary high-speed Wi-Fi throughout the property',
          },
        ],
      },
    ],
    overviewSpecs: [
      { label: 'View', value: 'Garden, Forest & Coffee Plantation View' },
      { label: 'Bedding', value: 'Large King Bed' },
      { label: 'Highlight', value: 'Three-sided glass wall architecture with a private sit-out balcony' },
    ],
    propertyHighlights: [
      'Three-sided glass wall architecture with a private sit-out balcony',
      'Panoramic garden, forest, and coffee plantation views right from your bed',
      'Year-round climate comfort with air conditioning, heating, and hot/cold bath',
      'In-room tea and coffee maker, refrigerator, and dedicated dining area',
    ],
    nearbyAttractions: ['Galibeedu Ridge', 'Mandalpatti Peak', 'Abbey Falls', 'Kaloor Valley'],
    idealFor: 'Families, couples, and nature lovers',
    mapUrl: buildGoogleMapsSearchUrl('Galibeedu Madikeri Kodagu'),
    featured: true,
    isSampleListing: false,
  },
];
