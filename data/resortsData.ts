export interface RoomType {
  id: string;
  name: string;
  tagline: string;
  capacity: string;
  size: string;
  pricePerNight: string;
  image: string;
  features: string[];
}

export interface Amenity {
  name: string;
  description: string;
  iconName: string;
}

export interface HouseRules {
  checkIn: string;
  checkOut: string;
  quietHours: string;
  poolTiming: string;
  additionalRules: string[];
}

export interface PropertyDetailsSection {
  title: string;
  intro?: string;
  items?: string[];
  subSections?: {
    title: string;
    items: string[];
  }[];
  paragraphs?: string[];
  closing?: string;
}

export interface PropertyDetails {
  overviewTitle?: string;
  intro: string;
  sections: PropertyDetailsSection[];
  closing?: string;
}

export interface Resort {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  badge: string;
  location: string;
  elevation: string;
  mapUrl?: string;
  startingPrice: string;
  baseOccupancy?: string;
  extraPersonCharge?: string;
  heroImage: string;
  gallery: string[];
  shortDescription: string;
  fullDescription: string;
  propertyDetails?: PropertyDetails;
  accentColor: string;
  amenities: Amenity[];
  rooms: RoomType[];
  diningHighlight: {
    eyebrow?: string;
    iconName?: "Sun" | "UtensilsCrossed";
    title: string;
    description: string;
    image: string;
    images?: string[];
    specialties: string[];
  };
  experiences: {
    title: string;
    description: string;
    image: string;
  }[];
  houseRules?: HouseRules;
  cancellationPolicy?: string;
}

