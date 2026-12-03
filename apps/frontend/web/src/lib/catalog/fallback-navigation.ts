import type { Navigation } from './types';

/**
 * The header menus used when the catalog API cannot be reached, so the header never loses its links. Generated from
 * the catalog seed (apps/backend/services/catalog-service/src/seed/navigation.ts); when the API answers, its menus win.
 */
export const FALLBACK_NAVIGATION: Navigation = {
  "menus": [
    {
      "key": "catalog",
      "label": "Catalog",
      "surfaces": [
        "public",
        "app"
      ],
      "columns": [
        {
          "title": "Catalog",
          "tone": "default",
          "items": [
            {
              "title": "All products",
              "description": "Browse every listing",
              "href": "/catalog"
            },
            {
              "title": "Verified exporters only",
              "description": "Document-checked sellers",
              "href": "/catalog?verified=1"
            },
            {
              "title": "Trending RFQs",
              "description": "What buyers request now",
              "href": "/rfqs/trending"
            }
          ]
        },
        {
          "title": "More",
          "tone": "default",
          "items": [
            {
              "title": "New arrivals",
              "description": "Freshly listed products",
              "href": "/catalog"
            },
            {
              "title": "Compare suppliers",
              "description": "Side-by-side quotes",
              "href": "/compare-suppliers"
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
          "tone": "grey",
          "items": [
            {
              "title": "Post an RFQ",
              "description": "Free for importers",
              "href": "/rfqs/new"
            },
            {
              "title": "Contact support",
              "description": "We reply within a day",
              "href": "/contact"
            }
          ]
        }
      ]
    },
    {
      "key": "exporters",
      "label": "Exporters",
      "surfaces": [
        "public",
        "app"
      ],
      "columns": [
        {
          "title": "Exporters",
          "tone": "default",
          "items": [
            {
              "title": "All exporters",
              "description": "Browse the directory",
              "href": "/exporters"
            },
            {
              "title": "Top rated exporters",
              "description": "Best document readiness",
              "href": "/exporters?sort=top-rated"
            },
            {
              "title": "Become a verified exporter",
              "description": "Create your profile",
              "href": "/for-exporters"
            }
          ]
        },
        {
          "title": "More",
          "tone": "default",
          "items": [
            {
              "title": "Verification levels explained",
              "description": "What each level means",
              "href": "/trust-verification"
            },
            {
              "title": "Exporter directory by region",
              "description": "Find sellers by country",
              "href": "/exporters#regions"
            },
            {
              "title": "Request a sample",
              "description": "Ask before you commit",
              "href": "/contact"
            }
          ]
        },
        {
          "title": "Get started",
          "tone": "grey",
          "items": [
            {
              "title": "Post an RFQ",
              "description": "Free for importers",
              "href": "/rfqs/new"
            },
            {
              "title": "Contact support",
              "description": "We reply within a day",
              "href": "/contact"
            }
          ]
        }
      ]
    },
    {
      "key": "rfqs",
      "label": "RFQs",
      "surfaces": [
        "app"
      ],
      "columns": [
        {
          "title": "RFQs",
          "tone": "default",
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
              "href": "/rfqs/new"
            }
          ]
        },
        {
          "title": "More",
          "tone": "default",
          "items": [
            {
              "title": "Draft RFQs",
              "description": "Finish what you started",
              "href": "/rfqs"
            },
            {
              "title": "Quotation history",
              "description": "Past quotes",
              "href": "/quotations"
            },
            {
              "title": "Closed RFQs",
              "description": "Awarded and expired",
              "href": "/rfqs"
            }
          ]
        },
        {
          "title": "Get started",
          "tone": "grey",
          "items": [
            {
              "title": "Post an RFQ",
              "description": "Free for importers",
              "href": "/rfqs/new"
            },
            {
              "title": "Contact support",
              "description": "We reply within a day",
              "href": "/contact"
            }
          ]
        }
      ]
    },
    {
      "key": "negotiations",
      "label": "Negotiations",
      "surfaces": [
        "app"
      ],
      "columns": [
        {
          "title": "Negotiations",
          "tone": "default",
          "items": [
            {
              "title": "Active negotiations",
              "description": "Deals in progress",
              "href": "/negotiations"
            },
            {
              "title": "Awaiting my response",
              "description": "Needs your reply",
              "href": "/negotiations"
            },
            {
              "title": "Negotiation guidelines",
              "description": "Best practices",
              "href": "/negotiations"
            }
          ]
        },
        {
          "title": "More",
          "tone": "default",
          "items": [
            {
              "title": "Dispute resolution",
              "description": "When talks stall",
              "href": "/safety-disputes"
            },
            {
              "title": "Completed deals",
              "description": "Confirmed and closed",
              "href": "/negotiations"
            }
          ]
        },
        {
          "title": "Get started",
          "tone": "grey",
          "items": [
            {
              "title": "Post an RFQ",
              "description": "Free for importers",
              "href": "/rfqs/new"
            },
            {
              "title": "Contact support",
              "description": "We reply within a day",
              "href": "/contact"
            }
          ]
        }
      ]
    },
    {
      "key": "tracking",
      "label": "Tracking",
      "surfaces": [
        "app"
      ],
      "columns": [
        {
          "title": "Tracking",
          "tone": "default",
          "items": [
            {
              "title": "All shipments",
              "description": "Every confirmed deal",
              "href": "/tracking"
            },
            {
              "title": "In production",
              "description": "Being prepared",
              "href": "/tracking"
            },
            {
              "title": "In transit",
              "description": "On the way",
              "href": "/tracking"
            }
          ]
        },
        {
          "title": "More",
          "tone": "default",
          "items": [
            {
              "title": "Customs documents",
              "description": "Clearance paperwork",
              "href": "/customs-documents"
            },
            {
              "title": "Delivery exceptions",
              "description": "Delays and issues",
              "href": "/tracking"
            },
            {
              "title": "Delivered",
              "description": "Completed shipments",
              "href": "/tracking"
            }
          ]
        },
        {
          "title": "Get started",
          "tone": "grey",
          "items": [
            {
              "title": "Post an RFQ",
              "description": "Free for importers",
              "href": "/rfqs/new"
            },
            {
              "title": "Contact support",
              "description": "We reply within a day",
              "href": "/contact"
            }
          ]
        }
      ]
    },
    {
      "key": "how-it-works",
      "label": "How it works",
      "surfaces": [
        "public"
      ],
      "columns": [
        {
          "title": "How it works",
          "tone": "default",
          "items": [
            {
              "title": "For importers",
              "description": "Post an RFQ, compare quotes",
              "href": "/how-it-works"
            },
            {
              "title": "For exporters",
              "description": "List products, win buyers",
              "href": "/for-exporters"
            },
            {
              "title": "Trade assurance",
              "description": "Protected, documented deals",
              "href": "/trade-assurance"
            }
          ]
        },
        {
          "title": "More",
          "tone": "default",
          "items": [
            {
              "title": "Pricing & fees",
              "description": "Simple, transparent costs",
              "href": "/pricing"
            },
            {
              "title": "Safety & disputes",
              "description": "How issues get resolved",
              "href": "/safety-disputes"
            },
            {
              "title": "FAQs",
              "description": "Quick answers",
              "href": "/faqs"
            }
          ]
        },
        {
          "title": "Get started",
          "tone": "grey",
          "items": [
            {
              "title": "Post an RFQ",
              "description": "Free for importers",
              "href": "/rfqs/new"
            },
            {
              "title": "Contact support",
              "description": "We reply within a day",
              "href": "/contact"
            }
          ]
        }
      ]
    },
    {
      "key": "trust-verification",
      "label": "Trust & verification",
      "surfaces": [
        "public"
      ],
      "columns": [
        {
          "title": "Trust & verification",
          "tone": "default",
          "items": [
            {
              "title": "Verification levels",
              "description": "Four levels of proof",
              "href": "/trust-verification"
            },
            {
              "title": "Trade assurance",
              "description": "Protected, documented deals",
              "href": "/trade-assurance"
            },
            {
              "title": "Document checks",
              "description": "How files are reviewed",
              "href": "/trust-verification"
            }
          ]
        },
        {
          "title": "More",
          "tone": "default",
          "items": [
            {
              "title": "Verified badges explained",
              "description": "Reading the badges",
              "href": "/trust-verification"
            },
            {
              "title": "Appeal a decision",
              "description": "Dispute a result",
              "href": "/safety-disputes"
            },
            {
              "title": "Report an issue",
              "description": "Flag a listing",
              "href": "/safety-disputes"
            }
          ]
        },
        {
          "title": "Get started",
          "tone": "grey",
          "items": [
            {
              "title": "Post an RFQ",
              "description": "Free for importers",
              "href": "/rfqs/new"
            },
            {
              "title": "Contact support",
              "description": "We reply within a day",
              "href": "/contact"
            }
          ]
        }
      ]
    },
    {
      "key": "help",
      "label": "Help",
      "surfaces": [
        "public",
        "app"
      ],
      "columns": [
        {
          "title": "Help",
          "tone": "default",
          "items": [
            {
              "title": "Help center",
              "description": "Guides and articles",
              "href": "/help"
            },
            {
              "title": "Contact support",
              "description": "Talk to our team",
              "href": "/contact"
            },
            {
              "title": "Incoterms guide",
              "description": "All 11 rules explained",
              "href": "/incoterms"
            }
          ]
        },
        {
          "title": "More",
          "tone": "default",
          "items": [
            {
              "title": "Shipping & customs help",
              "description": "Docs, duties, clearance",
              "href": "/shipping-customs"
            },
            {
              "title": "Account help",
              "description": "Profile and security",
              "href": "/account"
            },
            {
              "title": "FAQs",
              "description": "Quick answers",
              "href": "/faqs"
            }
          ]
        },
        {
          "title": "Get started",
          "tone": "grey",
          "items": [
            {
              "title": "Post an RFQ",
              "description": "Free for importers",
              "href": "/rfqs/new"
            },
            {
              "title": "Contact support",
              "description": "We reply within a day",
              "href": "/contact"
            }
          ]
        }
      ]
    }
  ],
  "categories": [
    {
      "slug": "rice-and-grains",
      "name": "Rice & Grains",
      "icon": "package",
      "productCount": 0,
      "subcategories": [
        {
          "slug": "basmati-rice",
          "name": "Basmati rice"
        },
        {
          "slug": "parboiled-rice",
          "name": "Parboiled rice"
        },
        {
          "slug": "wheat-and-maize",
          "name": "Wheat & maize"
        }
      ]
    },
    {
      "slug": "spices-and-herbs",
      "name": "Spices & Herbs",
      "icon": "package",
      "productCount": 0,
      "subcategories": [
        {
          "slug": "chilli-and-paprika",
          "name": "Chilli & paprika"
        },
        {
          "slug": "cumin-and-coriander",
          "name": "Cumin & coriander"
        },
        {
          "slug": "turmeric",
          "name": "Turmeric"
        }
      ]
    },
    {
      "slug": "textiles-and-apparel",
      "name": "Textiles & Apparel",
      "icon": "factory",
      "productCount": 0,
      "subcategories": [
        {
          "slug": "woven-fabric",
          "name": "Woven fabric"
        },
        {
          "slug": "knitwear",
          "name": "Knitwear"
        },
        {
          "slug": "home-textiles",
          "name": "Home textiles"
        }
      ]
    },
    {
      "slug": "leather-and-footwear",
      "name": "Leather & Footwear",
      "icon": "truck",
      "productCount": 0,
      "subcategories": [
        {
          "slug": "finished-leather",
          "name": "Finished leather"
        },
        {
          "slug": "safety-footwear",
          "name": "Safety footwear"
        },
        {
          "slug": "leather-goods",
          "name": "Leather goods"
        }
      ]
    },
    {
      "slug": "pharma-and-medical-supplies",
      "name": "Pharma & Medical Supplies",
      "icon": "certificate",
      "productCount": 0,
      "subcategories": [
        {
          "slug": "generic-medicines",
          "name": "Generic medicines"
        },
        {
          "slug": "ppe-and-consumables",
          "name": "PPE & consumables"
        },
        {
          "slug": "medical-devices",
          "name": "Medical devices"
        }
      ]
    },
    {
      "slug": "construction-materials",
      "name": "Construction Materials",
      "icon": "building",
      "productCount": 0,
      "subcategories": [
        {
          "slug": "cement-and-clinker",
          "name": "Cement & clinker"
        },
        {
          "slug": "tiles-and-marble",
          "name": "Tiles & marble"
        },
        {
          "slug": "steel-and-rebar",
          "name": "Steel & rebar"
        }
      ]
    },
    {
      "slug": "industrial-machinery",
      "name": "Industrial Machinery",
      "icon": "gear",
      "productCount": 0,
      "subcategories": [
        {
          "slug": "textile-machinery",
          "name": "Textile machinery"
        },
        {
          "slug": "packaging-machinery",
          "name": "Packaging machinery"
        },
        {
          "slug": "spare-parts",
          "name": "Spare parts"
        }
      ]
    },
    {
      "slug": "chemicals",
      "name": "Chemicals",
      "icon": "chart",
      "productCount": 0,
      "subcategories": [
        {
          "slug": "industrial-chemicals",
          "name": "Industrial chemicals"
        },
        {
          "slug": "dyes-and-pigments",
          "name": "Dyes & pigments"
        },
        {
          "slug": "agro-chemicals",
          "name": "Agro-chemicals"
        }
      ]
    },
    {
      "slug": "packaging-and-printing",
      "name": "Packaging & Printing",
      "icon": "archive",
      "productCount": 0,
      "subcategories": [
        {
          "slug": "flexible-packaging",
          "name": "Flexible packaging"
        },
        {
          "slug": "corrugated-boxes",
          "name": "Corrugated boxes"
        },
        {
          "slug": "labels-and-printing",
          "name": "Labels & printing"
        }
      ]
    },
    {
      "slug": "furniture-and-home-decor",
      "name": "Furniture & Home Decor",
      "icon": "home",
      "productCount": 0,
      "subcategories": [
        {
          "slug": "office-furniture",
          "name": "Office furniture"
        },
        {
          "slug": "outdoor-furniture",
          "name": "Outdoor furniture"
        },
        {
          "slug": "handicrafts",
          "name": "Handicrafts"
        }
      ]
    },
    {
      "slug": "beauty-and-personal-care",
      "name": "Beauty & Personal Care",
      "icon": "heart",
      "productCount": 0,
      "subcategories": [
        {
          "slug": "skincare",
          "name": "Skincare"
        },
        {
          "slug": "haircare",
          "name": "Haircare"
        },
        {
          "slug": "essential-oils",
          "name": "Essential oils"
        }
      ]
    },
    {
      "slug": "consumer-electronics",
      "name": "Consumer Electronics",
      "icon": "store",
      "productCount": 0,
      "subcategories": [
        {
          "slug": "mobile-accessories",
          "name": "Mobile accessories"
        },
        {
          "slug": "home-appliances",
          "name": "Home appliances"
        },
        {
          "slug": "audio-and-wearables",
          "name": "Audio & wearables"
        }
      ]
    },
    {
      "slug": "automotive-and-transportation",
      "name": "Automotive & Transportation",
      "icon": "ship",
      "productCount": 0,
      "subcategories": [
        {
          "slug": "auto-parts",
          "name": "Auto parts"
        },
        {
          "slug": "tyres-and-rubber",
          "name": "Tyres & rubber"
        },
        {
          "slug": "batteries",
          "name": "Batteries"
        }
      ]
    },
    {
      "slug": "sports-and-entertainment",
      "name": "Sports & Entertainment",
      "icon": "star",
      "productCount": 0,
      "subcategories": [
        {
          "slug": "sportswear",
          "name": "Sportswear"
        },
        {
          "slug": "gym-equipment",
          "name": "Gym equipment"
        },
        {
          "slug": "outdoor-gear",
          "name": "Outdoor gear"
        }
      ]
    },
    {
      "slug": "toys-and-hobbies",
      "name": "Toys & Hobbies",
      "icon": "package",
      "productCount": 0,
      "subcategories": [
        {
          "slug": "educational-toys",
          "name": "Educational toys"
        },
        {
          "slug": "outdoor-toys",
          "name": "Outdoor toys"
        },
        {
          "slug": "hobby-and-craft",
          "name": "Hobby & craft"
        }
      ]
    },
    {
      "slug": "jewelry-and-accessories",
      "name": "Jewelry & Accessories",
      "icon": "certificate",
      "productCount": 0,
      "subcategories": [
        {
          "slug": "gemstones",
          "name": "Gemstones"
        },
        {
          "slug": "fashion-jewelry",
          "name": "Fashion jewelry"
        },
        {
          "slug": "bags-and-wallets",
          "name": "Bags & wallets"
        }
      ]
    },
    {
      "slug": "metals-and-minerals",
      "name": "Metals & Minerals",
      "icon": "factory",
      "productCount": 0,
      "subcategories": [
        {
          "slug": "copper-and-brass",
          "name": "Copper & brass"
        },
        {
          "slug": "rock-and-pink-salt",
          "name": "Rock & pink salt"
        },
        {
          "slug": "marble-and-granite",
          "name": "Marble & granite"
        },
        {
          "slug": "scrap-metal",
          "name": "Scrap metal"
        }
      ]
    },
    {
      "slug": "agriculture-and-fresh-produce",
      "name": "Agriculture & Fresh Produce",
      "icon": "globe",
      "productCount": 0,
      "subcategories": [
        {
          "slug": "fresh-fruit",
          "name": "Fresh fruit"
        },
        {
          "slug": "vegetables",
          "name": "Vegetables"
        },
        {
          "slug": "seeds-and-grains",
          "name": "Seeds & grains"
        }
      ]
    },
    {
      "slug": "energy-and-renewables",
      "name": "Energy & Renewables",
      "icon": "archive",
      "productCount": 0,
      "subcategories": [
        {
          "slug": "solar-equipment",
          "name": "Solar equipment"
        },
        {
          "slug": "led-lighting",
          "name": "LED lighting"
        },
        {
          "slug": "batteries-and-storage",
          "name": "Batteries & storage"
        }
      ]
    },
    {
      "slug": "office-and-stationery",
      "name": "Office & Stationery",
      "icon": "building",
      "productCount": 0,
      "subcategories": [
        {
          "slug": "paper-products",
          "name": "Paper products"
        },
        {
          "slug": "writing-instruments",
          "name": "Writing instruments"
        },
        {
          "slug": "office-supplies",
          "name": "Office supplies"
        }
      ]
    }
  ]
};
