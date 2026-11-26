// Navigation and category seed data (the content of the site header menus). Idempotent: see seed.ts.
export interface SeedNavItem { title: string; description: string; href: string }
export interface SeedNavColumn { title: string; tone: 'default' | 'grey'; items: SeedNavItem[] }
/** public = the marketing header; app = the signed-in workspace header. Menus are ordered by their position overall. */
export interface SeedNavMenu { key: string; label: string; surfaces: ('public' | 'app')[]; columns: SeedNavColumn[] }
export interface SeedCategory { slug: string; name: string; icon: string; subcategories: string[] }

export const NAV_MENUS: SeedNavMenu[] = [
  {
    "key": "catalog",
    "label": "Catalog",
    "surfaces": [
      'public',
      'app'
    ],
    "columns": [
      {
        "title": "Catalog",
        "tone": 'default',
        "items": [
          {
            "title": "All products",
            "description": "Browse every listing",
            "href": "/catalog"
          },
          {
            "title": "Verified exporters only",
            "description": "Document-checked sellers",
            "href": "/catalog"
          },
          {
            "title": "Trending RFQs",
            "description": "What buyers request now",
            "href": "/rfqs"
          }
        ]
      },
      {
        "title": "More",
        "tone": 'default',
        "items": [
          {
            "title": "New arrivals",
            "description": "Freshly listed products",
            "href": "/catalog"
          },
          {
            "title": "Compare suppliers",
            "description": "Side-by-side quotes",
            "href": "/catalog"
          },
          {
            "title": "Saved searches",
            "description": "Alerts for your filters",
            "href": "/catalog"
          }
        ]
      },
      {
        "title": "Get started",
        "tone": 'grey',
        "items": [
          {
            "title": "Post an RFQ",
            "description": "Free for importers",
            "href": "/rfqs/new"
          },
          {
            "title": "Contact support",
            "description": "We reply within a day",
            "href": "/catalog"
          }
        ]
      }
    ]
  },
  {
    "key": "exporters",
    "label": "Exporters",
    "surfaces": [
      'public',
      'app'
    ],
    "columns": [
      {
        "title": "Exporters",
        "tone": 'default',
        "items": [
          {
            "title": "All exporters",
            "description": "Browse the directory",
            "href": "/exporters/indus-rice-mills"
          },
          {
            "title": "Top rated exporters",
            "description": "Best document readiness",
            "href": "/exporters/indus-rice-mills"
          },
          {
            "title": "Become a verified exporter",
            "description": "Create your profile",
            "href": "/register"
          }
        ]
      },
      {
        "title": "More",
        "tone": 'default',
        "items": [
          {
            "title": "Verification levels explained",
            "description": "What each level means",
            "href": "/catalog"
          },
          {
            "title": "Exporter directory by region",
            "description": "Find sellers by country",
            "href": "/exporters/indus-rice-mills"
          },
          {
            "title": "Request a sample",
            "description": "Ask before you commit",
            "href": "/catalog"
          }
        ]
      },
      {
        "title": "Get started",
        "tone": 'grey',
        "items": [
          {
            "title": "Post an RFQ",
            "description": "Free for importers",
            "href": "/rfqs/new"
          },
          {
            "title": "Contact support",
            "description": "We reply within a day",
            "href": "/catalog"
          }
        ]
      }
    ]
  },
  {
    "key": "rfqs",
    "label": "RFQs",
    "surfaces": [
      'app'
    ],
    "columns": [
      {
        "title": "RFQs",
        "tone": 'default',
        "items": [
          {
            "title": "My RFQs",
            "description": "Requests you posted",
            "href": "/rfqs"
          },
          {
            "title": "Post a new RFQ",
            "description": "Get document-backed quotes",
            "href": "/rfqs/new"
          },
          {
            "title": "RFQ templates",
            "description": "Start from a template",
            "href": "/catalog"
          }
        ]
      },
      {
        "title": "More",
        "tone": 'default',
        "items": [
          {
            "title": "Draft RFQs",
            "description": "Finish what you started",
            "href": "/catalog"
          },
          {
            "title": "Quotation history",
            "description": "Past quotes",
            "href": "/catalog"
          },
          {
            "title": "Closed RFQs",
            "description": "Awarded and expired",
            "href": "/catalog"
          }
        ]
      },
      {
        "title": "Get started",
        "tone": 'grey',
        "items": [
          {
            "title": "Post an RFQ",
            "description": "Free for importers",
            "href": "/rfqs/new"
          },
          {
            "title": "Contact support",
            "description": "We reply within a day",
            "href": "/catalog"
          }
        ]
      }
    ]
  },
  {
    "key": "negotiations",
    "label": "Negotiations",
    "surfaces": [
      'app'
    ],
    "columns": [
      {
        "title": "Negotiations",
        "tone": 'default',
        "items": [
          {
            "title": "Active negotiations",
            "description": "Deals in progress",
            "href": "/negotiation"
          },
          {
            "title": "Awaiting my response",
            "description": "Needs your reply",
            "href": "/catalog"
          },
          {
            "title": "Negotiation guidelines",
            "description": "Best practices",
            "href": "/negotiation"
          }
        ]
      },
      {
        "title": "More",
        "tone": 'default',
        "items": [
          {
            "title": "Dispute resolution",
            "description": "When talks stall",
            "href": "/catalog"
          },
          {
            "title": "Completed deals",
            "description": "Confirmed and closed",
            "href": "/catalog"
          }
        ]
      },
      {
        "title": "Get started",
        "tone": 'grey',
        "items": [
          {
            "title": "Post an RFQ",
            "description": "Free for importers",
            "href": "/rfqs/new"
          },
          {
            "title": "Contact support",
            "description": "We reply within a day",
            "href": "/catalog"
          }
        ]
      }
    ]
  },
  {
    "key": "tracking",
    "label": "Tracking",
    "surfaces": [
      'app'
    ],
    "columns": [
      {
        "title": "Tracking",
        "tone": 'default',
        "items": [
          {
            "title": "All shipments",
            "description": "Every confirmed deal",
            "href": "/catalog"
          },
          {
            "title": "In production",
            "description": "Being prepared",
            "href": "/catalog"
          },
          {
            "title": "In transit",
            "description": "On the way",
            "href": "/catalog"
          }
        ]
      },
      {
        "title": "More",
        "tone": 'default',
        "items": [
          {
            "title": "Customs documents",
            "description": "Clearance paperwork",
            "href": "/catalog"
          },
          {
            "title": "Delivery exceptions",
            "description": "Delays and issues",
            "href": "/catalog"
          },
          {
            "title": "Delivered",
            "description": "Completed shipments",
            "href": "/catalog"
          }
        ]
      },
      {
        "title": "Get started",
        "tone": 'grey',
        "items": [
          {
            "title": "Post an RFQ",
            "description": "Free for importers",
            "href": "/rfqs/new"
          },
          {
            "title": "Contact support",
            "description": "We reply within a day",
            "href": "/catalog"
          }
        ]
      }
    ]
  },
  {
    "key": "how-it-works",
    "label": "How it works",
    "surfaces": [
      'public'
    ],
    "columns": [
      {
        "title": "How it works",
        "tone": 'default',
        "items": [
          {
            "title": "For importers",
            "description": "Post an RFQ, compare quotes",
            "href": "/catalog"
          },
          {
            "title": "For exporters",
            "description": "List products, win buyers",
            "href": "/catalog"
          },
          {
            "title": "Trade assurance",
            "description": "Protected, documented deals",
            "href": "/catalog"
          }
        ]
      },
      {
        "title": "More",
        "tone": 'default',
        "items": [
          {
            "title": "Pricing & fees",
            "description": "Simple, transparent costs",
            "href": "/catalog"
          },
          {
            "title": "Safety & disputes",
            "description": "How issues get resolved",
            "href": "/catalog"
          },
          {
            "title": "FAQs",
            "description": "Quick answers",
            "href": "/catalog"
          }
        ]
      },
      {
        "title": "Get started",
        "tone": 'grey',
        "items": [
          {
            "title": "Post an RFQ",
            "description": "Free for importers",
            "href": "/rfqs/new"
          },
          {
            "title": "Contact support",
            "description": "We reply within a day",
            "href": "/catalog"
          }
        ]
      }
    ]
  },
  {
    "key": "trust-verification",
    "label": "Trust & verification",
    "surfaces": [
      'public'
    ],
    "columns": [
      {
        "title": "Trust & verification",
        "tone": 'default',
        "items": [
          {
            "title": "Verification levels",
            "description": "Four levels of proof",
            "href": "/catalog"
          },
          {
            "title": "Trade assurance",
            "description": "Protected, documented deals",
            "href": "/catalog"
          },
          {
            "title": "Document checks",
            "description": "How files are reviewed",
            "href": "/catalog"
          }
        ]
      },
      {
        "title": "More",
        "tone": 'default',
        "items": [
          {
            "title": "Verified badges explained",
            "description": "Reading the badges",
            "href": "/catalog"
          },
          {
            "title": "Appeal a decision",
            "description": "Dispute a result",
            "href": "/catalog"
          },
          {
            "title": "Report an issue",
            "description": "Flag a listing",
            "href": "/catalog"
          }
        ]
      },
      {
        "title": "Get started",
        "tone": 'grey',
        "items": [
          {
            "title": "Post an RFQ",
            "description": "Free for importers",
            "href": "/rfqs/new"
          },
          {
            "title": "Contact support",
            "description": "We reply within a day",
            "href": "/catalog"
          }
        ]
      }
    ]
  },
  {
    "key": "help",
    "label": "Help",
    "surfaces": [
      'public',
      'app'
    ],
    "columns": [
      {
        "title": "Help",
        "tone": 'default',
        "items": [
          {
            "title": "Help center",
            "description": "Guides and articles",
            "href": "/catalog"
          },
          {
            "title": "Contact support",
            "description": "Talk to our team",
            "href": "/catalog"
          },
          {
            "title": "Incoterms guide",
            "description": "All 11 rules explained",
            "href": "/catalog"
          }
        ]
      },
      {
        "title": "More",
        "tone": 'default',
        "items": [
          {
            "title": "Shipping & customs help",
            "description": "Docs, duties, clearance",
            "href": "/catalog"
          },
          {
            "title": "Account help",
            "description": "Profile and security",
            "href": "/account"
          },
          {
            "title": "FAQs",
            "description": "Quick answers",
            "href": "/catalog"
          }
        ]
      },
      {
        "title": "Get started",
        "tone": 'grey',
        "items": [
          {
            "title": "Post an RFQ",
            "description": "Free for importers",
            "href": "/rfqs/new"
          },
          {
            "title": "Contact support",
            "description": "We reply within a day",
            "href": "/catalog"
          }
        ]
      }
    ]
  }
];

