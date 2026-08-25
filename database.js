/* =========================================================
   STYLEX DATABASE
   300 TA MAHSULOT
   ========================================================= */

const products = [];

let productId = 1;

/* =========================================================
   RASM GENERATOR
   Har bir mahsulotga o'z kategoriyasiga mos rasm beradi.
   ========================================================= */

const imageSources = {
  glasses: [
    "https://images.unsplash.com/photo-1511499767150-a48a237f0083",
    "https://images.unsplash.com/photo-1508296695146-257a814070b4",
    "https://images.unsplash.com/photo-1577803645773-f96470509666",
    "https://images.unsplash.com/photo-1572635196237-14b3f281503f",
  ],

  hats: [
    "https://images.unsplash.com/photo-1521369909029-2afed882baee",
    "https://images.unsplash.com/photo-1588850561407-ed78c282e89b",
    "https://images.unsplash.com/photo-1575428652377-a2d80e2277fc",
    "https://images.unsplash.com/photo-1556306535-38febf6782e7",
  ],

  men: [
    "https://images.unsplash.com/photo-1617127365659-c47fa864d8bc",
    "https://images.unsplash.com/photo-1596755389378-c31d21fd1273",
    "https://images.unsplash.com/photo-1516826957135-700dedea698c",
    "https://images.unsplash.com/photo-1610652492500-ded49ceeb378",
    "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf",
  ],

  women: [
    "https://images.unsplash.com/photo-1496747611176-843222e1e57c",
    "https://images.unsplash.com/photo-1483985988355-763728e1935b",
    "https://images.unsplash.com/photo-1529139574466-a303027c1d8b",
    "https://images.unsplash.com/photo-1539109136881-3be0616acf4b",
    "https://images.unsplash.com/photo-1485968579580-b6d095142e6e",
  ],

  shoes: [
    "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
    "https://images.unsplash.com/photo-1549298916-b41d501d3772",
    "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2",
    "https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3",
    "https://images.unsplash.com/photo-1460353581641-37baddab0fa2",
  ],
};

/* =========================================================
   NOMLAR
   ========================================================= */

const names = {
  glasses: [
    "Classic Black",
    "Urban Vision",
    "Retro Frame",
    "Premium Glass",
    "Street Vision",
    "Modern Shade",
    "Crystal Frame",
    "Black Edition",
    "Silver Frame",
    "Golden Frame",
  ],

  hats: [
    "Classic Cap",
    "Urban Cap",
    "Premium Hat",
    "Street Cap",
    "Sport Cap",
    "Daily Hat",
    "Black Cap",
    "Vintage Hat",
    "Summer Cap",
    "Classic Bucket",
  ],

  men: [
    "Premium Hoodie",
    "Urban T-Shirt",
    "Classic Shirt",
    "Oversize T-Shirt",
    "Street Jacket",
    "Premium Jacket",
    "Casual Shirt",
    "Denim Jacket",
    "Sport Hoodie",
    "Classic Polo",
    "Modern Sweatshirt",
    "Daily T-Shirt",
  ],

  women: [
    "Elegant Dress",
    "Classic Blouse",
    "Premium Dress",
    "Urban Jacket",
    "Casual Dress",
    "Modern Top",
    "Oversize Hoodie",
    "Classic Skirt",
    "Denim Jacket",
    "Summer Dress",
    "Elegant Shirt",
    "Fashion Top",
  ],

  shoes: [
    "Air Street",
    "Urban Runner",
    "Classic Sneaker",
    "Premium Runner",
    "Sport Edition",
    "Daily Sneaker",
    "Street Force",
    "Modern Runner",
    "Classic Boot",
    "Urban Boot",
    "Summer Sneaker",
    "Premium Shoe",
  ],
};

/* =========================================================
   RANG / VARIANTLAR
   ========================================================= */

const colors = [
  "Qora",
  "Oq",
  "Kulrang",
  "Ko‘k",
  "Yashil",
  "Qizil",
  "Bej",
  "Jigarrang",
];

const sizes = ["XS", "S", "M", "L", "XL", "XXL"];

const shoeSizes = ["36", "37", "38", "39", "40", "41", "42", "43", "44", "45"];

/* =========================================================
   PRICE
   ========================================================= */

