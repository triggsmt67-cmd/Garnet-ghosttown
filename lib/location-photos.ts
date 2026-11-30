export type LocationPhoto = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
};

// Member photos supplied in Gloria’s packet; approved for website use November 30, 2026.
export const locationPhotos: Record<string, LocationPhoto[]> = {
  "dahl-cabin": [
    {
      "src": "/images/visitor-photos/dahl-cabin-exterior.webp",
      "width": 1800,
      "height": 1350,
      "alt": "Log cabin with a green roof and covered porch, surrounded by patches of snow",
      "caption": "The Dahl Cabin surrounded by lingering snow."
    },
    {
      "src": "/images/visitor-photos/dahl-cabin-snowmen.webp",
      "width": 1800,
      "height": 1350,
      "alt": "Two snowmen in front of the Dahl Cabin’s log walls and covered porch",
      "caption": "Snowmen outside the Dahl Cabin."
    },
    {
      "src": "/images/visitor-photos/dahl-cabin-icicles.webp",
      "width": 1800,
      "height": 1350,
      "alt": "Long icicles hanging beside a window and porch at the Dahl Cabin",
      "caption": "Icicles along the Dahl Cabin’s roofline."
    }
  ],
  "honeymoon-cabin": [
    {
      "src": "/images/visitor-photos/honeymoon-cabin-winter.webp",
      "width": 1800,
      "height": 1350,
      "alt": "Front of the Honeymoon Cabin, showing its log walls and covered entrance in snow",
      "caption": "The Honeymoon Cabin in winter."
    }
  ],
  "warren-park": [
    {
      "src": "/images/visitor-photos/warren-park-swing.webp",
      "width": 1350,
      "height": 1800,
      "alt": "Wooden swing suspended between tall trees beside a clearing at Warren Park",
      "caption": "A wooden swing among the trees at Warren Park."
    },
    {
      "src": "/images/visitor-photos/warren-park-footbridge.webp",
      "width": 1350,
      "height": 1800,
      "alt": "Narrow wooden footbridge along a forest trail surrounded by green vegetation",
      "caption": "A footbridge along the Warren Park Trail."
    },
    {
      "src": "/images/visitor-photos/warren-park-trail-sign.webp",
      "width": 1350,
      "height": 1800,
      "alt": "Wooden signs pointing toward Warren Park Trail and back toward Garnet",
      "caption": "A sign marks the way to Warren Park."
    }
  ]
};
