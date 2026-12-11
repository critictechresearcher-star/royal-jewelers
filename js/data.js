/* ==========================================================================
   Royal Jewellers — Structured Catalog, Rates & Showroom Data
   ========================================================================== */

window.ROYAL_DATA = {
  whatsappNumber: "914424349160",

  liveRates: {
    dateLabel: "11 Dec 2026",
    items: [
      { metal: "Gold 22K (916)", rate: 11660, unit: "/g", trend: "down" },
      { metal: "Gold 24K (999)", rate: 12720, unit: "/g", trend: "down" },
      { metal: "Gold 18K", rate: 9540, unit: "/g", trend: "down" },
      { metal: "Silver", rate: 170, unit: "/g", trend: "down" }
    ]
  },

  rateHistory: [
    { date: "11 Dec 2026", g22: 11660, g24: 12720, g18: 9540, silver: 170 },
    { date: "10 Dec 2026", g22: 11710, g24: 12775, g18: 9580, silver: 172 },
    { date: "09 Dec 2026", g22: 11695, g24: 12760, g18: 9568, silver: 171 },
    { date: "08 Dec 2026", g22: 11740, g24: 12808, g18: 9605, silver: 173 },
    { date: "07 Dec 2026", g22: 11680, g24: 12742, g18: 9556, silver: 169 },
    { date: "06 Dec 2026", g22: 11645, g24: 12704, g18: 9528, silver: 168 },
    { date: "05 Dec 2026", g22: 11620, g24: 12676, g18: 9507, silver: 168 }
  ],

  categories: [
    { name: "Necklaces", count: "420+ Designs", filter: "necklace", art: "necklace" },
    { name: "Earrings", count: "680+ Designs", filter: "earrings", art: "earrings" },
    { name: "Bangles", count: "310+ Designs", filter: "bangles", art: "bangles" },
    { name: "Rings", count: "540+ Designs", filter: "rings", art: "ring" },
    { name: "Mangalsutras", count: "190+ Designs", filter: "mangalsutra", art: "pendant" },
    { name: "Chains", count: "260+ Designs", filter: "chains", art: "necklace" },
    { name: "Gold Coins", count: "1g to 50g", filter: "coins", art: "coin" },
    { name: "Silver Articles", count: "300+ Gifts", filter: "silver", art: "silver" }
  ],

  /* Drop your real product photography paths into `image: "assets/images/..."`
     When `image` is empty, the site renders studio-lit SVG plates seamlessly. */
  products: [
    {
      sku: "RJ-GLD-NK-1042",
      name: "Lakshmi Nakshi Antique Haram",
      category: "gold",
      type: "necklace",
      metal: "22K (916) Yellow Gold",
      purityOptions: ["22K (916) Yellow Gold", "22K Antique Finish"],
      sizeOptions: ["24 Inches (Standard)", "26 Inches (Bridal Long)"],
      weightGrams: 48.5,
      ratePerGram: 11660,
      vaPercent: 12.7,
      stoneCharge: 0,
      priceInr: 656420,
      badge: "Bridal Bestseller",
      quickDelivery: false,
      darkBackdrop: true,
      art: "necklace",
      image: ""
    },
    {
      sku: "RJ-DIA-RG-2088",
      name: "Celeste 0.75ct Solitaire Ring",
      category: "diamond",
      type: "rings",
      metal: "18K Rose Gold • IGI Certified",
      purityOptions: ["18K Rose Gold", "18K White Gold", "18K Yellow Gold"],
      sizeOptions: ["Size 10", "Size 12", "Size 14", "Size 16"],
      weightGrams: 4.2,
      ratePerGram: 9540,
      vaPercent: 14,
      stoneCharge: 98890,
      priceInr: 148900,
      badge: "IGI Certified",
      quickDelivery: true,
      darkBackdrop: false,
      art: "ring",
      image: ""
    },
    {
      sku: "RJ-GLD-ER-3019",
      name: "Mayuri Pearl-Drop Jhumkas",
      category: "gold",
      type: "earrings",
      metal: "22K (916) Yellow Gold",
      purityOptions: ["22K (916) Yellow Gold"],
      sizeOptions: ["Standard Screw-Back"],
      weightGrams: 11.4,
      ratePerGram: 11660,
      vaPercent: 11.6,
      stoneCharge: 0,
      priceInr: 152840,
      badge: "Trending",
      quickDelivery: true,
      darkBackdrop: false,
      art: "earrings",
      image: ""
    },
    {
      sku: "RJ-GLD-BG-4105",
      name: "Kemp Stone Floral Kada Pair",
      category: "gold",
      type: "bangles",
      metal: "22K (916) Antique Gold",
      purityOptions: ["22K (916) Antique Gold"],
      sizeOptions: ["2-4 (Small)", "2-6 (Medium)", "2-8 (Large)"],
      weightGrams: 32.0,
      ratePerGram: 11660,
      vaPercent: 12.1,
      stoneCharge: 3500,
      priceInr: 434500,
      badge: "Artisan Crafted",
      quickDelivery: false,
      darkBackdrop: true,
      art: "bangles",
      image: ""
    },
    {
      sku: "RJ-PLT-RG-5012",
      name: "Evara Platinum Love Band Pair",
      category: "platinum",
      type: "rings",
      metal: "Pt 950 Certified Platinum",
      purityOptions: ["Pt 950 Platinum", "Pt 950 Dual-Tone Rose"],
      sizeOptions: ["Pair Custom Sizing"],
      weightGrams: 8.6,
      ratePerGram: 6850,
      vaPercent: 18,
      stoneCharge: 2800,
      priceInr: 74500,
      badge: "PT 950",
      quickDelivery: true,
      darkBackdrop: false,
      art: "ring",
      image: ""
    },
    {
      sku: "RJ-GLD-PD-6044",
      name: "Aurelia Everyday Clover Pendant",
      category: "gold",
      type: "mangalsutra",
      metal: "22K (916) Yellow Gold",
      purityOptions: ["22K (916) Yellow Gold", "18K Yellow Gold"],
      sizeOptions: ["Pendant Only", "With 18-Inch Chain"],
      weightGrams: 3.1,
      ratePerGram: 11660,
      vaPercent: 12.6,
      stoneCharge: 0,
      priceInr: 41950,
      badge: "Quick Delivery",
      quickDelivery: true,
      darkBackdrop: false,
      art: "pendant",
      image: ""
    },
    {
      sku: "RJ-GLD-CN-7010",
      name: "Royal 24K Lakshmi Gold Coin (2g)",
      category: "gold",
      type: "coins",
      metal: "24K (999.9) CertiCard Bullion",
      purityOptions: ["24K (999.9) Fine Gold"],
      sizeOptions: ["2 Grams", "4 Grams", "8 Grams"],
      weightGrams: 2.0,
      ratePerGram: 12720,
      vaPercent: 2.5,
      stoneCharge: 0,
      priceInr: 26860,
      badge: "999.9 CertiCard",
      quickDelivery: true,
      darkBackdrop: false,
      art: "coin",
      image: ""
    },
    {
      sku: "RJ-SLV-AR-8025",
      name: "Samarpan Hand-Chased Kamatchi Lamp",
      category: "silver",
      type: "silver",
      metal: "925 Pure Hallmarked Silver",
      purityOptions: ["925 Hallmarked Silver", "999 Antique Silver"],
      sizeOptions: ["Medium (120g)", "Large (250g)"],
      weightGrams: 120.0,
      ratePerGram: 170,
      vaPercent: 15,
      stoneCharge: 0,
      priceInr: 24160,
      badge: "Sacred Silver",
      quickDelivery: true,
      darkBackdrop: false,
      art: "silver",
      image: ""
    }
  ],

  bridalTraditions: {
    tamil: {
      title: "Tamil Muhurtham Heritage",
      description: "Layered Kasu Malas, Oddiyanam waist belts, Nethichutti, and antique Lakshmi Harams crafted to pair seamlessly with deep-weave Kanjeevaram silks.",
      tags: ["Lakshmi Haram", "Kasu Mala", "Oddiyanam", "Jimikki & Maatal"]
    },
    telugu: {
      title: "Telugu Kasu & Vaddanam Grandeur",
      description: "Intricate Nakshi Vaddanams, Guttapusalu pearl necklaces, and bold mango-motif bottu malas sculpted in traditional 22K antique finish.",
      tags: ["Guttapusalu", "Nakshi Vaddanam", "Kasu Necklace", "Vanki Armlet"]
    },
    malayalam: {
      title: "Kerala Palakka & Manga Mala",
      description: "Refined Nagapadam, Mullamottu Mala, and emerald-enamel Palakka ensembles engineered for timeless Kasavu bridal grace.",
      tags: ["Palakka Mala", "Manga Mala", "Mullamottu", "Poothali"]
    },
    north: {
      title: "North Indian Polki & Reception Diamonds",
      description: "Uncut polki chokers, jadau chandbalis, and EF-VVS diamond statement necklaces designed for sangeet and grand evening receptions.",
      tags: ["Polki Choker", "Jadau Chandbali", "Diamond Tennis Set", "Haathphool"]
    }
  },

  showrooms: {
    Chennai: {
      tag: "FLAGSHIP BOUTIQUE",
      name: "Royal Jewellers — T. Nagar Flagship",
      address: "136, Usman Road, T. Nagar, Chennai, Tamil Nadu 600017",
      hours: "10:00 AM – 9:00 PM (Open All Days)",
      phone: "+91 44 2434 9160",
      mapsQuery: "Usman+Road+T+Nagar+Chennai"
    },
    Coimbatore: {
      tag: "WESTERN TAMIL NADU FLAGSHIP",
      name: "Royal Jewellers — Cross Cut Road",
      address: "412, Cross Cut Road, Gandhipuram, Coimbatore, Tamil Nadu 641012",
      hours: "10:00 AM – 8:45 PM (Open All Days)",
      phone: "+91 422 249 9160",
      mapsQuery: "Cross+Cut+Road+Coimbatore"
    },
    Madurai: {
      tag: "HERITAGE SHOWROOM",
      name: "Royal Jewellers — West Masi Street",
      address: "88, West Masi Street, Near Meenakshi Temple, Madurai, Tamil Nadu 625001",
      hours: "10:00 AM – 8:30 PM (Open All Days)",
      phone: "+91 452 234 9160",
      mapsQuery: "West+Masi+Street+Madurai"
    },
    Bengaluru: {
      tag: "KARNATAKA FLAGSHIP",
      name: "Royal Jewellers — Jayanagar 4th Block",
      address: "29, 11th Main Road, 4th Block, Jayanagar, Bengaluru, Karnataka 560011",
      hours: "10:30 AM – 9:00 PM (Open All Days)",
      phone: "+91 80 2663 9160",
      mapsQuery: "Jayanagar+4th+Block+Bengaluru"
    },
    Hyderabad: {
      tag: "TELANGANA FLAGSHIP",
      name: "Royal Jewellers — Banjara Hills",
      address: "Road No. 12, Banjara Hills, Hyderabad, Telangana 500034",
      hours: "10:30 AM – 9:00 PM (Open All Days)",
      phone: "+91 40 2335 9160",
      mapsQuery: "Banjara+Hills+Road+12+Hyderabad"
    }
  }
};