export const CATEGORIES: SeedCategory[] = [
  {
    "slug": "rice-and-grains",
    "icon": "package",
    "name": "Rice & Grains",
    "subcategories": [
      "Basmati rice",
      "Parboiled rice",
      "Wheat & maize"
    ]
  },
  {
    "slug": "spices-and-herbs",
    "icon": "package",
    "name": "Spices & Herbs",
    "subcategories": [
      "Chilli & paprika",
      "Cumin & coriander",
      "Turmeric"
    ]
  },
  {
    "slug": "textiles-and-apparel",
    "icon": "factory",
    "name": "Textiles & Apparel",
    "subcategories": [
      "Woven fabric",
      "Knitwear",
      "Home textiles"
    ]
  },
  {
    "slug": "leather-and-footwear",
    "icon": "truck",
    "name": "Leather & Footwear",
    "subcategories": [
      "Finished leather",
      "Safety footwear",
      "Leather goods"
    ]
  },
  {
    "slug": "pharma-and-medical-supplies",
    "icon": "certificate",
    "name": "Pharma & Medical Supplies",
    "subcategories": [
      "Generic medicines",
      "PPE & consumables",
      "Medical devices"
    ]
  },
  {
    "slug": "construction-materials",
    "icon": "building",
    "name": "Construction Materials",
    "subcategories": [
      "Cement & clinker",
      "Tiles & marble",
      "Steel & rebar"
    ]
  },
  {
    "slug": "industrial-machinery",
    "icon": "gear",
    "name": "Industrial Machinery",
    "subcategories": [
      "Textile machinery",
      "Packaging machinery",
      "Spare parts"
    ]
  },
  {
    "slug": "chemicals",
    "icon": "chart",
    "name": "Chemicals",
    "subcategories": [
      "Industrial chemicals",
      "Dyes & pigments",
      "Agro-chemicals"
    ]
  },
  {
    "slug": "packaging-and-printing",
    "icon": "archive",
    "name": "Packaging & Printing",
    "subcategories": [
      "Flexible packaging",
      "Corrugated boxes",
      "Labels & printing"
    ]
  },
  {
    "slug": "furniture-and-home-decor",
    "icon": "home",
    "name": "Furniture & Home Decor",
    "subcategories": [
      "Office furniture",
      "Outdoor furniture",
      "Handicrafts"
    ]
  },
  {
    "slug": "beauty-and-personal-care",
    "icon": "heart",
    "name": "Beauty & Personal Care",
    "subcategories": [
      "Skincare",
      "Haircare",
      "Essential oils"
    ]
  },
  {
    "slug": "consumer-electronics",
    "icon": "store",
    "name": "Consumer Electronics",
    "subcategories": [
      "Mobile accessories",
      "Home appliances",
      "Audio & wearables"
    ]
  },
  {
    "slug": "automotive-and-transportation",
    "icon": "ship",
    "name": "Automotive & Transportation",
    "subcategories": [
      "Auto parts",
      "Tyres & rubber",
      "Batteries"
    ]
  },
  {
    "slug": "sports-and-entertainment",
    "icon": "star",
    "name": "Sports & Entertainment",
    "subcategories": [
      "Sportswear",
      "Gym equipment",
      "Outdoor gear"
    ]
  },
  {
    "slug": "toys-and-hobbies",
    "icon": "package",
    "name": "Toys & Hobbies",
    "subcategories": [
      "Educational toys",
      "Outdoor toys",
      "Hobby & craft"
    ]
  },
  {
    "slug": "jewelry-and-accessories",
    "icon": "certificate",
    "name": "Jewelry & Accessories",
    "subcategories": [
      "Gemstones",
      "Fashion jewelry",
      "Bags & wallets"
    ]
  },
  {
    "slug": "metals-and-minerals",
    "icon": "factory",
    "name": "Metals & Minerals",
    "subcategories": [
      "Copper & brass",
      "Rock & pink salt",
      "Marble & granite",
      "Scrap metal"
    ]
  },
  {
    "slug": "agriculture-and-fresh-produce",
    "icon": "globe",
    "name": "Agriculture & Fresh Produce",
    "subcategories": [
      "Fresh fruit",
      "Vegetables",
      "Seeds & grains"
    ]
  },
  {
    "slug": "energy-and-renewables",
    "icon": "archive",
    "name": "Energy & Renewables",
    "subcategories": [
      "Solar equipment",
      "LED lighting",
      "Batteries & storage"
    ]
  },
  {
    "slug": "office-and-stationery",
    "icon": "building",
    "name": "Office & Stationery",
    "subcategories": [
      "Paper products",
      "Writing instruments",
      "Office supplies"
    ]
  }
];