const priceRanges = {
  glasses: [89000, 129000, 159000, 199000, 249000],

  hats: [79000, 99000, 129000, 159000, 199000],

  men: [149000, 199000, 249000, 299000, 399000, 499000],

  women: [159000, 219000, 279000, 349000, 449000, 599000],

  shoes: [199000, 249000, 299000, 399000, 499000, 699000, 899000],
};

/* =========================================================
   RANDOM YORDAMCHI
   ========================================================= */

function randomItem(array) {
  return array[Math.floor(Math.random() * array.length)];
}

function randomRating() {
  return Number((4 + Math.random()).toFixed(1));
}

function randomReviews() {
  return Math.floor(Math.random() * 450 + 20);
}

/* =========================================================
   MAHSULOT QO‘SHISH
   ========================================================= */

function createProduct(category, count) {
  for (let i = 0; i < count; i++) {
    const imageList = imageSources[category];

    const image = randomItem(imageList) + "?auto=format&fit=crop&w=900&q=85";

    let sizeList = category === "shoes" ? shoeSizes : sizes;

    const product = {
      id: productId++,

      name: randomItem(names[category]) + " " + String(i + 1).padStart(2, "0"),

      category: category,

      image: image,

      price: randomItem(priceRanges[category]),

      color: randomItem(colors),

      sizes: [...sizeList],

      rating: randomRating(),

      reviews: randomReviews(),

      description: getDescription(category),

      favorite: false,
    };

    products.push(product);
  }
}

/* =========================================================
   DESCRIPTION
   ========================================================= */

function getDescription(category) {
  const descriptions = {
    glasses:
      "Zamonaviy dizayn, kundalik foydalanish uchun qulay va yengil ko‘zoynak.",

    hats: "Har xil uslubga mos keladigan zamonaviy va qulay bosh kiyim.",

    men: "Erkaklar uchun zamonaviy, qulay va kundalik kiyishga mos kiyim.",

    women: "Ayollar uchun nafis, zamonaviy va qulay kiyim.",

    shoes: "Kundalik foydalanish va sport uchun qulay, zamonaviy oyoq kiyim.",
  };

  return descriptions[category];
}

/* =========================================================
   300 TA MAHSULOT
   ========================================================= */

/*
   🕶️ 40 ta ko‘zoynak
   🧢 50 ta bosh kiyim
   👕 70 ta erkaklar kiyimi
   👗 70 ta ayollar kiyimi
   👟 70 ta oyoq kiyim
*/

createProduct("glasses", 40);

createProduct("hats", 50);

createProduct("men", 70);

createProduct("women", 70);

createProduct("shoes", 70);

/* =========================================================
   CATEGORY INFO
   ========================================================= */

const categories = [
  {
    id: "glasses",

    name: "Ko‘zoynak",

    icon: "🕶️",

    count: 40,

    image: imageSources.glasses[0] + "?auto=format&fit=crop&w=900&q=85",
  },

  {
    id: "hats",

    name: "Bosh kiyim",

    icon: "🧢",

    count: 50,

    image: imageSources.hats[0] + "?auto=format&fit=crop&w=900&q=85",
  },

  {
    id: "men",

    name: "Erkaklar kiyimi",

    icon: "👕",

    count: 70,

    image: imageSources.men[0] + "?auto=format&fit=crop&w=900&q=85",
  },

  {
    id: "women",

    name: "Ayollar kiyimi",

    icon: "👗",

    count: 70,

    image: imageSources.women[0] + "?auto=format&fit=crop&w=900&q=85",
  },

  {
    id: "shoes",

    name: "Oyoq kiyim",

    icon: "👟",

    count: 70,

    image: imageSources.shoes[0] + "?auto=format&fit=crop&w=900&q=85",
  },
];

/* =========================================================
   CATEGORY NOMINI OLISH
   ========================================================= */

function getCategoryName(category) {
  const item = categories.find((c) => c.id === category);

  return item ? item.name : category;
}

/* =========================================================
   PRODUCT SEARCH
   ========================================================= */

function searchProducts(text) {
  const query = text.toLowerCase().trim();

  if (!query) {
    return products;
  }

  return products.filter((product) => {
    const searchableText = [
      product.name,

      product.category,

      getCategoryName(product.category),

      product.color,

      product.description,
    ]
      .join(" ")
      .toLowerCase();

    return searchableText.includes(query);
  });
}

/* =========================================================
   DATABASE READY
   ========================================================= */

console.log(`STYLEX database: ${products.length} ta mahsulot tayyor.`);
