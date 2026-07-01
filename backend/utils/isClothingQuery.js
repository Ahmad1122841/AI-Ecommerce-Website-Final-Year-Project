// utils/isClothingQuery.js

export function isClothingQuery(query) {
  const keywords = [
    "shirt", "tshirt", "t-shirt", "polo", "flannel",
    "jeans", "pant", "pants", "trouser", "short",
    "hoodie", "jacket", "sweater", "coat",
    "men", "women", "kids",
    "price", "cost", "size", "color", "stock",
    "delivery", "shipping", "payment", "return",
    "wearwell", "product", "products", "category",
    "clothes", "clothing", "fashion", "shirt","tshirt","t-shirt","polo","flannel",
  "jeans","pant","pants","trouser","short",
  "hoodie","jacket","sweater","coat",
  "men","women","kids",
  "price","cost","size","sizes",
  "waist","chest","fit","fitting",
  "small","medium","large","xl","xxl",
  "color","colour","stock",
  "delivery","shipping","payment","return",
  "wearwell","product","products","category",
  "clothes","clothing","fashion",
  "order","orders","sell",
"selling",
"store",
"shop",
"category",
"categories",
"available",
"support",
"contact",
"products",
"what do you sell",
"what are you selling",
"ok thanks","thank you","ok thank"
  ];

  const lower = query.toLowerCase();

  return keywords.some(keyword => lower.includes(keyword));
}