import { Safari } from '../models/safari.model';
import { buildGoogleMapsSearchUrl } from '../services/maps.service';
import { COORG_MEDIA } from './media';

export const SAFARIS: Safari[] = [
  {
    id: 'safari-mandalpatti',
    name: 'Mandalpatti Jeep Safari',
    slug: 'mandalpatti-jeep-safari',
    category: 'Mountain Ridge',
    difficulty: 'Rugged 4x4',
    shortDescription:
      'Iconic ascent up boulder-strewn ghat tracks in an open-top 4x4 to Coorg’s cloud-draped ridge.',
    description:
      'Climb beyond paved Madikeri roads aboard a purpose-built 4x4 off-road jeep toward the Mandalpatti ridge. As tarmac turns into red laterite ruts and steep rock shelves, coffee estates give way to crisp mountain air and sweeping Pushpagiri horizons.',
    location: 'Madikeri to Mandalpatti Trailhead',
    heroImage: COORG_MEDIA.orangeJeepRidgeWide,
    vehicleImage: COORG_MEDIA.orangeJeepRidgeClose,
    vehicleName: 'Mahindra 4x4 Invader Open-Top',
    imagePosition: 'center center',
    gallery: [
      COORG_MEDIA.orangeJeepRidgeWide,
      COORG_MEDIA.orangeJeepRidgeClose,
      COORG_MEDIA.mandalpattiMist,
      COORG_MEDIA.orangeJeepTrailhead,
    ],
    highlights: [
      'Experienced local Kodagu 4x4 driver familiar with every steep hairpin',
      'Dawn mist-blanket or golden-hour sunset departure slots',
      'Photographic stops along dramatic mountain ridge overlooks',
      'Pairs seamlessly with Kote Abbi Falls on Trail 1',
    ],
    routeOverview: [
      'Madikeri Pickup / Trailhead Coffee Stop',
      'Mandalpatti Forest Check-Post Entry',
      'Steep 4x4 Laterite & Rock Ascent',
      'Mandalpatti Summit Viewpoint Walk',
      'Return Descent via Kote Abbi Falls Loop',
    ],
    terrain:
      'Steep red laterite tracks, exposed rock ledges, and monsoon-carved ruts (4x4 Low-Range)',
    duration: 'Approx. 2.5 – 3.5 hours round trip (varies with weather & check-post queues)',
    safetyNotes: [
      'Remain seated and hold roll-cage grab handles during steep rocky climbs.',
      'Forest department entry tickets and vehicle permits apply at the check-post.',
      'Heavy monsoon storms or dense zero-visibility fog may restrict upper ridge access.',
    ],
    accessNotes:
      'Operates along the authorized Mandalpatti jeep corridor; entry is subject to Karnataka Forest Department timings and seasonal weather.',
    mapUrl: buildGoogleMapsSearchUrl('Mandalpatti View Point Kodagu'),
    featured: true,
  },
  {
    id: 'safari-nishani-hills',
    name: 'Nishani Hills Adventure',
    slug: 'nishani-hills-adventure',
    category: 'Off-Road Trail',
    difficulty: 'Challenging',
    shortDescription:
      'High-altitude foothills approach through remote coffee tracks toward the panoramic Nishani viewpoint.',
    description:
      'Head along rugged foothills and misty coffee estate slopes where off-road approach tracks wind past cardamom streams and dense canopy toward permitted ridge viewpoints at Nishani Motte.',
    location: 'Nishani Hills & Viewpoint Corridor, Kodagu',
    heroImage: COORG_MEDIA.offroadConvoy,
    vehicleImage: COORG_MEDIA.safari4x4Vehicle,
    vehicleName: 'Expedition 4x4 Hardtop Gypsy / Thar',
    imagePosition: 'center center',
    gallery: [
      COORG_MEDIA.offroadConvoy,
      COORG_MEDIA.safari4x4Vehicle,
      COORG_MEDIA.tadiandamolRidge,
      COORG_MEDIA.orangeJeepRidgeClose,
    ],
    highlights: [
      'Authentic convoy-style mountain trail feel through deep Kodagu hills',
      'Expansive Western Ghats valley vistas at Nishani viewpoint',
      'Guided local narration on Kodava estate ecology and terrain',
    ],
    routeOverview: [
      'Trailhead Base Junction',
      'Permitted Estate & Foothill Trail Approach',
      'Nishani Viewpoint Ridge Overlook',
      'Return via Scenic Forest Approach',
    ],
    terrain: 'Undulating estate mud roads, water-cut gradients, and grassy ridge shoulders',
    duration: 'Half-day expedition (route timings depend on trail conditions & forest clearance)',
    safetyNotes: [
      'Protected wildlife sanctuary zones require prior forest permission; routes stay strictly on authorized access roads.',
      'Not recommended during peak torrential downpours due to slippery clay gradients.',
    ],
    accessNotes:
      'Access near Nishani Motte is regulated by forest authorities; our trips strictly follow permitted public and authorized estate access tracks.',
    mapUrl: buildGoogleMapsSearchUrl('Nishani Motte Kodagu'),
    featured: true,
  },
  {
    id: 'safari-kote-abbi-falls',
    name: 'Kote Abbi Falls',
    slug: 'kote-abbi-falls',
    category: 'Waterfalls & Lakes',
    difficulty: 'Moderate',
    shortDescription:
      'Hidden misty cascade tucked along the Mandalpatti hill route, accessible via rugged 4x4 forest tracks.',
    description:
      'Tucked away beneath dense shola canopy near the Mandalpatti hills, Kote Abbi Falls (also known as Mukkodlu Waterfall) drops over dark mossy basalt steps into a tranquil forest stream—making it the natural companion stop on the Mandalpatti Jeep Safari trail.',
    location: 'Mukkodlu – Mandalpatti Route, Kodagu',
    heroImage: COORG_MEDIA.koteAbbiFalls,
    vehicleImage: COORG_MEDIA.orangeJeepTrailhead,
    vehicleName: 'Mahindra 4x4 Trail Jeep',
    imagePosition: 'center center',
    gallery: [
      COORG_MEDIA.koteAbbiFalls,
      COORG_MEDIA.orangeJeepTrailhead,
      COORG_MEDIA.mandalpattiMist,
    ],
    highlights: [
      'Secluded multi-tiered waterfall surrounded by unspoiled Western Ghats jungle',
      'Reached via steep estate dirt lanes suited exclusively for 4x4 vehicles',
      'Ideal mist-cooled cascade stop paired directly with Mandalpatti ridge',
    ],
    routeOverview: [
      'Mandalpatti Ridge Road Turnoff',
      'Mukkodlu Estate 4x4 Descent Track',
      'Short Forest Footpath to Kote Abbi Cascade',
      'Return Ascent to Main Trail',
    ],
    terrain: 'Narrow coffee-estate mud tracks, wet rock shelves, and shaded forest paths',
    duration: 'Approx. 1.5 – 2 hours (typically combined with Mandalpatti Jeep Safari)',
    safetyNotes: [
      'Rocks around the cascade basin are moss-covered and slippery; stay behind safe viewing ledges.',
      'Water flow peaks from June through November; exercise caution during heavy downpours.',
    ],
    accessNotes:
      'Located along rural Mukkodlu hill tracks near Mandalpatti; local 4x4 guidance ensures safe access and respectful estate passage.',
    mapUrl: buildGoogleMapsSearchUrl('Kote Abbi Falls Kodagu'),
    featured: true,
  },
  {
    id: 'safari-chappanda-kere',
    name: 'Chappanda Kere',
    slug: 'chappanda-kere',
    category: 'Waterfalls & Lakes',
    difficulty: 'Scenic Easy',
    shortDescription:
      'Serene misty highland lake surrounded by rolling emerald hills and coffee slopes along Trail 2.',
    description:
      'A tranquil highland waterbody cradled by green Kodagu hilltops and mist-wrapped estate ridges, Chappanda Kere offers calm mirror-like reflections at dawn and serves as the serene opening stop of our signature 4-point 4x4 safari circuit.',
    location: 'Chappanda Kere Highland Basin, Kodagu',
    heroImage: COORG_MEDIA.chappandaKere,
    vehicleImage: COORG_MEDIA.safari4x4Vehicle,
    vehicleName: '4x4 Safari Tourer',
    imagePosition: 'center center',
    gallery: [
      COORG_MEDIA.chappandaKere,
      COORG_MEDIA.safari4x4Vehicle,
      COORG_MEDIA.sunriseCoorg,
    ],
    highlights: [
      'Peaceful sunrise mist rising off calm highland waters',
      'Unobstructed hilltop reflection views far from city traffic',
      'First scenic waypoint on the 2nd Trail Jeep Safari circuit',
    ],
    routeOverview: [
      'Madikeri Morning Departure',
      'Backroad Coffee Estate Approach',
      'Chappanda Kere Lakeside Viewpoint',
      'Onward 4x4 Trail to Vanachalu Falls',
    ],
    terrain: 'Gravel lake bund approach, rolling estate bends, and mist-cooled hill tracks',
    duration: 'Approx. 1 hour stopover as part of Trail 2 circuit',
    safetyNotes: [
      'Enjoy the lake strictly from shoreline viewing banks; swimming is not permitted.',
      'Morning fog can reduce visibility along lake approach bends—stay with your 4x4 guide.',
    ],
    accessNotes:
      'Accessible via rural hill roads and 4x4 estate approaches; quiet mornings provide the clearest reflections and birdlife sightings.',
    mapUrl: buildGoogleMapsSearchUrl('Chappanda Kere Kodagu'),
    featured: false,
  },
  {
    id: 'safari-vanachalu-falls',
    name: 'Vanachalu Falls',
    slug: 'vanachalu-falls',
    category: 'Waterfalls & Lakes',
    difficulty: 'Moderate',
    shortDescription:
      'Lush rainforest cascade plunging into a crystal emerald pool tucked deep inside Kodagu backroads.',
    description:
      'Hidden beneath overarching tropical trees and wild ferns, Vanachalu Falls rewards off-road travelers with cool mountain spray and clear stepped cascades—forming the refreshing forest centerpiece of Trail 2 before climbing toward Nishani viewpoint.',
    location: 'Vanachalu Forest Corridor, Kodagu',
    heroImage: COORG_MEDIA.vanachaluFalls,
    vehicleImage: COORG_MEDIA.orangeJeepRidgeWide,
    vehicleName: 'Open-Top 4x4 Off-Road Jeep',
    imagePosition: 'center center',
    gallery: [
      COORG_MEDIA.vanachaluFalls,
      COORG_MEDIA.orangeJeepRidgeWide,
      COORG_MEDIA.waterfallExploration,
    ],
    highlights: [
      'Emerald natural plunge pool framed by ferns and mossy boulders',
      'Quiet off-the-beaten-path waterfall accessible by rugged 4x4 tracks',
      'Second scenic stop on our highlighted Trail 2 Jeep Safari route',
    ],
    routeOverview: [
      'Approach from Chappanda Kere Ridge',
      'Shaded Estate & Forest Jeep Track',
      'Vanachalu Falls Cascade Viewing Point',
      'Climb Toward Nishani Viewpoint',
    ],
    terrain: 'Forest mud ruts, stone stream crossings, and dappled jungle trails',
    duration: 'Approx. 1 – 1.5 hours within the Trail 2 circuit',
    safetyNotes: [
      'Wear sturdy footwear with good grip for damp boulders near the stream.',
      'Carry light rain protection during monsoon and post-monsoon months.',
    ],
    accessNotes:
      'Reached through rural forest-edge tracks requiring high-clearance 4x4 traction after rains.',
    mapUrl: buildGoogleMapsSearchUrl('Vanachalu Falls Kodagu'),
    featured: false,
  },
  {
    id: 'safari-glass-bridge-viewpoint',
    name: 'Glass Bridge Viewpoint',
    slug: 'glass-bridge-viewpoint',
    category: 'Glass Bridge & Viewpoints',
    difficulty: 'Scenic Easy',
    shortDescription:
      'Elevated transparent skywalk suspended above Kodagu’s forested valley—the grand finale of Trail 2.',
    description:
      'Step out onto Kodagu’s thrilling Glass Bridge Viewpoint overlooking sweeping emerald valleys and mist-laced Western Ghats slopes. Combining architectural skywalk views with rugged 4x4 ridge approaches, it delivers an unforgettable finale to our 2nd Trail Jeep Safari.',
    location: 'Madikeri Highland Skywalk Zone, Kodagu',
    heroImage: COORG_MEDIA.glassBridge,
    vehicleImage: COORG_MEDIA.safari4x4Vehicle,
    vehicleName: 'High-Clearance 4x4 Safari Jeep',
    imagePosition: 'center 45%',
    gallery: [
      COORG_MEDIA.glassBridge,
      COORG_MEDIA.safari4x4Vehicle,
      COORG_MEDIA.mountainViewpoints,
    ],
    highlights: [
      'Panoramic valley vistas beneath a transparent glass skywalk deck',
      'Dramatic mist and cloud-level views across Madikeri’s steep valleys',
      'Final highlight stop on the 2nd Trail Jeep Safari expedition',
    ],
    routeOverview: [
      'Descent Approach from Nishani Viewpoint',
      'Highland Ridge 4x4 Arrival',
      'Glass Bridge Skywalk & Valley Panorama',
      'Return Drop-Off in Madikeri',
    ],
    terrain: 'Steep hillside approach lanes and paved skywalk viewpoint plaza',
    duration: 'Approx. 1 hour viewpoint visit at the close of Trail 2',
    safetyNotes: [
      'Follow skywalk capacity limits and footwear covers provided at the deck.',
      'Entry tickets for the Glass Bridge Viewpoint are managed on-site.',
    ],
    accessNotes:
      'Operates during daylight hours; clear mornings and late afternoons offer the sharpest panoramic valley visibility.',
    mapUrl: buildGoogleMapsSearchUrl('Coorg Glass Bridge Madikeri Kodagu'),
    featured: true,
  },
];

