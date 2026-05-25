import travel1 from "@/assets/travel-1.jpg";
import travel2 from "@/assets/travel-2.jpg";
import travel3 from "@/assets/travel-3.jpg";

export type CollectionRoute = {
  from: string;
  to: string;
  state: string;
  blurb: string;
  fromPrice: number;
};

export type Collection = {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  image: string;
  routes: CollectionRoute[];
};

export const COLLECTIONS: Record<string, Collection> = {
  "mountain-sunsets": {
    slug: "mountain-sunsets",
    title: "Mountain Sunsets",
    tagline: "Golden hour above the clouds",
    description: "Hand-picked overnight rides that arrive just in time for the pinkest skies in the hills.",
    image: travel1,
    routes: [
      { from: "Bangalore", to: "Ooty", state: "Tamil Nadu", blurb: "Doddabetta peak glow, tea-garden mornings", fromPrice: 749 },
      { from: "Ahmedabad", to: "Mount Abu", state: "Rajasthan", blurb: "Sunset Point over the Aravallis", fromPrice: 699 },
      { from: "Delhi", to: "Manali", state: "Himachal", blurb: "Solang valley dusk, Beas river views", fromPrice: 1199 },
      { from: "Delhi", to: "Nainital", state: "Uttarakhand", blurb: "Tiffin Top & Naina Peak panoramas", fromPrice: 899 },
      { from: "Chennai", to: "Kodaikanal", state: "Tamil Nadu", blurb: "Pillar Rocks at golden hour", fromPrice: 829 },
      { from: "Mumbai", to: "Mahabaleshwar", state: "Maharashtra", blurb: "Wilson Point sunsets over the Sahyadris", fromPrice: 649 },
    ],
  },
  "coastal-nights": {
    slug: "coastal-nights",
    title: "Coastal Nights",
    tagline: "Wake up to the sea",
    description: "Sleeper rides that drop you on the sand by sunrise. Salt air, neon shacks, and starlit shores.",
    image: travel2,
    routes: [
      { from: "Mumbai", to: "Goa", state: "Goa", blurb: "Anjuna nights, Palolem mornings", fromPrice: 999 },
      { from: "Bangalore", to: "Gokarna", state: "Karnataka", blurb: "Om Beach bonfires under stars", fromPrice: 749 },
      { from: "Kochi", to: "Varkala", state: "Kerala", blurb: "Cliff-side shacks above the Arabian Sea", fromPrice: 449 },
      { from: "Chennai", to: "Mahabalipuram", state: "Tamil Nadu", blurb: "Shore-temple silhouettes after dark", fromPrice: 299 },
      { from: "Hyderabad", to: "Vizag", state: "Andhra Pradesh", blurb: "RK Beach lights & Rushikonda dawn", fromPrice: 899 },
      { from: "Mumbai", to: "Alibaug", state: "Maharashtra", blurb: "Quiet beaches a ferry-hop away", fromPrice: 399 },
    ],
  },
  "tropical-dawns": {
    slug: "tropical-dawns",
    title: "Tropical Dawns",
    tagline: "Sunrise in the palms",
    description: "Short hops that land you among coconut groves, backwaters, and warm first light.",
    image: travel3,
    routes: [
      { from: "Chennai", to: "Pondicherry", state: "Puducherry", blurb: "Promenade sunrise, French Quarter cafés", fromPrice: 349 },
      { from: "Bangalore", to: "Coorg", state: "Karnataka", blurb: "Mist over coffee estates at dawn", fromPrice: 699 },
      { from: "Kochi", to: "Alleppey", state: "Kerala", blurb: "Backwater houseboats at first light", fromPrice: 299 },
      { from: "Bangalore", to: "Wayanad", state: "Kerala", blurb: "Banasura mist & spice-route mornings", fromPrice: 749 },
      { from: "Mumbai", to: "Tarkarli", state: "Maharashtra", blurb: "Crystal-clear lagoons at sunrise", fromPrice: 849 },
      { from: "Chennai", to: "Rameswaram", state: "Tamil Nadu", blurb: "Pamban bridge dawn over turquoise water", fromPrice: 599 },
    ],
  },
};

export const COLLECTION_LIST = Object.values(COLLECTIONS);
