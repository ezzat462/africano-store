/* Catalog — one entry per style; colourways and stock live inside the style.
   Prices and stock are demo values (see SHOP.demoData). */
export const SIZE_SETS = {
  "apparel": [
    "S",
    "M",
    "L",
    "XL",
    "XXL"
  ],
  "shoe": [
    "40",
    "41",
    "42",
    "43",
    "44",
    "45"
  ]
};

export const BRAND_STRIP = [
  "Nike",
  "Calvin Klein",
  "Alexander McQueen",
  "BOSS",
  "DISROB",
  "G.U.N.T",
  "Astro World",
  "Essentials"
];

export const CATEGORIES = [
  {
    "slug": "jackets",
    "name": "Jackets",
    "image": "/assets/leather-black.jpg",
    "note": "Leather, knit and bomber"
  },
  {
    "slug": "knitwear",
    "name": "Knitwear & sweaters",
    "image": "/assets/knit-crewtex.jpg",
    "note": "Crew necks and half-zips"
  },
  {
    "slug": "hoodies",
    "name": "Hoodies & sweat sets",
    "image": "/assets/sherpa-black.jpg",
    "note": "Fleece, sherpa, full sets"
  },
  {
    "slug": "sneakers",
    "name": "Sneakers",
    "image": "/assets/boss-grey.jpg",
    "note": "Knit slip-ons and leather"
  },
  {
    "slug": "underwear",
    "name": "Underwear",
    "image": "/assets/ck-trunks.jpg",
    "note": "Calvin Klein essentials"
  },
  {
    "slug": "looks",
    "name": "Shop the look",
    "image": "/assets/look-grey-1.jpg",
    "note": "Complete outfits, ready to wear"
  }
];