export interface SafariTrailRoute {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  highlighted: boolean;
  duration: string;
  stops: {
    name: string;
    detail: string;
    image: string;
    slug: string;
  }[];
}

export const ON_THE_TRAIL_ROUTES: SafariTrailRoute[] = [
  {
    id: 'trail-1',
    badge: '1st Trail of Jeep Safari',
    title: 'Mandalpatti & Kote Abbi Falls Trail',
    subtitle:
      'A classic high-ridge 4x4 ascent climbing to cloud-draped Mandalpatti before winding down into the lush forest cascade at Kote Abbi Falls.',
    highlighted: false,
    duration: 'Half-Day 4x4 Mountain & Waterfall Loop',
    stops: [
      {
        name: 'Mandalpatti',
        detail: 'Steep red-laterite 4x4 climb to misty Pushpagiri ridge viewpoints.',
        image: COORG_MEDIA.orangeJeepRidgeWide,
        slug: 'mandalpatti-jeep-safari',
      },
      {
        name: 'Kote Abbi Falls',
        detail: 'Hidden tiered forest waterfall tucked along the Mukkodlu-Mandalpatti hills.',
        image: COORG_MEDIA.koteAbbiFalls,
        slug: 'kote-abbi-falls',
      },
    ],
  },
  {
    id: 'trail-2',
    badge: '2nd Trail of Jeep Safari · Signature Highlighted Route',
    title: 'Chappanda Kere, Vanachalu Falls, Nishani Viewpoint & Glass Bridge Viewpoint',
    subtitle:
      'Our flagship 4-stop Kodagu 4x4 expedition—journeying from misty highland lake reflections and emerald rainforest cascades up to Nishani’s rugged ridge and the Glass Bridge skywalk.',
    highlighted: true,
    duration: 'Full-Circuit 4-Stop 4x4 Adventure',
    stops: [
      {
        name: 'Chappanda Kere',
        detail: 'Calm misty highland lake framed by green hills at golden hour.',
        image: COORG_MEDIA.chappandaKere,
        slug: 'chappanda-kere',
      },
      {
        name: 'Vanachalu Falls',
        detail: 'Secluded multi-step rainforest cascade and emerald plunge pool.',
        image: COORG_MEDIA.vanachaluFalls,
        slug: 'vanachalu-falls',
      },
      {
        name: 'Nishani Viewpoint',
        detail: 'Rugged 4x4 foothills climb to sweeping Western Ghats ridge panoramas.',
        image: COORG_MEDIA.offroadConvoy,
        slug: 'nishani-hills-adventure',
      },
      {
        name: 'Glass Bridge Viewpoint',
        detail: 'Thrilling transparent skywalk suspended over Madikeri’s lush valley.',
        image: COORG_MEDIA.glassBridge,
        slug: 'glass-bridge-viewpoint',
      },
    ],
  },
];
