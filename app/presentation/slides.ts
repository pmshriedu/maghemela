export type SlideLayoutType =
  | "hero"
  | "two-column"
  | "full-bg"
  | "carousel"
  | "icon-grid"
  | "timeline"
  | "budget"
  | "gallery"
  | "youtube"
  | "logo-showcase"
  | "influencers";

export interface SlideData {
  id: number;
  type: SlideLayoutType;
  title: string;
  subtitle?: string;
  bgImage?: string;
  overlay?: boolean;
  content?: {
    bullets?: string[];
    cards?: Array<{
      title: string;
      description: string;
      icon?: string;
    }>;
    timeline?: Array<{
      year: string;
      event: string;
    }>;
    budget?: Array<{
      category: string;
      percentage: number;
      color: string;
    }>;
    zones?: Array<{
      name: string;
      description: string;
    }>;
    columns?: {
      left: string[];
      right: string[];
    };
    dimensions?: Array<{
      title: string;
      description: string;
      icon: string;
    }>;
    images?: Array<{
      src: string;
      title?: string;
      description?: string;
    }>;
    youtubeLinks?: Array<{
      url: string;
      title: string;
      thumbnail?: string;
    }>;
    influencers?: Array<{
      name: string;
      followers: string;
      platform: string;
      avatar?: string;
    }>;
    logoSrc?: string;
  };
  animation?: "fade" | "zoom" | "slide" | "stagger";
  confetti?: boolean;
}