export const RESORTS_DATA: Resort[] = [
  {
    id: "geo-greens",
    slug: "geo-greens",
    name: "Geo Greens",
    tagline: "Premium Three Bedroom Private Pool Villa in Wayanad",
    badge: "Private Pool Villa",
    location: "Wayanad, Kerala",
    elevation: "2,400 ft Above Sea Level",
    mapUrl: "https://maps.app.goo.gl/peumzYZgWprneHuA9?g_st=ic",
    startingPrice: "₹10,500",
    baseOccupancy: "8 Guests",
    extraPersonCharge: "Extra Guest ₹1,000 / head",
    heroImage: "/images/geo-greens/villa-exterior-day.jpg",
    gallery: [
      "/images/geo-greens/villa-exterior-day.jpg",
      "/images/geo-greens/living-lounge.jpg",
      "/images/geo-greens/bedroom-1.jpg",
      "/images/geo-greens/villa-exterior-night.jpg",
      "/images/geo-greens/dining-hall.jpg",
      "/images/geo-greens/living-room-lounge.jpg",
      "/images/geo-greens/tv-lounge-interior.jpg",
      "/images/geo-greens/kitchen.jpg",
      "/images/geo-greens/indoor-swing-recreation.jpg",
      "/images/geo-greens/bedroom-2.jpg",
      "/images/geo-greens/modern-bathroom.jpg",
      "/images/geo-greens/villa-pool-moonlight.jpg",
      "/images/geo-greens/pool-night-palms.jpg",
      "/images/geo-greens/pool-kids-area.jpg",
      "/images/geo-greens/terrace-games.jpg",
      "/images/geo-greens/carrom-zone.jpg"
    ],
    shortDescription:
      "Relax in our premium 3-bedroom villa, thoughtfully designed for families and small groups of friends seeking comfort, privacy, and convenience. Located in a quiet and peaceful area, the villa offers a calm stay while being easily accessible to major tourist attractions and the local town.",
    fullDescription:
      "Welcome the golden dawn as sunlight rises over the beautiful Western Ghats. Wake to birdsong at our private pool villa.\n\nOur spacious 3-bedroom villa has a private pool and essential amenities for families and friends to enjoy a peaceful holiday together. Surrounded by nature in a tranquil setting, it’s close to major tourist attractions and the local town.",
    propertyDetails: {
      intro:
        "This spacious 3-bedroom private villa is spread across 1 acre of exclusive land, offering complete privacy and a peaceful stay. Covering approximately 2,000 sq. ft., the property features a large open yard, ideal for families and small groups.",
      sections: [
        {
          title: "Villa Features:",
          items: [
            "3 Bedrooms (1 bedroom with AC)",
            "Comfortable living and dining areas",
            "Fully functional kitchen for basic cooking",
            "Large private open yard"
          ]
        },
        {
          title: "Private Swimming Pool:",
          items: [
            "Large 12m x 5m swimming pool",
            "Separate kids’ pool",
            "Gated private pool area",
            "Conveniently located right next to the villa for easy access",
            "Spacious poolside deck area",
            "Barbecue and campfire facilities available near the pool"
          ]
        }
      ],
      closing:
        "The property is located in a quiet area, with easy access to food delivery, groceries, daily essentials, and major tourist attractions."
    },
    accentColor: "#10b981",
    amenities: [
      {
        name: "Swimming Pool",
        description: "Exclusive private swimming pool for guest relaxation (8 AM – 10 PM)",
        iconName: "Waves"
      },
      {
        name: "Air Conditioning",
        description: "Full air conditioning installed across bedrooms and living spaces",
        iconName: "Wind"
      },
      {
        name: "Barbecue Grill",
        description: "Dedicated outdoor BBQ grill setup for evening cookouts",
        iconName: "Flame"
      },
      {
        name: "Kitchen",
        description: "Full private kitchen setup for self-catering and home cooking",
        iconName: "UtensilsCrossed"
      },
      {
        name: "Cooking Basics",
        description: "Pots, pans, oil, salt, pepper and essential kitchen cookware provided",
        iconName: "UtensilsCrossed"
      },
      {
        name: "Blender",
        description: "Kitchen blender available for fresh smoothies, juices and shakes",
        iconName: "UtensilsCrossed"
      },
      {
        name: "Dining Table",
        description: "Spacious indoor dining table for family meals and gatherings",
        iconName: "UtensilsCrossed"
      },
      {
        name: "Wifi",
        description: "Reliable high-speed wireless internet for workations and streaming",
        iconName: "Wifi"
      },
      {
        name: "Dedicated Workspace",
        description: "Comfortable desk setup and seating suited for remote working",
        iconName: "Laptop"
      },
      {
        name: "TV",
        description: "Large screen television in the living lounge for entertainment",
        iconName: "Tv"
      },
      {
        name: "Hot Water",
        description: "24/7 continuous hot water facility across all washrooms",
        iconName: "Bath"
      },
      {
        name: "Ceiling Fan",
        description: "High-efficiency cooling ceiling fans in all rooms",
        iconName: "Wind"
      },
      {
        name: "Clothing Storage",
        description: "Spacious wardrobes, closets and luggage storage in bedrooms",
        iconName: "CheckCircle2"
      },
      {
        name: "Crib",
        description: "Comfortable infant crib available for families traveling with babies",
        iconName: "Baby"
      },
      {
        name: "Fire Pit",
        description: "Open-air campfire pit for cozy starlit evenings on the lawn",
        iconName: "Flame"
      },
      {
        name: "Hammock",
        description: "Outdoor relaxation hammock set under tranquil garden shade",
        iconName: "Sun"
      },
      {
        name: "Free Parking on Premises",
        description: "Dedicated complimentary on-site private parking for multiple vehicles",
        iconName: "Car"
      }
    ],
    houseRules: {
      checkIn: "2:00 PM",
      checkOut: "11:00 AM",
      quietHours: "10:00 PM to 7:00 AM",
      poolTiming: "8:00 AM to 10:00 PM",
      additionalRules: [
        "Alcohol is strictly not allowed inside the swimming pool",
        "Smoking is strictly prohibited inside the villa bedrooms",
        "Please keep the premises clean and respect the serene neighborhood"
      ]
    },
    cancellationPolicy:
      "100% cancellation fee within 3 days of booking date. Free cancellation is permitted up to 3 days prior to your check-in date.",
    rooms: [
      {
        id: "master-pool-bedroom",
        name: "Master Pool-View Bedroom",
        tagline: "Air-conditioned master suite with private attached washroom & hot water",
        capacity: "2-3 Guests",
        size: "420 sq.ft",
        pricePerNight: "₹10,500",
        image: "/images/geo-greens/villa-exterior-night.jpg",
        features: ["King Size Bed", "Attached Modern Washroom", "24/7 Hot Water Shower", "Air Conditioning", "Lawn & Pool View"]
      },
      {
        id: "deluxe-family-bedroom",
        name: "Deluxe Family Bedroom",
        tagline: "Spacious air-conditioned room with private attached washroom",
        capacity: "2-3 Guests",
        size: "380 sq.ft",
        pricePerNight: "₹10,500",
        image: "/images/geo-greens/living-room-lounge.jpg",
        features: ["King Size Bed", "Attached Washroom", "Hot Water Facility", "Air Conditioning", "Wardrobe & Vanity"]
      },
      {
        id: "comfort-suite-bedroom",
        name: "Comfort Bedroom Suite",
        tagline: "Cozy bedroom with dedicated modern washroom and AC",
        capacity: "2-3 Guests",
        size: "360 sq.ft",
        pricePerNight: "₹10,500",
        image: "/images/geo-greens/indoor-swing-recreation.jpg",
        features: ["Queen Bed", "Dedicated Modern Washroom", "Hot Water Shower", "Air Conditioning", "Quiet Garden View"]
      }
    ],
    diningHighlight: {
      title: "Private Villa Kitchen & Dining",
      description:
        "Enjoy total culinary freedom with a fully equipped kitchen featuring cookware, refrigeration, and a spacious dining hall overlooking the open veranda.",
      image: "/images/geo-greens/dining-hall.jpg",
      images: [
        "/images/geo-greens/kitchen.jpg",
        "/images/geo-greens/dining-hall.jpg"
      ],
      specialties: ["Self Cooking", "Spacious Family Dining Hall", "Barbecue Setup Upon Request"]
    },
    experiences: [
      {
        title: "Private Poolside Relaxation",
        description: "Take refreshing dips under the open sky and unwind on the grassy lawn surrounding the private pool.",
        image: "/images/geo-greens/villa-exterior-night.jpg"
      },
      {
        title: "Indoor Recreation & Swing Evenings",
        description: "Bond over classic carrom board tournaments and relax on the suspended traditional wooden swing.",
        image: "/images/geo-greens/indoor-swing-recreation.jpg"
      }
    ]
  },
  {
    id: "whispering-woods",
    slug: "whispering-woods",
    name: "Crocolake Hut Resort",
    tagline: "Exclusive 4-Bedroom Private Pool Villa with Lake Views in 10-Acre Plantation",
    badge: "Lakeview 4-BHK Pool Villa",
    location: "Wayanad, Kerala",
    elevation: "2,800 ft Above Sea Level",
    mapUrl: "https://maps.app.goo.gl/vXFCHsJSPf5PS2zb9?g_st=ic",
    startingPrice: "₹18,000",
    baseOccupancy: "12 Guests",
    extraPersonCharge: "Extra Guest ₹1,000 / head",
    heroImage: "/images/whispering-woods/chalet-exterior.jpg",
    gallery: [
      "/images/whispering-woods/chalet-exterior.jpg",
      "/images/whispering-woods/glass-bedroom.jpg",
      "/images/whispering-woods/stone-pathway-villa.jpg",
      "/images/whispering-woods/two-story-residence.jpg",
      "/images/whispering-woods/lake-view.jpg",
      "/images/whispering-woods/outdoor-pool.jpg",
      "/images/whispering-woods/natural-rock-lawn.jpg",
      "/images/whispering-woods/open-air-dining.jpg",
      "/images/whispering-woods/patio-seating.jpg",
      "/images/whispering-woods/bedroom-1.jpg",
      "/images/whispering-woods/bedroom-2.jpg",
      "/images/whispering-woods/group-dorm-hall.jpg",
      "/images/whispering-woods/childrens-play-area.jpg",
      "/images/whispering-woods/boulder-forest-lawn.jpg",
      "/images/whispering-woods/bathroom.jpg"
    ],
    shortDescription:
      "Escape to an exclusive 4-bedroom private pool villa nestled within a serene 10-acre plantation in Wayanad. Wake up to breathtaking lake views from your private balcony, unwind in spacious interiors, and enjoy complete privacy surrounded by lush greenery. Perfect for families, friends, and celebrations, this is where luxury meets nature for an unforgettable getaway.",
    fullDescription:
      "No alarms. Just birdsong. 🌿\n\nOpen your eyes to a calm lake view, wrapped in one acre of greenery and flowers, with a private pool that's all yours.\n\nSplash away the afternoon, gather on the lawn in the evening, and lose track of time over long stories. No crowds, no noise, just you and your people.",
    propertyDetails: {
      overviewTitle: "Property Overview",
      intro:
        "Spread across approximately one acre of lush greenery, this private property is exclusively reserved for one group at a time, ensuring complete privacy throughout your stay. The property features a two-storey main villa and a standalone bedroom hut located right next to each other, along with a private swimming pool, kitchen, spacious dining area, and landscaped outdoor spaces. Ideal for families, groups of friends, and small private celebrations, the entire premises remain exclusively yours throughout your stay.",
      sections: [
        {
          title: "🛏️ Bedroom Layout",
          subSections: [
            {
              title: "Main Villa – Two Floors",
              items: [
                "Ground Floor: Two king-size bedrooms, each with an attached washroom, air conditioning, and a private lake-facing balcony.",
                "Upper Floor: One spacious dormitory-style bedroom with six single beds and two attached washrooms. This room is non-air-conditioned."
              ]
            },
            {
              title: "Standalone Bedroom Hut",
              items: [
                "A private bedroom hut located right next to the main villa.",
                "One king-size bed, attached washroom, air conditioning, and a private lake-facing balcony."
              ]
            }
          ],
          closing:
            "All four bedrooms offer private accommodation with beautiful views of the lake and surrounding greenery. The villa and hut are positioned close to each other, making it convenient for groups to stay together while enjoying comfortable private bedrooms."
        },
        {
          title: "Reception, Kitchen & Dining",
          intro: "A separate block near the entrance and parking area features:",
          items: [
            "Reception area for guest assistance.",
            "Kitchen.",
            "Spacious dining area.",
            "Indoor games and activity space."
          ],
          closing:
            "The property is accessible via a blacktop road, with convenient on-site parking near the entrance."
        },
        {
          title: "🏊‍♀️ Private Outdoor Swimming Pool",
          paragraphs: [
            "A private swimming pool is located in the outdoor area between the accommodation and reception block, providing easy access for all guests."
          ]
        },
        {
          title: "⛳️ Outdoor Spaces & Activities",
          intro:
            "Surrounded by trees, plants, and natural greenery, the property offers spacious outdoor areas featuring:",
          items: [
            "Covered outdoor gathering space.",
            "Natural rock-style seating area.",
            "Children’s play area with swings, a seesaw, and a slider.",
            "Spacious open lawn for outdoor activities.",
            "Stone pathways across the lawn for leisurely walks."
          ]
        },
        {
          title: "🍗 Poolside Barbecue & Campfire",
          paragraphs: [
            "The poolside outdoor area features a dedicated barbecue grill setup, campfire arrangements, and space for evening gatherings.",
            "Barbecue and campfire facilities are available on request at an additional charge and should be booked in advance, subject to availability."
          ]
        },
        {
          title: "🥳 Celebrations & Private Functions",
          paragraphs: [
            "The property is suitable for birthday celebrations, haldi functions, wedding anniversaries, and small family gatherings. Decorations and event arrangements are available at an additional charge, subject to advance booking and confirmation."
          ]
        },
        {
          title: "👥 Guest Capacity & Property Highlights",
          items: [
            "Property size: Approximately 1 acre.",
            "Accommodation area: Approximately 2,000 sq. ft.",
            "Bedrooms: 4 private bedrooms.",
            "Standard sleeping capacity: 12 guests.",
            "Larger groups: Up to approximately 23 guests with additional beds, subject to confirmation.",
            "Air conditioning: Available in all three ground-floor bedrooms.",
            "Non-AC accommodation: Upper-floor dormitory.",
            "Facilities: Private swimming pool, dining area, reception, parking, indoor games, children’s play area, lawn, barbecue, and campfire."
          ]
        }
      ]
    },
    accentColor: "#10b981",
    amenities: [
      {
        name: "Swimming Pool",
        description: "Exclusive private swimming pool with plantation & lake views (8 AM – 10 PM)",
        iconName: "Waves"
      },
      {
        name: "Air Conditioning",
        description: "Full air conditioning installed across bedrooms and living spaces",
        iconName: "Wind"
      },
      {
        name: "Barbecue Grill",
        description: "Outdoor BBQ grill setup for evening cookouts by the lake",
        iconName: "Flame"
      },
      {
        name: "Kitchen",
        description: "Fully equipped private kitchen with refrigerator and appliances",
        iconName: "UtensilsCrossed"
      },
      {
        name: "Cooking Basics",
        description: "Pots, pans, oil, salt, pepper and essential kitchen cookware provided",
        iconName: "UtensilsCrossed"
      },
      {
        name: "Blender",
        description: "Kitchen blender available for fresh smoothies, juices and shakes",
        iconName: "UtensilsCrossed"
      },
      {
        name: "Dining Table",
        description: "Spacious indoor dining table for family meals and group gatherings",
        iconName: "UtensilsCrossed"
      },
      {
        name: "Wifi",
        description: "Reliable high-speed wireless internet throughout the estate",
        iconName: "Wifi"
      },
      {
        name: "Dedicated Workspace",
        description: "Comfortable desk setup and seating suited for remote work",
        iconName: "Laptop"
      },
      {
        name: "TV",
        description: "Large screen television in the living lounge for entertainment",
        iconName: "Tv"
      },
      {
        name: "Hot Water",
        description: "24/7 continuous hot water facility across all washrooms",
        iconName: "Bath"
      },
      {
        name: "Ceiling Fan",
        description: "High-efficiency cooling ceiling fans in all bedrooms and halls",
        iconName: "Wind"
      },
      {
        name: "Clothing Storage",
        description: "Spacious wardrobes, closets and luggage storage in all bedrooms",
        iconName: "CheckCircle2"
      },
      {
        name: "Crib",
        description: "Comfortable infant crib available upon request for families with babies",
        iconName: "Baby"
      },
      {
        name: "Fire Pit",
        description: "Open-air campfire pit for cozy starlit evenings on the lawn",
        iconName: "Flame"
      },
      {
        name: "Hammock",
        description: "Outdoor relaxation hammock set under tranquil plantation shade",
        iconName: "Sun"
      },
      {
        name: "Kids Play Area",
        description: "Dedicated outdoor kids play area with swings and open green lawn",
        iconName: "Gamepad2"
      },
      {
        name: "Free Parking on Premises",
        description: "Dedicated complimentary on-site private parking for multiple vehicles",
        iconName: "Car"
      }
    ],
    rooms: [
      {
        id: "elevated-glass-chalet",
        name: "Lakeview Master Suite",
        tagline: "Spacious master suite with panoramic lake balcony and luxury ensuite",
        capacity: "2-3 Guests",
        size: "650 sq.ft",
        pricePerNight: "₹18,000",
        image: "/images/whispering-woods/glass-bedroom.jpg",
        features: ["King Bed", "Private Lake Balcony", "Air Conditioning", "Hot Water Shower", "Walk-in Wardrobe"]
      },
      {
        id: "estate-two-story-villa",
        name: "Plantation Family Suite",
        tagline: "Generous family room overlooking the green coffee groves and pool",
        capacity: "4 Guests",
        size: "800 sq.ft",
        pricePerNight: "₹18,000",
        image: "/images/whispering-woods/two-story-residence.jpg",
        features: ["2 Queen Beds", "Garden Sit-out", "Private Living Area", "Tea Station", "Attached Washroom"]
      }
    ],
    diningHighlight: {
      eyebrow: "Space to Relax. Room to Play.",
      iconName: "Sun",
      title: "Outdoor Living & Leisure",
      description:
        "Enjoy open-air dining, unwind at the natural rock seating, relax on the lush green lawn, or let the little ones have fun at the dedicated children’s play area.",
      image: "/images/whispering-woods/natural-rock-lawn.jpg",
      images: [
        "/images/whispering-woods/open-air-dining.jpg",
        "/images/whispering-woods/childrens-play-area.jpg",
        "/images/whispering-woods/natural-rock-lawn.jpg",
        "/images/whispering-woods/outdoor-pool.jpg"
      ],
      specialties: [
        "Open-Air Dining",
        "Natural Rock Seating",
        "Green Lawn",
        "Children’s Play Area"
      ]
    },
    experiences: [
      {
        title: "Private Lake Walks & Plantation Trails",
        description: "Scenic morning walks along the lake shore and guided exploration of the 10-acre estate.",
        image: "/images/whispering-woods/chalet-exterior.jpg"
      },
      {
        title: "Campfire Barbecue by the Lake",
        description: "Private acoustic evening with glowing embers under starlit Wayanad skies.",
        image: "/images/whispering-woods/boulder-forest-lawn.jpg"
      }
    ],
    houseRules: {
      checkIn: "2:00 PM",
      checkOut: "11:00 AM",
      quietHours: "10:00 PM to 7:00 AM",
      poolTiming: "8:00 AM to 10:00 PM",
      additionalRules: [
        "Alcohol is strictly not allowed inside the swimming pool",
        "Smoking is strictly prohibited inside the villa bedrooms",
        "Please respect the tranquil plantation environment and quiet hours"
      ]
    },
    cancellationPolicy:
      "100% cancellation fee within 3 days of booking date. Free cancellation is permitted up to 3 days prior to your check-in date."
  }
];

