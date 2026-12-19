/**
 * Hotel Celebrations — Wine & Dine (A Venture of Takalikar Group)
 * Verified Business Data, Complete Food Menu & Wine/Bar Catalogue
 */

export const HOTEL_DATA = {
  brand: {
    name: "Hotel Celebrations",
    subtitle: "Wine & Dine",
    venture: "A Venture of Takalikar Group",
    tagline: "Solapur's Premier Wine, Tandoor & Family Dining Destination",
    legalName: "M/s. Hotel Celebration",
    proprietor: "Shri. Abhijeet Ajit Takalikar",
    manager: "Ravikant M. Kyadas",
    hospitalityPartner: "Neelam",
    address: "Plot No. 3 & 4, Sindhu Vihar, Vijapur Road, Jule Solapur, Solapur, Maharashtra - 413004",
    shortAddress: "Plot No. 3 & 4, Sindhu Vihar, Vijapur Road, Jule Solapur",
    phonePrimary: "+91 86983 43333",
    whatsappNumber: "918698343333",
    phoneAlt1: "+91 96043 02888",
    phoneAlt2: "+91 77220 33899",
    landline: "0217-2302888",
    email: "celebrations.sol@gmail.com",
    fssai: "11517041000950",
    fssaiValidUpto: "30-10-2029",
    gstin: "27ABXPT2317H2Z4",
    mapQuery: "Hotel+Celebrations+Sindhu+Vihar+Vijapur+Road+Jule+Solapur+413004"
  },

  foodCategories: [
    {
      id: "veg-tandoor",
      title: "Veg Tandoor Starters",
      diet: "veg",
      subtitle: "Charcoal-grilled skewers & aromatic house marinades",
      items: [
        { name: "Paneer Pahadi Tikka", price: 310, diet: "veg", special: true, note: "Herb & mint marinated cottage cheese" },
        { name: "Paneer Tikka Makhmali", price: 310, diet: "veg", note: "Creamy cashew & saffron glaze" },
        { name: "Paneer Tikka Reshmi", price: 310, diet: "veg", note: "Silky spiced char-grilled paneer" },
        { name: "Subzi Sheek Kabab", price: 310, diet: "veg", note: "Minced garden vegetables on skewers" },
        { name: "Paneer Banjara Kabab", price: 310, diet: "veg", note: "Rustic spiced smoky tandoor tikka" },
        { name: "Veg Tandoor Platters", price: 900, diet: "veg", special: true, note: "Assorted signature vegetarian kebabs for the table" }
      ]
    },
    {
      id: "indian-veg",
      title: "Indian Main Course (Veg)",
      diet: "veg",
      subtitle: "Rich curries, authentic Maharashtrian classics & slow-simmered dals",
      items: [
        { name: "Veg Dharbar (2 Subzi)", price: 450, diet: "veg", special: true, note: "Dual-curry royal vegetarian platter" },
        { name: "Celebration Paneer Roll Masala", price: 350, diet: "veg", special: true, note: "Chef's house signature rolled paneer" },
        { name: "Celebration Special Veg Jaipuri", price: 220, diet: "veg", special: true, note: "Signature spiced medley with crispy papad" },
        { name: "Maharashtrian Special Pithla", price: 200, diet: "veg", special: true, note: "Traditional Solapur homestyle besan pithla" },
        { name: "Paneer Kadai", price: 280, diet: "veg" },
        { name: "Saag Paneer Malaiwala", price: 280, diet: "veg" },
        { name: "Paneer Tikka Masala", price: 280, diet: "veg" },
        { name: "Paneer Bhurji", price: 280, diet: "veg" },
        { name: "Paneer Aurangabadi", price: 300, diet: "veg" },
        { name: "Navratan Korma", price: 380, diet: "veg" },
        { name: "Methi Mutter Malai", price: 380, diet: "veg" },
        { name: "Dum Aloo Masala", price: 280, diet: "veg" },
        { name: "Lasuni Methi", price: 280, diet: "veg" },
        { name: "Veg Patiyala", price: 380, diet: "veg" },
        { name: "Malai Kofta", price: 380, diet: "veg" },
        { name: "Kaju Curry / Masala", price: 380, diet: "veg" },
        { name: "Veg Bhoona Masala", price: 280, diet: "veg" },
        { name: "Veg Anjana", price: 380, diet: "veg" },
        { name: "Sikki Saag Makai", price: 270, diet: "veg" },
        { name: "Malvani Drumstick Masala", price: 250, diet: "veg" },
        { name: "Dal Tadka", price: 230, diet: "veg" },
        { name: "Dal Kolhapuri", price: 230, diet: "veg" },
        { name: "Butter Dal Fry", price: 210, diet: "veg" },
        { name: "Desi Dal Kanda", price: 220, diet: "veg" },
        { name: "Lasooni Methi Dal Tadka", price: 220, diet: "veg" },
        { name: "Classic Dal Makhani", price: 220, diet: "veg" },
        { name: "Royal Tamatar Masala", price: 220, diet: "veg" },
        { name: "Royal Baingan Masala", price: 220, diet: "veg" },
        { name: "Smoky Baingan Bharta", price: 220, diet: "veg" },
        { name: "Crispy Khatri Potato Dry", price: 220, diet: "veg" },
        { name: "Amritsari Chana Masala", price: 220, diet: "veg" },
        { name: "Jaipuri Crispy Bhindi Fry", price: 220, diet: "veg" },
        { name: "Rajasthani Bhindi Masala", price: 220, diet: "veg" },
        { name: "Royal Stuffed Tomato Masala", price: 220, diet: "veg" },
        { name: "Royal Stuffed Capsicum Masala", price: 220, diet: "veg" },
        { name: "Pakoda Kadhi", price: 220, diet: "veg" }
      ]
    },
    {
      id: "chinese-veg",
      title: "Chinese Main Course (Veg)",
      diet: "veg",
      subtitle: "Wok-tossed Indo-Chinese favourites",
      items: [
        { name: "Choice Of Garlic Sauce (Veg Balls / Paneer / Mushroom / Baby Corn)", price: 270, diet: "veg" },
        { name: "Choice Of Manchurian Gravy (Veg Balls / Paneer / Mushroom / Gobi)", price: 270, diet: "veg" },
        { name: "Choice Of Szechwan Sauce Gravy (Veg Balls / Paneer / Mushroom / Babycorn)", price: 270, diet: "veg" },
        { name: "Veg Fried Rice / Hakka Noodles", price: 280, diet: "veg" },
        { name: "Veg Triple Fried Rice", price: 320, diet: "veg" }
      ]
    },
    {
      id: "nonveg-tandoor",
      title: "Celebrations Special — Non-Veg Tandoor",
      diet: "nonveg",
      subtitle: "Signature charcoal starters from our Tandoor kitchen",
      items: [
        { name: "Chicken Sheek Kabab", price: 450, diet: "nonveg", special: true },
        { name: "Lazeez Murg Tandoori", price: 380, diet: "nonveg", special: true },
        { name: "Murg Tikka", price: 380, diet: "nonveg" },
        { name: "Murg Reshmi Kabab", price: 380, diet: "nonveg" },
        { name: "Murg Tangadi Kabab", price: 380, diet: "nonveg" },
        { name: "Murg Banjara Kabab", price: 380, diet: "nonveg" },
        { name: "Chicken Garlic Tikka", price: 380, diet: "nonveg" },
        { name: "Tandoori Wings", price: 299, diet: "nonveg" },
        { name: "Chicken Pahadi Tikka", price: 380, diet: "nonveg" },
        { name: "Fish / Prawns Tikka", price: 480, diet: "nonveg", special: true }
      ]
    },
    {
      id: "tandoor-khazana",
      title: "Tandoor Ka Khazana",
      diet: "nonveg",
      subtitle: "Royal house-specialty kebabs, coastal tawa & sharing platters",
      items: [
        { name: "Chicken Dongri", price: 420, diet: "nonveg", special: true },
        { name: "Chicken Mumtaz", price: 480, diet: "nonveg", special: true },
        { name: "Chicken Coriander Kabab", price: 420, diet: "nonveg" },
        { name: "Chicken Bhurra", price: 420, diet: "nonveg" },
        { name: "Malai Tangadi Kabab", price: 480, diet: "nonveg" },
        { name: "Tandoori Pomfret", price: 750, diet: "nonveg", special: true },
        { name: "Surmai Tava Fry", price: 600, diet: "nonveg", special: true },
        { name: "Non Veg Tandoori Platter", price: 1100, diet: "nonveg", special: true, note: "Grand sharing feast of house kebabs" }
      ]
    },
    {
      id: "main-chicken",
      title: "Main Course (Chicken)",
      diet: "nonveg",
      subtitle: "Aromatic gravies plus Half & Full group handis",
      items: [
        { name: "Chicken Tikka Masala", price: 380, diet: "nonveg" },
        { name: "Chicken Tava Masala", price: 380, diet: "nonveg" },
        { name: "Chicken Malwani", price: 360, diet: "nonveg" },
        { name: "Chicken Rogan Josh", price: 380, diet: "nonveg" },
        { name: "Chicken Nawabi", price: 380, diet: "nonveg" },
        { name: "Butter Chicken", price: 400, diet: "nonveg", special: true },
        { name: "Chicken Chatpata (Boneless)", price: 400, diet: "nonveg" },
        { name: "Chicken Rara", price: 400, diet: "nonveg" },
        { name: "Chicken Rara (Half / Full Handi)", price: 800, priceAlt: "800 / 1600", diet: "nonveg", note: "Half ₹800 • Full ₹1600" },
        { name: "Chicken Malawani (Half / Full Handi)", price: 800, priceAlt: "800 / 1500", diet: "nonveg", note: "Half ₹800 • Full ₹1500" },
        { name: "Chicken Chettinad (Half / Full Handi)", price: 800, priceAlt: "800 / 1500", diet: "nonveg", note: "Half ₹800 • Full ₹1500" },
        { name: "Butter Chicken (Half / Full Handi)", price: 950, priceAlt: "950 / 1800", diet: "nonveg", special: true, note: "Half ₹950 • Full ₹1800" }
      ]
    },
    {
      id: "main-mutton",
      title: "Main Course (Mutton)",
      diet: "nonveg",
      subtitle: "Slow-braised regional & Mughlai mutton classics",
      items: [
        { name: "Mutton Masala", price: 450, diet: "nonveg" },
        { name: "Mutton Malawani", price: 450, diet: "nonveg", special: true },
        { name: "Mutton Rogan Josh", price: 450, diet: "nonveg" },
        { name: "Kheema Unde", price: 450, diet: "nonveg", special: true },
        { name: "Mutton Dibba", price: 450, diet: "nonveg" },
        { name: "Mutton Ghee Roast Dry", price: 450, diet: "nonveg", special: true },
        { name: "Non Veg Gravy", price: 160, diet: "nonveg" },
        { name: "Mutton Malawani (Half / Full Handi)", price: 900, priceAlt: "900 / 1800", diet: "nonveg", note: "Half ₹900 • Full ₹1800" },
        { name: "Mutton Dibba (Half / Full Handi)", price: 900, priceAlt: "900 / 1800", diet: "nonveg", note: "Half ₹900 • Full ₹1800" }
      ]
    },
    {
      id: "seafood",
      title: "Sea Food",
      diet: "nonveg",
      subtitle: "Fresh coastal fish & prawns prepared to order",
      items: [
        { name: "Fish Tava Masala", price: 490, diet: "nonveg" },
        { name: "Surmai Curry", price: 560, diet: "nonveg", special: true },
        { name: "Prawns Tava Masala", price: 560, diet: "nonveg" },
        { name: "Prawns Rogan Josh", price: 560, diet: "nonveg" },
        { name: "Fish Curry Boneless", price: 480, diet: "nonveg" },
        { name: "Pomfret Fry or Curry", price: 750, diet: "nonveg", special: true }
      ]
    },
    {
      id: "egg-course",
      title: "Egg Main Course",
      diet: "egg",
      subtitle: "Hearty spiced egg curries & quick plates",
      items: [
        { name: "Egg Curry", price: 250, diet: "egg" },
        { name: "Egg Patiyala", price: 350, diet: "egg" },
        { name: "Boiled Egg", price: 60, diet: "egg" },
        { name: "Egg Omelette Masala", price: 110, diet: "egg" },
        { name: "Egg Masala", price: 250, diet: "egg" },
        { name: "Egg Bhurji", price: 200, diet: "egg" },
        { name: "Half Fry Egg", price: 80, diet: "egg" }
      ]
    },
    {
      id: "chinese-nonveg",
      title: "Chinese Non-Veg Main Course",
      diet: "nonveg",
      subtitle: "Sizzling wok-tossed rice & noodles",
      items: [
        { name: "Chicken Fried Rice", price: 380, diet: "nonveg" },
        { name: "Chicken Hakka Noodles", price: 380, diet: "nonveg" },
        { name: "Singapori Chicken Fried Rice", price: 380, diet: "nonveg" },
        { name: "Singapori Chicken Noodles", price: 380, diet: "nonveg" },
        { name: "Prawns Hakka Noodles", price: 480, diet: "nonveg" },
        { name: "Prawns Fried Rice", price: 480, diet: "nonveg" },
        { name: "Egg Fried Rice", price: 270, diet: "egg" },
        { name: "Chicken SZ Triple Fried Rice", price: 420, diet: "nonveg" }
      ]
    },
    {
      id: "rice-veg",
      title: "Veg Rice & Pulao",
      diet: "veg",
      subtitle: "Fragrant basmati rice & comforting khichadi",
      items: [
        { name: "Jeera Rice", price: 210, diet: "veg" },
        { name: "Plain Rice", price: 140, diet: "veg" },
        { name: "Dal Khichadi", price: 230, diet: "veg" },
        { name: "Lemon Rice", price: 210, diet: "veg" },
        { name: "Masala Rice", price: 230, diet: "veg" },
        { name: "Veg Pulav", price: 230, diet: "veg" },
        { name: "Kashmiri Pulav", price: 240, diet: "veg" },
        { name: "Veg Biryani", price: 260, diet: "veg" },
        { name: "Half Rice", price: 120, diet: "veg" }
      ]
    },
    {
      id: "rice-nonveg",
      title: "Biryani & Rice (Non-Veg)",
      diet: "nonveg",
      subtitle: "Dum-cooked basmati biryanis sealed with whole spices",
      items: [
        { name: "Celebrations Spl. Biryani", price: 650, diet: "nonveg", special: true, note: "Signature house feast biryani" },
        { name: "Chicken Biryani", price: 360, diet: "nonveg" },
        { name: "Mutton Biryani", price: 420, diet: "nonveg", special: true },
        { name: "Egg Biryani", price: 290, diet: "egg" },
        { name: "Fish Biryani (Boneless)", price: 480, diet: "nonveg" },
        { name: "Prawns Biryani", price: 480, diet: "nonveg" },
        { name: "Chicken Tikka Biryani", price: 480, diet: "nonveg" }
      ]
    },
    {
      id: "roti",
      title: "Roti & Solapur Bhakri",
      diet: "veg",
      subtitle: "Tandoori naans, parathas & authentic Jawari rotis",
      items: [
        { name: "Chapati", price: 25, diet: "veg" },
        { name: "Jawari Roti", price: 35, diet: "veg", special: true },
        { name: "Kadak Jawari Roti", price: 25, diet: "veg", special: true },
        { name: "Butter Chapati", price: 35, diet: "veg" },
        { name: "Tandoori Roti", price: 40, diet: "veg" },
        { name: "Butter Roti", price: 45, diet: "veg" },
        { name: "Methi Roti", price: 50, diet: "veg" },
        { name: "Lacchedar Paratha", price: 55, diet: "veg" },
        { name: "Plain Naan", price: 80, diet: "veg" },
        { name: "Butter Naan", price: 90, diet: "veg" },
        { name: "Lasuni Naan", price: 110, diet: "veg" },
        { name: "Cheese Garlic Naan", price: 140, diet: "veg", special: true },
        { name: "Tava Paratha", price: 35, diet: "veg" },
        { name: "Roti Ki Tokari (5 Nos)", price: 280, diet: "veg", special: true, note: "Assorted bread basket for groups" }
      ]
    },
    {
      id: "raita",
      title: "Raita & Fresh Salad",
      diet: "veg",
      subtitle: "Cooling accompaniments",
      items: [
        { name: "Mix Raita", price: 110, diet: "veg" },
        { name: "Boondi Raita", price: 110, diet: "veg" },
        { name: "Curd", price: 60, diet: "veg" },
        { name: "Mix Salad", price: 70, diet: "veg" }
      ]
    },
    {
      id: "desserts",
      title: "Sweets, Desserts & Cold Beverages",
      diet: "veg",
      subtitle: "Ice creams, sundaes, shakes & classic coolers",
      items: [
        { name: "Royal Sundae Ice Cream", price: 220, diet: "veg", special: true },
        { name: "Ice Cream With Hot Chocolate Sauce", price: 160, diet: "veg" },
        { name: "Ice Cream (Butterscotch / Dry Fruit / Chocolate)", price: 120, diet: "veg" },
        { name: "Ice Cream (Vanilla / Strawberry / Mango)", price: 100, diet: "veg" },
        { name: "Milk Shakes With Ice Creams", price: 210, diet: "veg" },
        { name: "Milk Shakes", price: 170, diet: "veg" },
        { name: "Cold Coffee With Ice Cream", price: 196, diet: "veg" },
        { name: "Cold Coffee", price: 140, diet: "veg" },
        { name: "Lassi (Sweet / Salted)", price: 90, diet: "veg" },
        { name: "Butter Milk (Plain / Masala)", price: 98, diet: "veg" },
        { name: "Redbull", price: 190, diet: "veg" },
        { name: "Aerated Water", price: 30, diet: "veg" },
        { name: "Mineral Water", price: 25, diet: "veg" }
      ]
    }
  ],

  barPegs: {
    scotch: [
      { name: "Talisker", p180: 2920, p90: 1460, p60: 980, p30: 490 },
      { name: "Glenfiddich", p180: 2650, p90: 1325, p60: 890, p30: 450 },
      { name: "Singleton", p180: 2400, p90: 1200, p60: 800, p30: 400 },
      { name: "Gentleman Jack", p180: 2080, p90: 1040, p60: 690, p30: 345 },
      { name: "J.W Double Black", p180: 2160, p90: 1080, p60: 720, p30: 360 },
      { name: "Amrut Fusion", p180: 2080, p90: 1040, p60: 695, p30: 350 },
      { name: "J.W Black Label", p180: 1950, p90: 975, p60: 650, p30: 325 },
      { name: "Chivas Regal", p180: 1920, p90: 960, p60: 640, p30: 320 },
      { name: "Jack Daniel's", p180: 1550, p90: 775, p60: 520, p30: 260 },
      { name: "Black Dog Gold", p180: 1360, p90: 680, p60: 455, p30: 230 },
      { name: "Teachers 50", p180: 1360, p90: 680, p60: 460, p30: 230 },
      { name: "Jameson", p180: 1360, p90: 680, p60: 455, p30: 230 },
      { name: "Jim Beam", p180: 1280, p90: 640, p60: 430, p30: 215 },
      { name: "J W Blonde", p180: 1180, p90: 590, p60: 395, p30: 200 },
      { name: "Black And White", p180: 1170, p90: 585, p60: 390, p30: 200 },
      { name: "Teachers", p180: 1150, p90: 575, p60: 390, p30: 195 },
      { name: "100 Pipers", p180: 1120, p90: 560, p60: 380, p30: 190 },
      { name: "Black Dog Centenary", p180: 1120, p90: 560, p60: 380, p30: 190 },
      { name: "Ballantine's", p180: 1090, p90: 545, p60: 365, p30: 185 },
      { name: "Vat 69", p180: 1090, p90: 545, p60: 365, p30: 185 },
      { name: "Red Label", p180: 1040, p90: 520, p60: 350, p30: 175 },
      { name: "Dewars", p180: 1020, p90: 510, p60: 340, p30: 170 },
      { name: "Glenwalk", p180: 960, p90: 480, p60: 320, p30: 160 },
      { name: "J&B Rare", p180: 920, p90: 460, p60: 310, p30: 155 },
      { name: "William Lawsons", p180: 800, p90: 400, p60: 270, p30: 135 },
      { name: "Magintosh", p180: 680, p90: 340, p60: 230, p30: 115 }
    ],
    premiumWhisky: [
      { name: "Antiquity Blue", p180: 690, p90: 345, p60: 230, p30: 115 },
      { name: "Blenders Pride Rare", p180: 675, p90: 340, p60: 225, p30: 115 },
      { name: "Signature Premium", p180: 640, p90: 320, p60: 220, p30: 110 },
      { name: "Oaksmith Gold", p180: 640, p90: 320, p60: 220, p30: 110 },
      { name: "Blenders Pride", p180: 610, p90: 305, p60: 205, p30: 105 },
      { name: "Signature", p180: 610, p90: 305, p60: 200, p30: 100 },
      { name: "American Pride", p180: 550, p90: 225, p60: 190, p30: 95 },
      { name: "Oaksmith Silver", p180: 530, p90: 265, p60: 180, p30: 90 },
      { name: "Royal Green", p180: 420, p90: 210, p60: 140, p30: 70 },
      { name: "Royal Challenge", p180: 400, p90: 200, p60: 140, p30: 70 }
    ],
    deluxeWhisky: [
      { name: "Royal Stag Select", p180: 480, p90: 240, p60: 160, p30: 80 },
      { name: "Royal Stag", p180: 400, p90: 200, p60: 135, p30: 70 },
      { name: "B7", p180: 400, p90: 200, p60: 140, p30: 70 },
      { name: "No.1 Whisky", p180: 350, p90: 175, p60: 120, p30: 60 }
    ],
    vodkaRumBrandyGin: [
      { type: "Vodka", name: "Absolut", p180: 1200, p90: 600, p60: 400, p30: 200 },
      { type: "Vodka", name: "Smirnoff Flavored", p180: 710, p90: 355, p60: 240, p30: 120 },
      { type: "Vodka", name: "Smirnoff", p180: 680, p90: 340, p60: 330, p30: 165 },
      { type: "Vodka", name: "White Mischief", p180: 450, p90: 225, p60: 150, p30: 75 },
      { type: "Vodka", name: "Magic Moments Flavored", p180: 450, p90: 225, p60: 150, p30: 75 },
      { type: "Vodka", name: "Magic Moments", p180: 450, p90: 225, p60: 150, p30: 75 },
      { type: "Vodka", name: "Romano", p180: 350, p90: 175, p60: 120, p30: 60 },
      { type: "Rum", name: "Bacardi Flavored", p180: 710, p90: 355, p60: 240, p30: 120 },
      { type: "Rum", name: "Bacardi (White)", p180: 680, p90: 340, p60: 230, p30: 115 },
      { type: "Rum", name: "Old Monk Flavored", p180: 520, p90: 260, p60: 175, p30: 90 },
      { type: "Rum", name: "Old Monk Coffee", p180: 520, p90: 260, p60: 175, p30: 90 },
      { type: "Rum", name: "Bacardi Black", p180: 400, p90: 200, p60: 140, p30: 70 },
      { type: "Rum", name: "Old Monk", p180: 345, p90: 175, p60: 115, p30: 60 },
      { type: "Rum", name: "Mc Dowell's Rum", p180: 330, p90: 165, p60: 110, p30: 55 },
      { type: "Brandy", name: "I Mansion House", p180: 550, p90: 275, p60: 190, p30: 95 },
      { type: "Brandy", name: "Honey Bee", p180: 350, p90: 175, p60: 120, p30: 60 },
      { type: "Gin", name: "Blue Bird Gin", p180: 370, p90: 185, p60: 125, p30: 65 }
    ],
    beerStrong: [
      { name: "Budweiser Magnum", p650: 420, p330: 290 },
      { name: "Carlsberg Strong", p650: 420, p330: null },
      { name: "Tuborg Classic", p650: 390, p330: null },
      { name: "Tuborg Strong", p650: 320, p330: 220 },
      { name: "K F Strong", p650: 320, p330: 220 },
      { name: "Tuborg Can (500ml)", p650: 235, p330: null, customLabel: "500ml" }
    ],
    beerMild: [
      { name: "Heineken", p650: 420, p330: null },
      { name: "Budweiser", p650: 392, p330: 270 },
      { name: "Carlsberg", p650: 390, p330: null },
      { name: "K F Ultra", p650: 390, p330: null },
      { name: "K F Mild", p650: 320, p330: 220 },
      { name: "Tuborg", p650: 320, p330: 220 },
      { name: "Corona (330ml)", p650: null, p330: 320 },
      { name: "Tuborg Strong Tin (500ml)", p650: null, p330: 240, customLabel: "500ml" },
      { name: "Bacardi Breezer (275ml)", p650: null, p330: 240, customLabel: "275ml" }
    ],
    wine: [
      { name: "Sula Wine", p750: 1680, p180: 420, p90: 210, p60: 140, p30: 70 },
      { name: "Classic Shiraz", p750: 1060, p180: 265, p90: 135, p60: 90, p30: 45 }
    ],
    cocktails: [
      { name: "Long Island Tea", price: 600 },
      { name: "Spice Whisky", price: 390 },
      { name: "Blue Lagoon", price: 390 },
      { name: "Mojito", price: 390 },
      { name: "Red Wine Sangria", price: 390 },
      { name: "Pina Colada", price: 390 },
      { name: "Margarita", price: 390 },
      { name: "Cosmopolitan", price: 390 }
    ],
    mocktails: [
      { name: "Dark Moon", price: 210 },
      { name: "Orange & Rossmojito", price: 170 },
      { name: "Watermelon Spritzer", price: 170 },
      { name: "Strawberry Sunrise", price: 170 },
      { name: "Pina Colada (Zero-Proof)", price: 160 },
      { name: "Virgin Mojito", price: 160 },
      { name: "Passion Fruit Martini (Zero-Proof)", price: 160 },
      { name: "Guava Chilly", price: 160 },
      { name: "Green Apple", price: 160 },
      { name: "Blue Berry", price: 160 },
      { name: "Blue Lagoon (Zero-Proof)", price: 160 }
    ]
  }
};

export function waUrl(message) {
  return `https://wa.me/${HOTEL_DATA.brand.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function formatINR(amount) {
  return "₹" + Number(amount).toLocaleString("en-IN");
}
