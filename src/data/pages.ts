export interface HotspotNote {
  label: string;
  title: string;
  note: string;
  positionClass: string;
  popoverPositionClass: string;
}

export interface MaterialSwatch {
  name: string;
  hex: string;
  role: string;
}

export interface ArchitecturalPage {
  id: number;
  indexLabel: string;
  navLabel: string;
  heading: string;
  subtitle: string;
  description: string;
  timestampRange: [number, number];
  timestampLabel: string;
  targetTime: number;
  layout:
    | 'bottom-left-hero'
    | 'left-glass-card'
    | 'right-asymmetric'
    | 'bottom-left-brass'
    | 'centered-statement'
    | 'bottom-left-palette'
    | 'centered-booking';
  specs?: string[];
  materialTags?: string[];
  hotspot?: HotspotNote;
  swatches?: MaterialSwatch[];
  highlightTitle?: string;
  highlightMetrics?: { label: string; value: string }[];
  specPill?: string[];
  ctaHeadline?: string;
  ctaSubtext?: string;
}

export const PAGES: ArchitecturalPage[] = [
  {
    id: 1,
    indexLabel: '01',
    navLabel: 'Lounge',
    heading: 'The Radial Lounge',
    subtitle: 'Concrete dome geometry meeting the desert horizon.',
    description:
      'A sculpted sunken living space anchored by a curved silhouette, designed to frame uninterrupted desert light and quiet acoustics.',
    timestampRange: [0, 5],
    timestampLabel: '00:00 – 00:05',
    targetTime: 2.2,
    layout: 'bottom-left-hero',
    specs: ['4,200 sq ft', 'Board-Formed Concrete', '360° Acoustic Dome'],
  },
  {
    id: 2,
    indexLabel: '02',
    navLabel: 'Threshold',
    heading: 'The Threshold',
    subtitle: 'Warm timber framing the sunken courtyard.',
    description:
      'Where raw desert minimalism softens. Hand-oiled walnut joinery and recessed LED coves guide movement seamlessly from interior to earth.',
    timestampRange: [6, 9],
    timestampLabel: '00:06 – 00:09',
    targetTime: 7.5,
    layout: 'left-glass-card',
    highlightTitle: 'Architectural Joinery',
    highlightMetrics: [
      { label: 'Timber Profile', value: 'Quarter-Sawn American Walnut' },
      { label: 'Illumination', value: '2700K Recessed Cove Linears' },
      { label: 'Transition', value: 'Zero-Threshold Terrazzo Sill' },
    ],
    hotspot: {
      label: 'Material Detail',
      title: 'Natural Walnut Cladding',
      note: 'Natural Walnut Cladding: Sustainably sourced, matte UV-sealed finish.',
      positionClass: 'top-[13%] right-16 sm:top-[38%] sm:left-[54%] sm:right-auto',
      popoverPositionClass: 'right-0 top-12 sm:left-12 sm:right-auto sm:top-1/2 sm:-translate-y-1/2',
    },
  },
  {
    id: 3,
    indexLabel: '03',
    navLabel: 'Canopy',
    heading: 'Sculpted Canopy',
    subtitle: 'Brutalist curves carved into the hillside.',
    description:
      'Fluid structural arches cast shifting geometric shadows across the courtyard floor as the sun tracks across the ridge.',
    timestampRange: [10, 15],
    timestampLabel: '00:10 – 00:15',
    targetTime: 12.5,
    layout: 'right-asymmetric',
    materialTags: [
      'Cast-in-Place Concrete',
      'Limewash Plaster',
      'Passive Thermal Cooling',
    ],
  },
  {
    id: 4,
    indexLabel: '04',
    navLabel: 'Grotto',
    heading: 'The Grotto Spa',
    subtitle: 'Natural boulder stone, mosaic tile, and living foliage.',
    description:
      'A private subterranean sanctuary carved directly against natural granite boulders, blending warm indirect steam lighting with mineral-rich stonework.',
    timestampRange: [16, 19],
    timestampLabel: '00:16 – 00:19',
    targetTime: 17.5,
    layout: 'bottom-left-brass',
    hotspot: {
      label: 'Structural Note',
      title: 'Raw Granite Integration',
      note: 'Raw Granite Integration: Existing hillside boulders preserved as structural walls.',
      positionClass: 'top-[15%] left-6 sm:top-[42%] sm:right-[24%] sm:left-auto',
      popoverPositionClass: 'left-0 top-12 sm:left-12 sm:top-1/2 sm:-translate-y-1/2',
    },
  },
  {
    id: 5,
    indexLabel: '05',
    navLabel: 'Valley',
    heading: 'Dusk Over the Valley',
    subtitle: 'Panoramic twilight from the roof ridges.',
    description:
      'As daylight recedes, hidden perimeter lighting traces the roofline while the horizon settles into deep amber and indigo.',
    timestampRange: [20, 25],
    timestampLabel: '00:20 – 00:25',
    targetTime: 22.5,
    layout: 'centered-statement',
    specPill: ['Elevation: 1,450 ft', '270° Unobstructed Horizon'],
  },
  {
    id: 6,
    indexLabel: '06',
    navLabel: 'Sanctuary',
    heading: 'Golden Hour Sanctuary',
    subtitle: 'Open skylights that hold the desert light.',
    description:
      'Deep apertures and recessed glazing pull late-afternoon warmth straight across travertine floors without harsh glare.',
    timestampRange: [26, 33],
    timestampLabel: '00:26 – 00:33',
    targetTime: 29.5,
    layout: 'bottom-left-palette',
    swatches: [
      { name: 'Obsidian', hex: '#0b0b0c', role: 'Shadowed Steel & Basalt' },
      { name: 'Warm Limestone', hex: '#e6dfd3', role: 'Honed Travertine & Lime' },
      { name: 'Brushed Brass', hex: '#d4a373', role: 'Hardware & Grazing Light' },
    ],
  },
  {
    id: 7,
    indexLabel: '07',
    navLabel: 'Infinity',
    heading: 'The Infinity Deck',
    subtitle: 'Cantilevered water and desert horizon.',
    description:
      'Schedule a private architectural tour of the mark2 residence.',
    timestampRange: [34, 40],
    timestampLabel: '00:34 – 00:40',
    targetTime: 37.5,
    layout: 'centered-booking',
    ctaHeadline: 'Walk it in person.',
    ctaSubtext: 'Schedule a private architectural tour of the mark2 residence.',
  },
];