export const slides: SlideData[] = [
  {
    id: 1,
    type: "hero",
    title: "Jorethang Maghey Sankranti Mela — 2026",
    subtitle: "A Legacy of 71 Glorious Years",
    bgImage: "/slides/hero-bg.jpg",
    overlay: true,
    content: {
      bullets: ["January 14–21, 2026", "Jorethang, Sikkim"],
    },
    animation: "fade",
    confetti: true,
  },
  {
    id: 2,
    type: "icon-grid",
    title: "Festival at a Glance",
    subtitle: "Executive Summary",
    animation: "stagger",
    content: {
      cards: [
        {
          title: "71 Years",
          description: "Of cultural excellence",
          icon: "🎭",
        },
        {
          title: "India's Longest",
          description: "Running integrated cultural fair",
          icon: "🏛️",
        },
        {
          title: "13 Dimensions",
          description: "Including new Art & Literature by IPR Dept",
          icon: "🎨",
        },
        {
          title: "Northeast's Grandest",
          description: "Annual festival",
          icon: "🌟",
        },
      ],
    },
  },
  {
    id: 3,
    type: "logo-showcase",
    title: "Official Festival Logo",
    subtitle: "Maghey Sankranti Mela 2026",
    animation: "zoom",
    content: {
      logoSrc: "/slides/maghe-mela-logo.jpg",
    },
  },
  {
    id: 4,
    type: "full-bg",
    title: "Official Logo Launch",
    subtitle: "Launched by Honorable Chief Minister",
    bgImage: "/slides/logo-launch-hcm.jpg",
    overlay: true,
    animation: "fade",
  },
  {
    id: 5,
    type: "full-bg",
    title: "Maghey Sankranti Mela 2026",
    subtitle: "Proposed Zone Mapping",
    bgImage: "/slides/zone-mapping.jpg",
    overlay: true,
    animation: "fade",
    content: {
      bullets: [
        "Strategic zone allocation for optimal visitor experience",
        "Comprehensive facility mapping",
        "Enhanced accessibility and navigation",
      ],
    },
  },
  {
    id: 6,
    type: "gallery",
    title: "Mela/Festival Evolution",
    subtitle: "71 Years of Growth and Transformation",
    animation: "slide",
    content: {
      images: [
        { src: "/slides/evolution-1955.jpg" },
        { src: "/slides/evolution-1960.jpg" },
        { src: "/slides/evolution-1970.jpg" },
        { src: "/slides/evolution-1980.jpg" },
        { src: "/slides/evolution-1990.jpg" },
        { src: "/slides/evolution-2000.jpg" },
        { src: "/slides/evolution-2010.jpg" },
        { src: "/slides/evolution-2020.jpg" },
        { src: "/slides/evolution-2026.jpg" },
        { src: "/slides/evolution-heritage.jpg" },
        { src: "/slides/evolution-culture.jpg" },
        { src: "/slides/evolution-future.jpg" },
      ],
    },
  },
  {
    id: 7,
    type: "timeline",
    title: "From Modest Beginnings to a Cultural Phenomenon",
    subtitle: "History & Evolution",
    animation: "slide",
    content: {
      timeline: [
        {
          year: "1955",
          event: "Started as a small agricultural fair",
        },
        {
          year: "1970–1990",
          event: "Expanded into cultural + commercial fair",
        },
        {
          year: "2000–2020",
          event: "Multidimensional festival with tourism integration",
        },
        {
          year: "2026",
          event: "71st edition — international promotion, digital experience",
        },
      ],
    },
  },
  {
    id: 8,
    type: "icon-grid",
    title: "10 Distinguishing Factors",
    subtitle: "Why Northeast's Grandest Festival?",
    animation: "stagger",
    content: {
      cards: [
        {
          title: "71-year Heritage",
          description: "Rich cultural legacy",
          icon: "🏛️",
        },
        {
          title: "13 Dimensions",
          description: "Comprehensive festival scope",
          icon: "🎪",
        },
        {
          title: "Government Backing",
          description: "Supported by Government of Sikkim",
          icon: "🏛️",
        },
        {
          title: "International Participation",
          description: "Global cultural & trade presence",
          icon: "🌍",
        },
        {
          title: "AIFF Recognition",
          description: "Official sports events",
          icon: "⚽",
        },
        {
          title: "Massive Turnout",
          description: "Domestic & tourist attraction",
          icon: "👥",
        },
        {
          title: "Sacred Confluence",
          description: "Spiritual significance",
          icon: "🙏",
        },
        {
          title: "Empowerment Programs",
          description: "Women & youth focused",
          icon: "💪",
        },
      ],
    },
  },
  {
    id: 9,
    type: "icon-grid",
    title: "A Truly Integrated Mega-Festival",
    subtitle: "The 13 Dimensions of the Mela",
    animation: "stagger",
    content: {
      dimensions: [
        {
          title: "Spiritual",
          description: "Rituals, Sandhya Aarti, pujas",
          icon: "🙏",
        },
        {
          title: "Culture & Heritage",
          description: "Folk, dance, orchestra",
          icon: "🎭",
        },
        {
          title: "Agriculture",
          description: "Local produce, agri fairs",
          icon: "🌾",
        },
        {
          title: "Tourism",
          description: "Scenic attractions & homestays",
          icon: "🏔️",
        },
        {
          title: "Entrepreneurship",
          description: "Stalls, brands, MSMEs",
          icon: "💼",
        },
        {
          title: "Women Empowerment",
          description: "SARAS / SHG booths",
          icon: "👩‍💼",
        },
        { title: "Sports", description: "CM Gold Cup, athletics", icon: "⚽" },
        {
          title: "Adventure",
          description: "River camps, trekking",
          icon: "🏕️",
        },
        {
          title: "Food & Cuisines",
          description: "Regional delicacies",
          icon: "🍜",
        },
        {
          title: "Commercial",
          description: "Local businesses & sales",
          icon: "🛍️",
        },
        {
          title: "Entertainment",
          description: "Music, youth shows",
          icon: "🎵",
        },
        {
          title: "24/7 Operations",
          description: "Security, health, logistics",
          icon: "🕰️",
        },
        {
          title: "Art & Literature",
          description: "IPR Dept. curated programs",
          icon: "📚",
        },
      ],
    },
  },
  {
    id: 10,
    type: "icon-grid",
    title: "What's New This Year?",
    subtitle: "New Attractions for 2026",
    animation: "zoom",
    content: {
      cards: [
        {
          title: "Sandhya Aarti",
          description: "Daily spiritual highlight at confluence",
          icon: "🕯️",
        },
        {
          title: "11th CM Gold Cup",
          description: "Premier AIFF football event",
          icon: "🏆",
        },
        {
          title: "Investors Meet",
          description: "Business & networking opportunities",
          icon: "🤝",
        },
        {
          title: "River Rangeet Camp",
          description: "Adventure tourism zone",
          icon: "🏕️",
        },
        {
          title: "Enhanced SARAS Zone",
          description: "National SHG showcase",
          icon: "🛍️",
        },
        {
          title: "Bangey Bazar 2.0",
          description: "Youth marketplace",
          icon: "🛒",
        },
      ],
    },
  },
  {
    id: 11,
    type: "gallery",
    title: "Highlights 2025",
    subtitle: "Memorable Moments from Last Year",
    animation: "stagger",
    content: {
      images: [
        { src: "/slides/highlights-2025-1.jpg" },
        { src: "/slides/highlights-2025-2.jpg" },
        { src: "/slides/highlights-2025-3.jpg" },
        { src: "/slides/highlights-2025-4.jpg" },
        { src: "/slides/highlights-2025-5.jpg" },
        { src: "/slides/highlights-2025-6.jpg" },
        { src: "/slides/highlights-2025-7.jpg" },
        { src: "/slides/highlights-2025-8.jpg" },
        { src: "/slides/highlights-2025-9.jpg" },
        { src: "/slides/highlights-2025-10.jpg" },
        { src: "/slides/highlights-2025-11.jpg" },
        { src: "/slides/highlights-2025-12.jpg" },
        { src: "/slides/highlights-2025-13.jpg" },
        { src: "/slides/highlights-2025-14.jpg" },
      ],
    },
  },
  {
    id: 12,
    type: "icon-grid",
    title: "Maghey Sankranti Mela - For Whom?",
    subtitle: "A Festival for Every Generation",
    animation: "stagger",
    content: {
      cards: [
        {
          title: "Senior Citizens",
          description: "Cultural heritage & traditions",
          icon: "👴",
        },
        {
          title: "Teens",
          description: "Music, sports & entertainment",
          icon: "👦",
        },
        {
          title: "Children",
          description: "Fun activities & learning",
          icon: "👶",
        },
        {
          title: "Sports Lovers",
          description: "Football & athletic events",
          icon: "⚽",
        },
        {
          title: "Artists & Musicians",
          description: "Performance platforms",
          icon: "🎨",
        },
        {
          title: "Local Entrepreneurs",
          description: "Business opportunities",
          icon: "💼",
        },
        { title: "Farmers", description: "Agricultural showcase", icon: "🚜" },
        {
          title: "Departments",
          description: "Government participation",
          icon: "🏛️",
        },
        {
          title: "Business Fraternity",
          description: "Trade & networking",
          icon: "🤝",
        },
        { title: "Tourists", description: "Cultural experience", icon: "📷" },
        {
          title: "Intellectuals",
          description: "Art & literature programs",
          icon: "📚",
        },
        {
          title: "Governments",
          description: "Policy & development",
          icon: "🏛️",
        },
      ],
    },
  },
  {
    id: 13,
    type: "full-bg",
    title: "Festival Layout",
    subtitle: "Venues & Zones Overview",
    bgImage: "/slides/venue-map.jpg",
    overlay: true,
    animation: "fade",
    content: {
      zones: [
        { name: "Main Ground", description: "Central festival area" },
        { name: "Stadium Area", description: "Sports events" },
        { name: "Riverside Zone", description: "Cultural performances" },
        { name: "River Rangeet Camp", description: "Adventure activities" },
        { name: "SARAS Market", description: "SHG products" },
        { name: "Bangey Bazar", description: "Youth marketplace" },
        { name: "Cultural Stage", description: "Performances & events" },
        { name: "Medical Units", description: "Emergency services" },
      ],
    },
  },
  {
    id: 14,
    type: "gallery",
    title: "Accommodation Facilities",
    subtitle:
      "Hotels, Homestays, Bed & Breakfast, Service Apartments & Holiday Homes",
    animation: "slide",
    content: {
      images: [
        { src: "/slides/accommodation-hotels.jpg" },
        { src: "/slides/accommodation-homestays.jpg" },
        { src: "/slides/accommodation-bnb.jpg" },
        { src: "/slides/accommodation-apartments.jpg" },
        { src: "/slides/accommodation-holiday.jpg" },
        { src: "/slides/accommodation-resorts.jpg" },
        { src: "/slides/accommodation-luxury.jpg" },
        { src: "/slides/accommodation-budget.jpg" },
        { src: "/slides/accommodation-cottages.jpg" },
        { src: "/slides/accommodation-villas.jpg" },
        { src: "/slides/accommodation-guesthouses.jpg" },
        { src: "/slides/accommodation-lodges.jpg" },
        { src: "/slides/accommodation-camps.jpg" },
        { src: "/slides/accommodation-eco.jpg" },
      ],
    },
  },
  {
    id: 15,
    type: "gallery",
    title: "Rooms in Homestays & Hotels",
    subtitle: "Comfort & Hospitality Redefined",
    animation: "zoom",
    content: {
      images: [
        { src: "/slides/rooms-deluxe.jpg" },
        { src: "/slides/rooms-traditional.jpg" },
        { src: "/slides/rooms-family.jpg" },
        { src: "/slides/rooms-budget.jpg" },
        { src: "/slides/rooms-luxury.jpg" },
        { src: "/slides/rooms-standard.jpg" },
        { src: "/slides/rooms-premium.jpg" },
        { src: "/slides/rooms-eco.jpg" },
        { src: "/slides/rooms-suite.jpg" },
        { src: "/slides/rooms-mountain-view.jpg" },
        { src: "/slides/rooms-river-view.jpg" },
        { src: "/slides/rooms-garden-view.jpg" },
        { src: "/slides/rooms-heritage.jpg" },
        { src: "/slides/rooms-modern.jpg" },
      ],
    },
  },
  {
    id: 16,
    type: "youtube",
    title: "Festival Video Gallery",
    subtitle: "Experience the Magic Through Videos",
    animation: "stagger",
    content: {
      youtubeLinks: [
        {
          url: "https://youtu.be/Gd1okK9O7H8?si=ubqUNkx3HJBp1Dtu",
          title: "Maghey Sankranti Mela Highlights",
          thumbnail: "/slides/video-thumb-1.jpg",
        },
        {
          url: "https://youtu.be/VKHIuYU948A?si=EvT9MlG7ROgdwb5U",
          title: "Cultural Performances 2025",
          thumbnail: "/slides/video-thumb-2.jpg",
        },
        {
          url: "https://youtube.com/shorts/zoYJzWjrKx0?si=my439sYtMmrgYb3_",
          title: "Festival Short Clips",
          thumbnail: "/slides/video-thumb-3.jpg",
        },
        {
          url: "https://youtube.com/shorts/ispvtG3CU3k?si=HrnWyxIA002C9RER",
          title: "Adventure Activities",
          thumbnail: "/slides/video-thumb-4.jpg",
        },
        {
          url: "https://youtu.be/naV6EeXMnWw?si=Rrv942HQlzLOgL3j",
          title: "Food & Culture",
          thumbnail: "/slides/video-thumb-5.jpg",
        },
        {
          url: "https://youtu.be/5BIAb8tl5m0?si=jjEE8Uu2EfdF9wpa",
          title: "Tourism Promotion",
          thumbnail: "/slides/video-thumb-6.jpg",
        },
        {
          url: "https://youtu.be/i09ytesdJeA?si=-uJpOfBE0E4Clhsu",
          title: "Festival Documentary",
          thumbnail: "/slides/video-thumb-7.jpg",
        },
      ],
    },
  },
  {
    id: 17,
    type: "influencers",
    title: "Social Media Outreach",
    subtitle: "Top 10 Instagram Influencers in India",
    animation: "stagger",
    content: {
      influencers: [
        { name: "Virat Kohli", followers: "274M", platform: "Instagram" },
        { name: "Shraddha Kapoor", followers: "94M", platform: "Instagram" },
        { name: "Priyanka Chopra", followers: "92.6M", platform: "Instagram" },
        { name: "Narendra Modi", followers: "92.4M", platform: "Instagram" },
        { name: "Alia Bhatt", followers: "86.2M", platform: "Instagram" },
        { name: "Katrina Kaif", followers: "80.4M", platform: "Instagram" },
        { name: "Deepika Padukone", followers: "80.4M", platform: "Instagram" },
        { name: "Neha Kakkar", followers: "78.4M", platform: "Instagram" },
        { name: "Urvashi Rautela", followers: "72.6M", platform: "Instagram" },
        {
          name: "Jacqueline Fernandez",
          followers: "71.1M",
          platform: "Instagram",
        },
      ],
    },
  },
  {
    id: 18,
    type: "two-column",
    title: "Partnership Strategy with Associations",
    subtitle: "Travel Trade Linkages & Custom Tour Packages",
    animation: "slide",
    content: {
      columns: {
        left: [
          "Travel Agent Partnerships",
          "Tourism Board Collaborations",
          "Hotel Association Tie-ups",
          "Transport Provider Networks",
          "Adventure Tourism Operators",
        ],
        right: [
          "Customized Festival Packages",
          "Cultural Immersion Tours",
          "Adventure + Festival Combos",
          "Heritage Trail Experiences",
          "Wellness & Festival Retreats",
        ],
      },
    },
  },
  {
    id: 19,
    type: "icon-grid",
    title: "Digital Festival Experience",
    subtitle: "Modern Technology Meets Traditional Culture",
    animation: "zoom",
    content: {
      cards: [
        {
          title: "Live Streaming",
          description: "Real-time event broadcasting",
          icon: "📱",
        },
        {
          title: "Smart Navigation",
          description: "Interactive festival maps",
          icon: "🗺️",
        },
        {
          title: "Digital Tickets",
          description: "Easy booking & access",
          icon: "🎫",
        },
        {
          title: "Social Integration",
          description: "Share your experience",
          icon: "📸",
        },
        {
          title: "Multi-language",
          description: "English & Nepali support",
          icon: "🌐",
        },
        {
          title: "Event Alerts",
          description: "Never miss an event",
          icon: "🔔",
        },
      ],
    },
  },
  {
    id: 20,
    type: "icon-grid",
    title: "For a Cleaner, Greener Festival",
    subtitle: "Sustainability Initiatives",
    animation: "stagger",
    content: {
      cards: [
        {
          title: "Zero Plastic",
          description: "Plastic-free festival zone",
          icon: "♻️",
        },
        {
          title: "Waste Segregation",
          description: "Organized waste management",
          icon: "🗂️",
        },
        {
          title: "River Conservation",
          description: "Protect our water sources",
          icon: "💧",
        },
        {
          title: "Local Produce",
          description: "Support local farmers",
          icon: "🌱",
        },
        {
          title: "Eco Materials",
          description: "Sustainable infrastructure",
          icon: "🏗️",
        },
      ],
    },
  },
  {
    id: 21,
    type: "budget",
    title: "Festival Budget Breakdown",
    animation: "stagger",
    content: {
      budget: [
        { category: "Infrastructure", percentage: 35, color: "bg-blue-500" },
        {
          category: "Events & Cultural Programs",
          percentage: 25,
          color: "bg-green-500",
        },
        {
          category: "Marketing & Promotion",
          percentage: 20,
          color: "bg-yellow-500",
        },
        { category: "Logistics", percentage: 10, color: "bg-purple-500" },
        { category: "Contingency", percentage: 10, color: "bg-red-500" },
      ],
    },
  },
  {
    id: 22,
    type: "timeline",
    title: "Festival Preparation Timeline",
    subtitle: "Gantt Timeline",
    animation: "slide",
    content: {
      timeline: [
        { year: "Oct 2025", event: "Planning & committee formation" },
        { year: "Nov 2025", event: "Vendor enrollment & permissions" },
        { year: "Dec 2025", event: "Promotion & press campaigns" },
        { year: "Jan 1–10", event: "Setup & logistics deployment" },
        { year: "Jan 11–13", event: "Technical rehearsals & testing" },
        { year: "Jan 14", event: "Grand inauguration ceremony" },
      ],
    },
  },
  {
    id: 23,
    type: "icon-grid",
    title: "Future Plans",
    subtitle: "Vision for the Next Decade",
    animation: "zoom",
    content: {
      cards: [
        {
          title: "Incredible India",
          description: "National tourism integration",
          icon: "🇮🇳",
        },
        {
          title: "UNESCO Recognition",
          description: "World heritage status",
          icon: "🏛️",
        },
        {
          title: "Carbon Neutral",
          description: "Sustainable festival operations",
          icon: "🌱",
        },
        {
          title: "Spiritual Hub",
          description: "Phurchachu sacred significance",
          icon: "🙏",
        },
        {
          title: "Grand Sandhya Aarti",
          description: "Spectacular evening ceremonies",
          icon: "🕯️",
        },
        {
          title: "Cultural Preservation",
          description: "Rich heritage of Sikkim",
          icon: "🎭",
        },
        {
          title: "Research Center",
          description: "Eastern Himalayan harvest festivals",
          icon: "📚",
        },
        {
          title: "Global Recognition",
          description: "International cultural exchange",
          icon: "🌍",
        },
      ],
    },
  },
  {
    id: 24,
    type: "icon-grid",
    title: "Expectations of Generations",
    subtitle: "Building a Legacy for the Future",
    animation: "stagger",
    content: {
      cards: [
        {
          title: "Cultural Preservation",
          description: "Ethnic community heritage",
          icon: "🏛️",
        },
        {
          title: "Sustainable Livelihood",
          description: "Economic opportunities for locals",
          icon: "💼",
        },
        {
          title: "Learning Centre",
          description: "Culture & tradition education",
          icon: "📚",
        },
        {
          title: "Local Market",
          description: "Platform for regional products",
          icon: "🛍️",
        },
        {
          title: "Future Generations",
          description: "Preserving for tomorrow",
          icon: "👶",
        },
        {
          title: "Skill Workshops",
          description: "Traditional craft training",
          icon: "🛠️",
        },
      ],
    },
  },
  {
    id: 25,
    type: "hero",
    title: "See You at Maghey Sankranti Mela 2026!",
    subtitle: "Thank You",
    bgImage: "/slides/thank-you-bg.jpg",
    overlay: true,
    animation: "fade",
    content: {
      bullets: [
        "Visit our website for more information",
        "Follow us on social media",
        "Scan QR code for tickets & updates",
      ],
    },
  },
];
