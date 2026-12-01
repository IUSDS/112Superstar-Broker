/**
 * Gallery photography, in display order. `category` drives the two main filters
 * (Exterior / Interior); `room` drives the room-level filters below them.
 * `caption` is the on-card label; `alt` is the image description (rendered with
 * the brand alt prefix). `kingLayout` photos get the handover's brightness lift.
 */
export const GALLERY_GROUPS = [
  {
    category: 'exterior',
    label: 'Exterior',
    heading: 'Exterior spaces',
    groupLabel: 'Filter exterior spaces',
    rooms: [
      { id: 'aft', label: 'Aft deck' },
      { id: 'flybridge', label: 'Flybridge' },
      { id: 'sundeck', label: 'Sundeck' },
      { id: 'bow', label: 'Bow' },
    ],
  },
  {
    category: 'interior',
    label: 'Interior',
    heading: 'Interior spaces',
    groupLabel: 'Filter interior rooms',
    rooms: [
      { id: 'salon', label: 'Main salon' },
      { id: 'dining', label: 'Dining' },
      { id: 'master', label: 'Master stateroom' },
      { id: 'vip', label: 'VIP queen en suite' },
      { id: 'guest', label: 'Queen guest stateroom' },
      { id: 'convertible', label: 'Convertible stateroom' },
      { id: 'galley', label: 'Country galley' },
      { id: 'pilothouse', label: 'Pilothouse' },
      { id: 'dayhead', label: 'Day head' },
    ],
  },
]

export const GALLERY_PHOTOS = [
  { image: 'superstar-official-39', category: 'exterior', room: 'exterior', caption: 'Superstar — exterior profile', alt: 'Aerial exterior profile on turquoise water' },
  { image: 'superstar-img-1028', category: 'interior', room: 'master', caption: 'Master stateroom — king berth', alt: 'Master stateroom with king berth' },
  { image: 'superstar-img-1037', category: 'interior', room: 'vip', caption: 'VIP queen en suite — berth', alt: 'VIP queen en suite berth' },
  { image: 'superstar-img-1044', category: 'interior', room: 'guest', caption: 'Queen guest stateroom — berth', alt: 'Queen guest stateroom berth' },
  { image: 'superstar-img-1039', category: 'interior', room: 'convertible', caption: 'Convertible twin/king stateroom — twin configuration', alt: 'Convertible stateroom in twin configuration' },
  { image: 'superstar-official-6', category: 'interior', room: 'salon', caption: 'Main salon — lounge seating', alt: 'Main salon lounge seating' },
  { image: 'superstar-official-4', category: 'interior', room: 'dining', caption: 'Main salon — formal dining', alt: 'Formal dining table in the main salon' },
  { image: 'superstar-img-1018', category: 'interior', room: 'galley', caption: 'Country galley — kitchen and seating', alt: 'Country galley kitchen and seating' },
  { image: 'superstar-img-1008', category: 'exterior', room: 'flybridge', caption: 'Flybridge — bar and helm', alt: 'Flybridge bar and helm' },
  { image: 'superstar-img-3109', category: 'exterior', room: 'aft', caption: 'Aft deck — dining at sunset', alt: 'Aft deck dining at sunset' },
  { image: 'superstar-img-0990', category: 'interior', room: 'pilothouse', caption: 'Pilothouse — helm', alt: 'Pilothouse helm station' },
  { image: 'superstar-official-43', category: 'exterior', room: 'exterior', caption: 'Superstar — sunset profile', alt: 'Exterior profile at sunset' },
  { image: 'superstar-img-1030', category: 'interior', room: 'master', caption: 'Master stateroom — seating and berth', alt: 'Master stateroom seating and berth' },
  { image: 'superstar-img-1032', category: 'interior', room: 'master', caption: 'Master stateroom — en-suite vanity', alt: 'Master stateroom en-suite vanity' },
  { image: 'superstar-img-1033', category: 'interior', room: 'master', caption: 'Master stateroom — en-suite bath', alt: 'Master stateroom en-suite bath' },
  { image: 'superstar-img-1042', category: 'interior', room: 'vip', caption: 'VIP queen en suite — room view', alt: 'VIP queen en suite room view' },
  { image: 'superstar-img-1043', category: 'interior', room: 'vip', caption: 'VIP queen en suite — bathroom', alt: 'VIP queen en suite bathroom' },
  { image: 'superstar-img-1045', category: 'interior', room: 'guest', caption: 'Queen guest stateroom — room view', alt: 'Queen guest stateroom room view' },
  { image: 'superstar-img-1046', category: 'interior', room: 'guest', caption: 'Queen guest stateroom — en-suite bathroom', alt: 'Queen guest stateroom en-suite bathroom' },
  { image: 'superstar-img-1036', category: 'interior', room: 'convertible', caption: 'Convertible twin/king stateroom — alternate twin view', alt: 'Convertible stateroom, alternate twin view' },
  { image: 'superstar-img-1040', category: 'interior', room: 'convertible', caption: 'Convertible stateroom — king layout, side view', alt: 'Convertible stateroom in king layout, side view', kingLayout: true },
  { image: 'superstar-img-1038', category: 'interior', room: 'convertible', caption: 'Convertible stateroom — king layout, forward view', alt: 'Convertible stateroom in king layout, forward view', kingLayout: true },
  { image: 'superstar-img-1041', category: 'interior', room: 'convertible', caption: 'Convertible twin/king stateroom — en-suite bathroom', alt: 'Convertible stateroom en-suite bathroom' },
  { image: 'superstar-img-1023', category: 'interior', room: 'galley', caption: 'Country galley — dining nook', alt: 'Country galley dining nook' },
  { image: 'superstar-img-1027', category: 'interior', room: 'dayhead', caption: 'Day head — vanity', alt: 'Day head vanity' },
  { image: 'superstar-official-1', category: 'interior', room: 'salon', caption: 'Main salon — lounge and dining', alt: 'Main salon lounge and dining area' },
  { image: 'superstar-official-2', category: 'interior', room: 'dining', caption: 'Main salon — dining table', alt: 'Main salon dining table' },
  // Handover: card label reads "Flybridge — hot tub" while the viewer caption and
  // filter say Sundeck. Kept as supplied; confirm with the design team.
  { image: 'superstar-img-1001', category: 'exterior', room: 'sundeck', caption: 'Flybridge — hot tub', lightboxCaption: 'Sundeck — hot tub', alt: 'Hot tub on the upper deck' },
  { image: 'superstar-img-0992', category: 'interior', room: 'pilothouse', caption: 'Pilothouse — seating', alt: 'Pilothouse seating' },
  { image: 'superstar-official-42', category: 'exterior', room: 'bow', caption: 'Foredeck — sunpads', alt: 'Foredeck sunpads' },
  { image: 'superstar-official-44', category: 'exterior', room: 'flybridge', caption: 'Flybridge — sunset view', alt: 'Aerial view of the flybridge deck and hot tub with guests' },
]