export const STYLES = [
  {
    "slug": "sherpa-zip-hoodie",
    "name": "Sherpa zip hoodie",
    "brand": null,
    "category": "hoodies",
    "price": 750,
    "added": 18,
    "isNew": true,
    "featured": true,
    "sizes": "apparel",
    "blurb": "Full-zip sherpa fleece with the gold lion at the chest and a drawstring hood.",
    "details": [
      "Relaxed fit, true to size",
      "Ribbed cuffs and hem",
      "Cold wash, inside out"
    ],
    "colours": [
      {
        "slug": "black",
        "name": "Black",
        "hex": "#1A1B1D",
        "image": "/assets/sherpa-black.jpg",
        "stock": {
          "S": 0,
          "M": 2,
          "L": 4,
          "XL": 1,
          "XXL": 0
        }
      },
      {
        "slug": "brown",
        "name": "Brown",
        "hex": "#6A452F",
        "image": "/assets/sherpa-brown.jpg",
        "stock": {
          "S": 1,
          "M": 3,
          "L": 2,
          "XL": 2,
          "XXL": 1
        }
      },
      {
        "slug": "green",
        "name": "Green",
        "hex": "#234A3B",
        "image": "/assets/sherpa-green.jpg",
        "stock": {
          "S": 0,
          "M": 0,
          "L": 2,
          "XL": 0,
          "XXL": 0
        }
      }
    ]
  },
  {
    "slug": "knit-bomber-jacket",
    "name": "Knit bomber jacket",
    "brand": null,
    "category": "jackets",
    "price": 1100,
    "added": 17,
    "isNew": true,
    "featured": true,
    "sizes": "apparel",
    "blurb": "Soft knit bomber with a ribbed collar and the gold lion above the chest.",
    "details": [
      "Regular fit",
      "Two side pockets",
      "Hand wash cold"
    ],
    "colours": [
      {
        "slug": "brown",
        "name": "Brown",
        "hex": "#4A3A31",
        "image": "/assets/bomber-brown.jpg",
        "stock": {
          "S": 1,
          "M": 2,
          "L": 2,
          "XL": 0,
          "XXL": 0
        }
      },
      {
        "slug": "oatmeal",
        "name": "Oatmeal",
        "hex": "#D6CBB8",
        "image": "/assets/bomber-beige.jpg",
        "stock": {
          "S": 0,
          "M": 1,
          "L": 1,
          "XL": 1,
          "XXL": 0
        }
      }
    ]
  },
  {
    "slug": "leather-jacket",
    "name": "Leather jacket",
    "brand": null,
    "category": "jackets",
    "price": 1400,
    "added": 16,
    "isNew": false,
    "featured": true,
    "sizes": "apparel",
    "blurb": "Clean leather jacket, zip front, stand collar. The one that finishes the outfit.",
    "details": [
      "Slim fit",
      "Full lining",
      "Specialist clean only"
    ],
    "colours": [
      {
        "slug": "black",
        "name": "Black",
        "hex": "#1B1B1D",
        "image": "/assets/leather-black.jpg",
        "stock": {
          "S": 1,
          "M": 2,
          "L": 1,
          "XL": 1,
          "XXL": 0
        }
      },
      {
        "slug": "sand",
        "name": "Sand",
        "hex": "#C8B79C",
        "image": "/assets/leather-sand.jpg",
        "stock": {
          "S": 0,
          "M": 1,
          "L": 1,
          "XL": 0,
          "XXL": 0
        }
      }
    ]
  },
  {
    "slug": "knit-slip-on",
    "name": "Knit slip-on sneaker",
    "brand": null,
    "category": "sneakers",
    "price": 1400,
    "added": 15,
    "isNew": true,
    "featured": false,
    "sizes": "shoe",
    "blurb": "Slip-on knit upper with the gold lion on the strap. No laces, no fuss.",
    "details": [
      "True to size",
      "Rubber sole",
      "Wipe clean"
    ],
    "colours": [
      {
        "slug": "black",
        "name": "Black",
        "hex": "#16171A",
        "image": "/assets/slip-black.jpg",
        "stock": {
          "40": 1,
          "41": 2,
          "42": 1,
          "43": 0,
          "44": 0,
          "45": 1
        }
      },
      {
        "slug": "navy",
        "name": "Navy",
        "hex": "#1D2B48",
        "image": "/assets/slip-navy.jpg",
        "stock": {
          "40": 0,
          "41": 1,
          "42": 2,
          "43": 1,
          "44": 1,
          "45": 0
        }
      }
    ]
  },
  {
    "slug": "boss-suede-sneaker",
    "name": "Suede sneaker",
    "brand": "BOSS",
    "category": "sneakers",
    "price": 1900,
    "added": 14,
    "isNew": false,
    "featured": false,
    "sizes": "shoe",
    "blurb": "Grey suede low-top with a gum sole, shot against the gold sign.",
    "details": [
      "True to size",
      "Suede upper",
      "Brush clean"
    ],
    "colours": [
      {
        "slug": "grey",
        "name": "Grey",
        "hex": "#9A9A98",
        "image": "/assets/boss-grey.jpg",
        "stock": {
          "40": 1,
          "41": 1,
          "42": 0,
          "43": 1,
          "44": 0,
          "45": 0
        }
      }
    ]
  },
  {
    "slug": "nike-air-force",
    "name": "Air Force 1 '07",
    "brand": "Nike",
    "category": "sneakers",
    "price": 1800,
    "added": 13,
    "isNew": false,
    "featured": true,
    "sizes": "shoe",
    "blurb": "The white leather classic, kept clean. Wears with everything on the rail.",
    "details": [
      "True to size",
      "Leather upper",
      "Wipe clean"
    ],
    "colours": [
      {
        "slug": "white",
        "name": "White",
        "hex": "#F2F1EC",
        "image": "/assets/nike-af1.jpg",
        "stock": {
          "40": 2,
          "41": 1,
          "42": 2,
          "43": 1,
          "44": 1,
          "45": 0
        }
      }
    ]
  },
  {
    "slug": "essentials-crew-set",
    "name": "Essentials crew set",
    "brand": "Essentials",
    "category": "hoodies",
    "price": 800,
    "added": 12,
    "isNew": false,
    "featured": false,
    "sizes": "apparel",
    "blurb": "Crew sweatshirt and joggers in the same dye lot. Sold as a set.",
    "details": [
      "Relaxed fit",
      "Set of two pieces",
      "Cold wash"
    ],
    "colours": [
      {
        "slug": "olive",
        "name": "Olive",
        "hex": "#7E8055",
        "image": "/assets/cat-knitwear.jpg",
        "stock": {
          "S": 1,
          "M": 2,
          "L": 1,
          "XL": 0,
          "XXL": 0
        }
      },
      {
        "slug": "tan",
        "name": "Tan",
        "hex": "#A9713A",
        "image": "/assets/look-tan-set.jpg",
        "stock": {
          "S": 0,
          "M": 1,
          "L": 1,
          "XL": 1,
          "XXL": 0
        }
      }
    ]
  },
  {
    "slug": "fleece-set",
    "name": "Fleece hoodie & trouser set",
    "brand": null,
    "category": "hoodies",
    "price": 850,
    "added": 11,
    "isNew": true,
    "featured": false,
    "sizes": "apparel",
    "blurb": "Black fleece zip hoodie and matching trousers, hung together in store.",
    "details": [
      "Regular fit",
      "Set of two pieces",
      "Cold wash"
    ],
    "colours": [
      {
        "slug": "black",
        "name": "Black",
        "hex": "#1A1B1D",
        "image": "/assets/fleece-set.jpg",
        "stock": {
          "S": 1,
          "M": 2,
          "L": 2,
          "XL": 1,
          "XXL": 0
        }
      }
    ]
  },
  {
    "slug": "gunt-hoodie",
    "name": "G.U.N.T hoodie",
    "brand": "G.U.N.T",
    "category": "hoodies",
    "price": 650,
    "added": 10,
    "isNew": false,
    "featured": false,
    "sizes": "apparel",
    "colourwaysNote": "3 colourways in store",
    "blurb": "Heavyweight pullover hoodie, three colourways on the rail.",
    "details": [
      "Relaxed fit",
      "Kangaroo pocket",
      "Cold wash"
    ],
    "colours": [
      {
        "slug": "white",
        "name": "White",
        "hex": "#E9E6DE",
        "image": "/assets/gunt-hoodie.jpg",
        "stock": {
          "S": 1,
          "M": 2,
          "L": 1,
          "XL": 0,
          "XXL": 0
        }
      },
      {
        "slug": "brown",
        "name": "Brown",
        "hex": "#6B4B33",
        "image": "/assets/gunt-hoodie.jpg",
        "stock": {
          "S": 0,
          "M": 1,
          "L": 1,
          "XL": 1,
          "XXL": 0
        }
      },
      {
        "slug": "black",
        "name": "Black",
        "hex": "#16171A",
        "image": "/assets/gunt-hoodie.jpg",
        "stock": {
          "S": 1,
          "M": 1,
          "L": 0,
          "XL": 0,
          "XXL": 1
        }
      }
    ]
  },
  {
    "slug": "astro-world-hoodie",
    "name": "Astro World hoodie",
    "brand": "Astro World",
    "category": "hoodies",
    "price": 700,
    "added": 9,
    "isNew": false,
    "featured": false,
    "sizes": "apparel",
    "colourwaysNote": "3 colourways in store",
    "blurb": "Astro World graphic hoodie, styled on the turntable in store.",
    "details": [
      "Relaxed fit",
      "Kangaroo pocket",
      "Cold wash"
    ],
    "colours": [
      {
        "slug": "red",
        "name": "Red",
        "hex": "#A8322A",
        "image": "/assets/astro-hoodie.jpg",
        "stock": {
          "S": 1,
          "M": 1,
          "L": 1,
          "XL": 0,
          "XXL": 0
        }
      },
      {
        "slug": "black",
        "name": "Black",
        "hex": "#16171A",
        "image": "/assets/astro-hoodie.jpg",
        "stock": {
          "S": 0,
          "M": 2,
          "L": 1,
          "XL": 1,
          "XXL": 0
        }
      },
      {
        "slug": "white",
        "name": "White",
        "hex": "#EFEDE6",
        "image": "/assets/astro-hoodie.jpg",
        "stock": {
          "S": 1,
          "M": 0,
          "L": 1,
          "XL": 0,
          "XXL": 1
        }
      }
    ]
  },
  {
    "slug": "disrob-bomber",
    "name": "DISROB bomber jacket",
    "brand": "DISROB",
    "category": "jackets",
    "price": 1000,
    "added": 8,
    "isNew": false,
    "featured": false,
    "sizes": "apparel",
    "blurb": "Beige bomber photographed on the wood table, gold sign behind.",
    "details": [
      "Regular fit",
      "Zip front",
      "Cold wash"
    ],
    "colours": [
      {
        "slug": "beige",
        "name": "Beige",
        "hex": "#C3A98A",
        "image": "/assets/disrob-bomber.jpg",
        "stock": {
          "S": 1,
          "M": 2,
          "L": 1,
          "XL": 1,
          "XXL": 0
        }
      }
    ]
  },
  {
    "slug": "ck-trunk-3pack",
    "name": "Trunk 3-pack",
    "brand": "Calvin Klein",
    "category": "underwear",
    "price": 300,
    "added": 7,
    "isNew": false,
    "featured": false,
    "sizes": "apparel",
    "blurb": "Calvin Klein trunks, three to a pack, stacked under the neon sign.",
    "details": [
      "Stretch cotton",
      "3 pairs per pack",
      "Machine wash cold"
    ],
    "colours": [
      {
        "slug": "black",
        "name": "Black",
        "hex": "#17181A",
        "image": "/assets/ck-trunks.jpg",
        "stock": {
          "S": 2,
          "M": 3,
          "L": 2,
          "XL": 1,
          "XXL": 0
        }
      }
    ]
  },
  {
    "slug": "ribbed-half-zip-knit",
    "name": "Ribbed half-zip knit",
    "brand": null,
    "category": "knitwear",
    "price": 950,
    "added": 6,
    "isNew": true,
    "featured": true,
    "sizes": "apparel",
    "colourwaysNote": "3 colourways on the rail",
    "blurb": "Ribbed knit polo with a half zip, hanging in three colourways.",
    "details": [
      "Regular fit",
      "Half zip",
      "Hand wash cold"
    ],
    "colours": [
      {
        "slug": "teal",
        "name": "Teal",
        "hex": "#2E5F6B",
        "image": "/assets/knit-halfzip.jpg",
        "stock": {
          "S": 1,
          "M": 2,
          "L": 1,
          "XL": 0,
          "XXL": 0
        }
      },
      {
        "slug": "cream",
        "name": "Cream",
        "hex": "#D9CBB4",
        "image": "/assets/knit-halfzip.jpg",
        "stock": {
          "S": 0,
          "M": 1,
          "L": 2,
          "XL": 1,
          "XXL": 0
        }
      },
      {
        "slug": "black",
        "name": "Black",
        "hex": "#1A1B1D",
        "image": "/assets/knit-halfzip.jpg",
        "stock": {
          "S": 1,
          "M": 1,
          "L": 1,
          "XL": 1,
          "XXL": 1
        }
      }
    ]
  },
  {
    "slug": "textured-crew-knit",
    "name": "Textured crew knit",
    "brand": null,
    "category": "knitwear",
    "price": 900,
    "added": 5,
    "isNew": false,
    "featured": false,
    "sizes": "apparel",
    "colourwaysNote": "3 colourways on the rail",
    "blurb": "Bouclé-textured crew neck in cream, black and grey.",
    "details": [
      "Regular fit",
      "Ribbed neck and cuffs",
      "Hand wash cold"
    ],
    "colours": [
      {
        "slug": "cream",
        "name": "Cream",
        "hex": "#D8CBAF",
        "image": "/assets/knit-crewtex.jpg",
        "stock": {
          "S": 1,
          "M": 2,
          "L": 1,
          "XL": 0,
          "XXL": 0
        }
      },
      {
        "slug": "black",
        "name": "Black",
        "hex": "#1B1C1E",
        "image": "/assets/knit-crewtex.jpg",
        "stock": {
          "S": 0,
          "M": 1,
          "L": 1,
          "XL": 1,
          "XXL": 0
        }
      },
      {
        "slug": "grey",
        "name": "Grey",
        "hex": "#8E8E8C",
        "image": "/assets/knit-crewtex.jpg",
        "stock": {
          "S": 1,
          "M": 1,
          "L": 0,
          "XL": 1,
          "XXL": 0
        }
      }
    ]
  },
  {
    "slug": "fine-crew-knit",
    "name": "Fine-gauge crew knit",
    "brand": null,
    "category": "knitwear",
    "price": 850,
    "added": 4,
    "isNew": false,
    "featured": false,
    "sizes": "apparel",
    "colourwaysNote": "3 colourways on the rail",
    "blurb": "Light crew neck in camel, navy and burgundy. Layers under a jacket.",
    "details": [
      "Regular fit",
      "Fine gauge",
      "Hand wash cold"
    ],
    "colours": [
      {
        "slug": "camel",
        "name": "Camel",
        "hex": "#A87C4E",
        "image": "/assets/knit-crewfine.jpg",
        "stock": {
          "S": 1,
          "M": 1,
          "L": 1,
          "XL": 1,
          "XXL": 0
        }
      },
      {
        "slug": "navy",
        "name": "Navy",
        "hex": "#232B3E",
        "image": "/assets/knit-crewfine.jpg",
        "stock": {
          "S": 0,
          "M": 2,
          "L": 1,
          "XL": 0,
          "XXL": 1
        }
      },
      {
        "slug": "burgundy",
        "name": "Burgundy",
        "hex": "#6B2231",
        "image": "/assets/knit-crewfine.jpg",
        "stock": {
          "S": 1,
          "M": 0,
          "L": 1,
          "XL": 0,
          "XXL": 0
        }
      }
    ]
  },
  {
    "slug": "look-grey-bomber",
    "name": "Grey bomber look",
    "brand": null,
    "category": "looks",
    "price": 4150,
    "added": 3,
    "isNew": false,
    "featured": false,
    "sizes": "apparel",
    "blurb": "Grey knit bomber, dark jeans, white tee and grey suede sneakers.",
    "details": [
      "Four pieces",
      "Choose your size for the jacket",
      "Tell us your trouser size at checkout"
    ],
    "colours": [
      {
        "slug": "grey",
        "name": "Grey",
        "hex": "#8C8C8A",
        "image": "/assets/look-grey-1.jpg",
        "stock": {
          "S": 1,
          "M": 1,
          "L": 1,
          "XL": 0,
          "XXL": 0
        }
      }
    ]
  },
  {
    "slug": "look-grey-patch-jeans",
    "name": "Grey bomber & patch jeans look",
    "brand": null,
    "category": "looks",
    "price": 4250,
    "added": 2,
    "isNew": false,
    "featured": false,
    "sizes": "apparel",
    "blurb": "The grey bomber again, this time with patch jeans and navy sneakers.",
    "details": [
      "Four pieces",
      "Choose your size for the jacket",
      "Tell us your trouser size at checkout"
    ],
    "colours": [
      {
        "slug": "grey",
        "name": "Grey",
        "hex": "#8C8C8A",
        "image": "/assets/look-grey-2.jpg",
        "stock": {
          "S": 1,
          "M": 2,
          "L": 1,
          "XL": 0,
          "XXL": 0
        }
      }
    ]
  },
  {
    "slug": "look-brown-bomber",
    "name": "Brown bomber look",
    "brand": null,
    "category": "looks",
    "price": 4150,
    "added": 1,
    "isNew": false,
    "featured": false,
    "sizes": "apparel",
    "blurb": "Brown knit bomber, black patch jeans, white tee and white sneakers.",
    "details": [
      "Four pieces",
      "Choose your size for the jacket",
      "Tell us your trouser size at checkout"
    ],
    "colours": [
      {
        "slug": "brown",
        "name": "Brown",
        "hex": "#6B4B33",
        "image": "/assets/look-brown.jpg",
        "stock": {
          "S": 1,
          "M": 1,
          "L": 1,
          "XL": 1,
          "XXL": 0
        }
      }
    ]
  }
];

export const STYLES_BY_SLUG = Object.fromEntries(STYLES.map((s) => [s.slug, s]));
