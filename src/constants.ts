import { ShoppingCart, Phone, MapPin, Clock, MessageCircle, ChevronRight, Star, Utensils, Pizza, Coffee, Info } from "lucide-react";

export const MENU_DATA = [
  {
    id: "tacos",
    title: "Tacos",
    titleAr: "طاكوس",
    image: "/tacos.jpg",
    items: [
      { name: "Tacos Viande Hachée", nameAr: "طاكوس كفتة", price: 40, priceSmall: 25 },
      { name: "Tacos Saucisse", nameAr: "طاكوس صوصيص", price: 40, priceSmall: 25 },
      { name: "Tacos Poulet", nameAr: "طاكوس دجاج", price: 40, priceSmall: 25 },
      { name: "Tacos Shawarma", nameAr: "طاكوس شوارما", price: 40, priceSmall: 25 },
      { name: "Tacos Crispy", nameAr: "طاكوس كريسبي", price: 40, priceSmall: 25 },
      { name: "Tacos Nuggets", nameAr: "طاكوس نوكيت", price: 40, priceSmall: 25 },
      { name: "Tacos Mixte", nameAr: "طاكوس ميكست", price: 45, priceSmall: 30 },
      { name: "Tacos Cordon Bleu", nameAr: "طاكوس كوردون بلو", price: 45, priceSmall: 30 },
      { name: "Tacos Fruit De Mer", nameAr: "طاكوس فواكه البحر", price: 45, priceSmall: 30 },
      { name: "Tacos Achkid", nameAr: "طاكوس أشيد", price: 50, priceSmall: 35 },
    ]
  },
  {
    id: "calzone",
    title: "Calzone",
    titleAr: "كلزون",
    image: "/calzone.jpg", // Real photo from Snack Achkid
    items: [
      { name: "Calzone Viande Hachée", nameAr: "كلزون كفتة", price: 25 },
      { name: "Calzone Dinde", nameAr: "كلزون داند", price: 25 },
      { name: "Calzone Thon", nameAr: "كلزون طون", price: 25 },
      { name: "Calzone Mixte", nameAr: "كلزون ميكست", price: 30 },
      { name: "Calzone Royale", nameAr: "كلزون رويال", price: 35 },
    ]
  },
  {
    id: "gratin",
    title: "Gratiné",
    titleAr: "كراتيني",
    image: "/gratine.jpg",
    items: [
      { name: "Gratiné Viande Hachée", nameAr: "كراتيني كفتة", price: 45, priceSmall: 30 },
      { name: "Gratiné Saucisse", nameAr: "كراتيني صوصيص", price: 45, priceSmall: 30 },
      { name: "Gratiné Poulet", nameAr: "كراتيني دجاج", price: 45, priceSmall: 30 },
      { name: "Gratiné Shawarma", nameAr: "كراتيني شوارما", price: 45, priceSmall: 30 },
      { name: "Gratiné Nuggets", nameAr: "كراتيني نوكيت", price: 45, priceSmall: 30 },
      { name: "Gratiné Mixte", nameAr: "كراتيني ميكست", price: 50, priceSmall: 35 },
      { name: "Gratiné Cordon Bleu", nameAr: "كراتيني كوردون بلو", price: 50, priceSmall: 35 },
      { name: "Gratiné Fruit De Mer", nameAr: "كراتيني فروي", price: 50, priceSmall: 35 },
      { name: "Gratiné Crispy", nameAr: "كراتيني كريسبي", price: 45, priceSmall: 30 },
      { name: "Gratiné Achkid", nameAr: "كراتيني أشيد", price: 50, priceSmall: 35 },
    ]
  },
  {
    id: "pizza",
    title: "Pizza",
    titleAr: "بيتزا",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=1000&auto=format&fit=crop",
    items: [
      { name: "Pizza Margherita", nameAr: "بيتزا مارغاريتا", price: 25, priceSmall: 15 },
      { name: "Pizza Thon", nameAr: "بيتزا طون", price: 30, priceSmall: 20 },
      { name: "Pizza Végétarienne", nameAr: "بيتزا خضر", price: 25, priceSmall: 17 },
      { name: "Pizza Viande Hachée", nameAr: "بيتزا كفتة", price: 30, priceSmall: 20 },
      { name: "Pizza Dinde", nameAr: "بيتزا داند", price: 30, priceSmall: 20 },
      { name: "Pizza Shawarma", nameAr: "بيتزا شوارما", price: 30, priceSmall: 20 },
      { name: "Pizza 4 Fromages", nameAr: "بيتزا أربعة أجبان", price: 30, priceSmall: 20 },
      { name: "Pizza Charcuterie", nameAr: "بيتزا شاركوتري", price: 30, priceSmall: 20 },
      { name: "Pizza 4 Saisons", nameAr: "بيتزا أربعة فصول", price: 35, priceSmall: 25 },
      { name: "Pizza Fruit De Mer", nameAr: "بيتزا فواكه البحر", price: 35, priceSmall: 25 },
      { name: "Pizza Royale", nameAr: "بيتزا رويال", price: 40, priceSmall: 25 },
      { name: "Pizza Achkid", nameAr: "بيتزا أشيد", price: 45, priceSmall: 35 },
    ]
  },
  {
    id: "burger",
    title: "Burger",
    titleAr: "برغر",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1000&auto=format&fit=crop",
    items: [
      { name: "Burger Normal", nameAr: "برغر عادي", price: 18 },
      { name: "Cheese Burger", nameAr: "تشيز برغر", price: 20 },
      { name: "Double Cheese Burger", nameAr: "دوبل تشيز برغر", price: 30 },
      { name: "Chicken Burger", nameAr: "تشكن برغر", price: 25 },
      { name: "Burger Achkid", nameAr: "برغر أشيد", price: 35 },
    ]
  },
  {
    id: "sandwich",
    title: "Sandwich",
    titleAr: "سندويش",
    image: "/sandwich.jpg",
    items: [
      { name: "Sandwich Viande Hachée", nameAr: "سندويش كفتة", price: 17 },
      { name: "Sandwich Saucisse", nameAr: "سندويش صوصيص", price: 17 },
      { name: "Sandwich Poulet", nameAr: "سندويش دجاج", price: 17 },
      { name: "Sandwich Thon", nameAr: "سندويش طون", price: 15 },
      { name: "Sandwich Crovette", nameAr: "سندويش كروفيت", price: 20 },
      { name: "Sandwich Mixte", nameAr: "سندويش ميكست", price: 20 },
      { name: "Sandwich Crispy", nameAr: "سندويش كريسبي", price: 20 },
      { name: "Sandwich Nuggets", nameAr: "سندويش نوكيت", price: 20 },
      { name: "Sandwich Achkid", nameAr: "سندويش أشيد", price: 25 },
    ]
  },
  {
    id: "pasticcio",
    title: "Pasticcio",
    titleAr: "باستيشيو",
    image: "/pasticcio.jpg",
    items: [
      { name: "Pasticcio Dinde Fumée", nameAr: "باستيشيو داند فومي", price: 25 },
      { name: "Pasticcio Viande Hachée", nameAr: "باستيشيو كفتة", price: 25 },
      { name: "Pasticcio Poulet", nameAr: "باستيشيو دجاج", price: 25 },
      { name: "Pasticcio Fruit De Mer", nameAr: "باستيشيو فواكه البحر", price: 30 },
      { name: "Pasticcio Mixte", nameAr: "باستيشيو ميكست", price: 30 },
    ]
  },
  {
    id: "shawarma",
    title: "Shawarma",
    titleAr: "شوارما",
    image: "/shawarma.jpg",
    items: [
      { name: "Shawarma Normal", nameAr: "شوارما عادية", price: 18 },
      { name: "Shawarma Frites", nameAr: "شوارما فريت", price: 20 },
      { name: "Shawarma Fromage", nameAr: "شوارما فرماج", price: 22 },
      { name: "Shawarma Plate", nameAr: "شوارما طبق", price: 30 },
    ]
  },
  {
    id: "panini",
    title: "Panini",
    titleAr: "بانيني",
    image: "/panini.jpg",
    items: [
      { name: "Panini Fromage", nameAr: "بانيني فرماج", price: 10 },
      { name: "Panini Normal", nameAr: "بانيني عادي", price: 12 },
      { name: "Panini Thon", nameAr: "بانيني طون", price: 15 },
      { name: "Panini Viande Hachée", nameAr: "بانيني كفتة", price: 18 },
      { name: "Panini Saucisse", nameAr: "بانيني صوصيص", price: 18 },
      { name: "Panini Poulet", nameAr: "بانيني دجاج", price: 18 },
      { name: "Panini Crovette", nameAr: "بانيني كروفيت", price: 20 },
      { name: "Panini Mixte", nameAr: "بانيني ميكست", price: 20 },
      { name: "Panini Achkid", nameAr: "بانيني أشيد", price: 25 },
    ]
  },
  {
    id: "bocadillos",
    title: "Bocadillos",
    titleAr: "بوكاديوس",
    image: "/bocadillos.jpg",
    items: [
      { name: "Bocadillos Normal", nameAr: "بوكاديوس", price: 12 },
      { name: "Bocadillos Plat", nameAr: "بوكاديوس طبسيل", price: 15 },
    ]
  },
  {
    id: "tortilla",
    title: "Tortilla",
    titleAr: "طورطية",
    image: "/tortilla.jpg",
    items: [
      { name: "Tortilla", nameAr: "طورطية", price: 10 },
      { name: "Tortilla Plat", nameAr: "طبق طورطية", price: 15 },
      { name: "Tortilla Thon", nameAr: "طورطية طون", price: 12 },
      { name: "Tortilla Fromage", nameAr: "طورطية بالفرماج", price: 12 },
      { name: "Tortilla Viande Hachée", nameAr: "طورطية كفتة", price: 17 },
      { name: "Tortilla Poulet", nameAr: "طورطية دجاج", price: 17 },
    ]
  },
  {
    id: "plats",
    title: "Plats",
    titleAr: "أطباق",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1000&auto=format&fit=crop",
    items: [
      { name: "Plat Viande Hachée", nameAr: "طبق كفتة", price: 30 },
      { name: "Plat Saucisse", nameAr: "طبق صوصيص", price: 30 },
      { name: "Plat Dinde", nameAr: "طبق داند", price: 30 },
      { name: "Plat Shawarma", nameAr: "طبق شوارما", price: 35 },
      { name: "Plat Mixte", nameAr: "طبق ميكست", price: 35 },
      { name: "Plat Cordon Bleu", nameAr: "طبق كوردون بلو", price: 35 },
      { name: "Plat Fruit De Mer", nameAr: "طبق فروي", price: 35 },
      { name: "Plat Crispy", nameAr: "طبق كريسبي", price: 30 },
      { name: "Plat Achkid", nameAr: "طبق أشيد", price: 40 },
    ]
  },
  {
    id: "tajine",
    title: "Tajine",
    titleAr: "طاجين",
    image: "/tajine.jpg",
    items: [
      { name: "Tajine Viande Hachée", nameAr: "طاجين كفتة", price: 20 },
      { name: "Tajine Poulet", nameAr: "طاجين دجاج", price: 20 },
      { name: "Tajine Fruit De Mer", nameAr: "طاجين فواكه البحر", price: 30 },
    ]
  },
  {
    id: "salade",
    title: "Salade",
    titleAr: "سلطة",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=1000&auto=format&fit=crop",
    items: [
      { name: "Petite Salade", nameAr: "سلطة صغيرة", price: 15 },
      { name: "Salade Marocaine", nameAr: "سلطة مغربية", price: 15 },
      { name: "Salade Nicoise", nameAr: "سلطة نسواز", price: 20 },
      { name: "Salade Mexicaine", nameAr: "سلطة مكسيكان", price: 25 },
      { name: "Salade Achkid", nameAr: "سلطة أشيد", price: 35 },
    ]
  },
  {
    id: "jus",
    title: "Jus",
    titleAr: "عصائر",
    image: "https://images.unsplash.com/photo-1613478223719-2ab802602423?q=80&w=1000&auto=format&fit=crop",
    items: [
      { name: "Jus Orange", nameAr: "عصير الليمون", price: 12 },
      { name: "Jus Pomme", nameAr: "عصير التفاح", price: 10 },
      { name: "Jus Banane", nameAr: "عصير البنان", price: 10 },
      { name: "Jus Panaché Au Lait", nameAr: "عصير بناشي حليب", price: 13 },
      { name: "Jus Panaché Orange", nameAr: "عصير بناشي ليمون", price: 15 },
      { name: "Jus Avocat", nameAr: "عصير أفوكا", price: 17 },
      { name: "Jus Ananas", nameAr: "عصير أناناس", price: 17 },
      { name: "Jus Frais", nameAr: "عصير فريز", price: 17 },
      { name: "Jus Avocat Fruit", nameAr: "عصير أفوكا فروي", price: 22 },
      { name: "Jus Za3za3", nameAr: "عصير زعزع", price: 35 },
    ]
  },
  {
    id: "monada",
    title: "Monada",
    titleAr: "مشروبات",
    image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=1000&auto=format&fit=crop",
    items: [
      { name: "Canette", nameAr: "كانيط", price: 6 },
      { name: "Eau Petite", nameAr: "ماء صغير", price: 5 },
      { name: "Eau Grande", nameAr: "ماء كبير", price: 7 },
      { name: "Monada Grande", nameAr: "مونادا كبيرة", price: 10 },
    ]
  }
];

export const HERO_IMAGES = [
  "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=2070&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=2070&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?q=80&w=2070&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=2070&auto=format&fit=crop"
];

export const CONTACT_INFO = {
  phone: "06 68 70 66 31",
  whatsapp: "212668706631",
  hours: "مفتوح · يغلق عند الساعة 2:00 ص",
  priceRange: "1–50 د.م.",
  location: "Marrakech, Morocco", // Placeholder, user didn't specify exact address but it's a snack in Morocco
  glovo: "https://glovoapp.com"
};