export const WAYANAD_HIGHLIGHTS = [
  {
    title: "Chembra Peak Heart Lake",
    distance: "12 km from Stays",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80",
    description: "Famous mist-clad summit with a natural heart-shaped lake halfway to the top."
  },
  {
    title: "Banasura Sagar Dam",
    distance: "24 km from Stays",
    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80",
    description: "The largest earthen dam in India with speedboating amidst floating mountain islands."
  },
  {
    title: "Edakkal Cave Carvings",
    distance: "22 km from Stays",
    image: "https://images.unsplash.com/photo-1518457607834-6e8d80c183c5?auto=format&fit=crop&w=800&q=80",
    description: "Prehistoric rock shelters with 6,000-year-old petroglyphs and panoramic valley views."
  },
  {
    title: "Soochipara Waterfalls",
    distance: "10 km from Stays",
    image: "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=800&q=80",
    description: "Spectacular three-tiered cascade surrounded by dense deciduous and evergreen forests."
  }
];

export const TESTIMONIALS = [
  {
    name: "Arjun & Priyanka Sharma",
    stayedAt: "Wildvill Geo Greens",
    date: "February 2026",
    quote: "Geo Greens was unbelievable! Having the entire 3-bedroom villa with private swimming pool, equipped kitchen, and AC made our family holiday in Wayanad pure relaxation. The indoor swing was a huge favorite!",
    rating: 5
  },
  {
    name: "Dr. Vikram & Sneha Nair",
    stayedAt: "Wildvill Whispering Woods",
    date: "January 2026",
    quote: "Staying in the cantilevered glass chalet among the ancient trees and granite boulders was pure serenity. The attentive private butler service and starlit barbecue made our anniversary extraordinary.",
    rating: 5
  },
  {
    name: "Karan & Ananya Verma",
    stayedAt: "Wildvill Whispering Woods",
    date: "March 2026",
    quote: "The elevated glass chalet among the ancient trees felt like living in a luxury treehouse with five-star service. Walking through the stone paths with mist rolling in was utterly peaceful.",
    rating: 5
  }
];

