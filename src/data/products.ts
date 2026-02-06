export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  image: string;
  category: string;
  specs: {
    processor: string;
    ram: string;
    storage: string;
    display: string;
  };
  inStock: boolean;
  freeShipping: boolean;
  badge?: string;
}

export const products: Product[] = [
  {
    id: "1",
    name: "MacBook Pro 16-inch M3 Max",
    brand: "Apple",
    price: 2499,
    originalPrice: 2799,
    rating: 4.9,
    reviews: 2847,
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=300&fit=crop",
    category: "Professional",
    specs: {
      processor: "Apple M3 Max",
      ram: "36GB",
      storage: "1TB SSD",
      display: "16.2\" Liquid Retina XDR",
    },
    inStock: true,
    freeShipping: true,
    badge: "Best Seller",
  },
  {
    id: "2",
    name: "Dell XPS 15 (2024)",
    brand: "Dell",
    price: 1799,
    originalPrice: 1999,
    rating: 4.7,
    reviews: 1523,
    image: "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=400&h=300&fit=crop",
    category: "Professional",
    specs: {
      processor: "Intel Core i9-13900H",
      ram: "32GB",
      storage: "1TB SSD",
      display: "15.6\" OLED 3.5K",
    },
    inStock: true,
    freeShipping: true,
  },
  {
    id: "3",
    name: "Lenovo ThinkPad X1 Carbon Gen 11",
    brand: "Lenovo",
    price: 1649,
    rating: 4.8,
    reviews: 982,
    image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=400&h=300&fit=crop",
    category: "Business",
    specs: {
      processor: "Intel Core i7-1365U",
      ram: "16GB",
      storage: "512GB SSD",
      display: "14\" 2.8K OLED",
    },
    inStock: true,
    freeShipping: true,
    badge: "Editor's Choice",
  },
  {
    id: "4",
    name: "ASUS ROG Zephyrus G16",
    brand: "ASUS",
    price: 2199,
    originalPrice: 2399,
    rating: 4.6,
    reviews: 756,
    image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=400&h=300&fit=crop",
    category: "Gaming",
    specs: {
      processor: "Intel Core i9-14900HX",
      ram: "32GB",
      storage: "2TB SSD",
      display: "16\" QHD+ 240Hz",
    },
    inStock: true,
    freeShipping: true,
  },
  {
    id: "5",
    name: "HP Spectre x360 16",
    brand: "HP",
    price: 1599,
    rating: 4.5,
    reviews: 634,
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=300&fit=crop",
    category: "2-in-1",
    specs: {
      processor: "Intel Core i7-1360P",
      ram: "16GB",
      storage: "1TB SSD",
      display: "16\" 3K+ OLED Touch",
    },
    inStock: true,
    freeShipping: false,
  },
  {
    id: "6",
    name: "Razer Blade 15",
    brand: "Razer",
    price: 2599,
    originalPrice: 2899,
    rating: 4.7,
    reviews: 445,
    image: "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=400&h=300&fit=crop",
    category: "Gaming",
    specs: {
      processor: "Intel Core i9-13950HX",
      ram: "32GB",
      storage: "1TB SSD",
      display: "15.6\" QHD 240Hz",
    },
    inStock: false,
    freeShipping: true,
    badge: "Premium",
  },
  {
    id: "7",
    name: "Microsoft Surface Laptop 5",
    brand: "Microsoft",
    price: 1299,
    rating: 4.4,
    reviews: 892,
    image: "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=400&h=300&fit=crop",
    category: "Ultrabook",
    specs: {
      processor: "Intel Core i7-1255U",
      ram: "16GB",
      storage: "512GB SSD",
      display: "13.5\" PixelSense",
    },
    inStock: true,
    freeShipping: true,
  },
  {
    id: "8",
    name: "Acer Swift 5",
    brand: "Acer",
    price: 999,
    originalPrice: 1199,
    rating: 4.3,
    reviews: 567,
    image: "https://images.unsplash.com/photo-1484788984921-03950022c9ef?w=400&h=300&fit=crop",
    category: "Ultrabook",
    specs: {
      processor: "Intel Core i5-1340P",
      ram: "16GB",
      storage: "512GB SSD",
      display: "14\" 2.5K IPS",
    },
    inStock: true,
    freeShipping: false,
    badge: "Best Value",
  },
];

export const categories = [
  { name: "All Laptops", count: 8 },
  { name: "Professional", count: 2 },
  { name: "Business", count: 1 },
  { name: "Gaming", count: 2 },
  { name: "2-in-1", count: 1 },
  { name: "Ultrabook", count: 2 },
];

export const brands = ["Apple", "Dell", "Lenovo", "ASUS", "HP", "Razer", "Microsoft", "Acer"];
