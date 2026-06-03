// Fried Rice imports
import republicFriedRice from "~/assets/images/dishes/fried-rice/republic-fried-rice.webp";
import wagyuFriedRice from "~/assets/images/dishes/fried-rice/wagyu-fried-rice.webp";
import yangzhouFriedRice from "~/assets/images/dishes/fried-rice/yangzhou-fried-rice.webp";
import kampungFriedRice from "~/assets/images/dishes/fried-rice/kampung-fried-rice.webp";
import seafoodFriedRice from "~/assets/images/dishes/fried-rice/seafood-fried-rice.webp";
import xoFriedRice from "~/assets/images/dishes/fried-rice/xo-fried-rice.webp";
import tomyumFriedRice from "~/assets/images/dishes/fried-rice/tom-yum-fried-rice.webp";
import shrimpFriedRice from "~/assets/images/dishes/fried-rice/shrimp-fried-rice.webp";
import szechuanFriedRice from "~/assets/images/dishes/fried-rice/szechuan-fried-rice.webp";
import tofuFriedRice from "~/assets/images/dishes/fried-rice/tofu-fried-rice.webp";
import pineappleFriedRice from "~/assets/images/dishes/fried-rice/pineapple-fried-rice.webp";

// Noodles imports
import republicFriedNoodles from "~/assets/images/dishes/noodles/republic-fried-noodles.webp";
import republicFriedKwayTeow from "~/assets/images/dishes/noodles/republic-fried-kway-teow.webp";
import tofuFriedNoodles from "~/assets/images/dishes/noodles/tofu-fried-noodles.webp";
import republicNoodleSoup from "~/assets/images/dishes/noodles/republic-noodle-soup.webp";
import republicKwayTeowSoup from "~/assets/images/dishes/noodles/republic-kway-teow-soup.webp";
import tomyumNoodleSoup from "~/assets/images/dishes/noodles/tom-yum-noodle-soup.webp";

// Chow Mein imports
import chickenChowMein from "~/assets/images/dishes/chow-mein/chicken-chow-mein.webp";
import shrimpChowMein from "~/assets/images/dishes/chow-mein/shrimp-chow-mein.webp";
import porkChowMein from "~/assets/images/dishes/chow-mein/pork-chow-mein.webp";

// Pad Thai imports
import chickenPadThai from "~/assets/images/dishes/pad-thai/chicken-pad-thai.webp";
import tofuPadThai from "~/assets/images/dishes/pad-thai/tofu-pad-thai.webp";
import shrimpPadThai from "~/assets/images/dishes/pad-thai/shrimp-pad-thai.webp";
import porkPadThai from "~/assets/images/dishes/pad-thai/pork-pad-thai.webp";
import vegetablesPadThai from "~/assets/images/dishes/pad-thai/vegetables-pad-thai.webp";

// Stir Fry imports
import beefPadKraPao from "~/assets/images/dishes/stir-fry/beef-pad-kra-pao.webp";
import porkPadKraPao from "~/assets/images/dishes/stir-fry/pork-pad-kra-pao.webp";
import chickenPadKraPao from "~/assets/images/dishes/stir-fry/chicken-pad-kra-pao.webp";
import shrimpPadKraPao from "~/assets/images/dishes/stir-fry/shrimp-pad-kra-pao.webp";
import tempehPadKraPao from "~/assets/images/dishes/stir-fry/tempeh-pad-kra-pao.webp";
import beefBroccoli from "~/assets/images/dishes/stir-fry/beef-broccoli.webp";
import cashewChicken from "~/assets/images/dishes/stir-fry/cashew-chicken.webp";
import kungpaoChicken from "~/assets/images/dishes/stir-fry/kung-pao-chicken.webp";
import tomyumStirFry from "~/assets/images/dishes/stir-fry/tom-yum-stir-fry.webp";
import crispyPorkBellyRice from "~/assets/images/dishes/stir-fry/crispy-pork-belly-rice.webp";


export interface MenuVariant {
  name       : string;
  description: string;
  price      : number;
}

export interface MenuItem {
  id             : string;
  category       : "Recommended" | "Spicy" | "Vegetarian" | "Fried Rice" | "Noodles" | "Pad Thai" | "Stir Fry" | "Chow Mein";
  alt            : string;
  topName        : string;
  bottomName     : string;
  img            : string;
  translateX     : string;
  translateY     : string;
  description    : string;
  variants       : MenuVariant[]
  isRecommended? : boolean;
  isSpicy?       : boolean;
  isVegetarian?  : boolean;
  hasTempeh?     : boolean;
  protein?       : ("Chicken" | "Pork" | "Beef" | "Shrimp")[];
}

export const menuData: MenuItem[] = [
  // RECOMMENDED
  {
    id           : "republic-fried-rice",
    category     : "Recommended",
    alt          : "Republic Fried Rice",
    topName      : "Republic",
    bottomName   : "Fried Rice",
    img          : republicFriedRice,
    translateX   : "1.25px",
    translateY   : "-0.5px",
    description  : "Eggs are scrambled directly into the fried rice",
    variants     : [
    { name       : "Standard",
      description: "250g rice & 1 egg",
      price      : 45
    },
    { name       : "Jumbo",
      description: "350g rice & 2 eggs",
      price      : 60
    },
  ],
    isRecommended: true,
    protein      : ["Chicken"],
  },
  {
    id           : "yangzhou-fried-rice",
    category     : "Recommended",
    alt          : "Yangzhou Fried Rice",
    topName      : "Yangzhou",
    bottomName   : "Fried Rice",
    img          : yangzhouFriedRice,
    translateX   : "2px",
    translateY   : "0px",
    description  : "Eggs are scrambled directly into the fried rice",
    variants     : [
    { name       : "Standard",
      description: "250g rice & 1 egg",
      price      : 55
    },
    { name       : "Jumbo",
      description: "350g rice & 2 eggs",
      price      : 70
    },
  ],
    isRecommended: true,
    protein      : ["Pork", "Shrimp"],
  },
  {
    id           : "republic-fried-noodles",
    category     : "Recommended",
    alt          : "Republic Fried Noodles",
    topName      : "Republic",
    bottomName   : "Fried Noodles",
    img          : republicFriedNoodles,
    translateX   : "0px",
    translateY   : "0px",
    description  : "Dry egg noodles infused with caramelized soy sauce, wok-tossed with chicken, egg, carrots, choy sum, and cabbage",
    variants     : [
    { name       : "",
      description: "",
      price      : 45
    },
  ],
    isRecommended: true,
    protein      : ["Chicken"],
  },
  {
    id           : "chicken-chow-mein",
    category     : "Recommended",
    alt          : "Chicken Chow Mein",
    topName      : "Chicken",
    bottomName   : "Chow Mein",
    img          : chickenChowMein,
    translateX   : "-2px",
    translateY   : "0px",
    description  : "Homemade noodles, eggs, vegetables, protein of your choice",
    variants     : [
    { name       : "",
      description: "",
      price      : 60
    },
  ],
    isRecommended: true,
    protein      : ["Chicken"],
  },
  {
    id           : "pork-pad-thai",
    category     : "Recommended",
    alt          : "Pork Pad Thai",
    topName      : "Pork",
    bottomName   : "Pad Thai",
    img          : porkPadThai,
    translateX   : "0px",
    translateY   : "0px",
    description  : "Eggs, beansprouts, protein of your choice, lime, ground peanuts, and chili flakes on the side",
    variants     : [
    { name       : "",
      description: "",
      price      : 65
    },
  ],
    isRecommended: true,
    protein      : ["Pork"],
  },
  
  // SPICY
  {
    id           : "tom-yum-fried-rice",
    category     : "Spicy",
    alt          : "Tom Yum Fried Rice",
    topName      : "Tom Yum",
    bottomName   : "Fried Rice",
    img          : tomyumFriedRice,
    translateX   : "0px",
    translateY   : "0px",
    description  : "Eggs are scrambled directly into the fried rice",
    variants     : [
    { name       : "Standard",
      description: "250g rice & 1 egg",
      price      : 50
    },
    { name       : "Jumbo",
      description: "350g rice & 2 eggs",
      price      : 65
    },
  ],
    isSpicy  : true,
    protein      : ["Chicken", "Shrimp"],
  },
  {
    id           : "shrimp-fried-rice",
    category     : "Spicy",
    alt          : "Shrimp Fried Rice",
    topName      : "Shrimp",
    bottomName   : "Fried Rice",
    img          : shrimpFriedRice,
    translateX   : "0px",
    translateY   : "0px",
    description  : "Eggs are scrambled directly into the fried rice",
    variants     : [
    { name       : "Standard",
      description: "250g rice & 1 egg",
      price      : 50
    },
    { name       : "Jumbo",
      description: "350g rice & 2 eggs",
      price      : 65
    },
  ],
    isSpicy  : true,
    protein      : ["Shrimp"],
  },
  {
    id           : "szechuan-fried-rice",
    category     : "Spicy",
    alt          : "Szechuan Fried Rice",
    topName      : "Szechuan",
    bottomName   : "Fried Rice",
    img          : szechuanFriedRice,
    translateX   : "0px",
    translateY   : "0px",
    description  : "Eggs are scrambled directly into the fried rice",
    variants     : [
    { name       : "Standard",
      description: "250g rice & 1 egg",
      price      : 45
    },
    { name       : "Jumbo",
      description: "350g rice & 2 eggs",
      price      : 60
    },
  ],
    isSpicy  : true,
    protein      : ["Chicken"],
  },
  {
    id           : "tom-yum-noodle-soup",
    category     : "Spicy",
    alt          : "Tom Yum Noodle Soup",
    topName      : "Tom Yum",
    bottomName   : "Noodle Soup",
    img          : tomyumNoodleSoup,
    translateX   : "0px",
    translateY   : "0px",
    description  : "Marinated chicken stir-fried with broccoli, carrots, peppers, and dried chili for a bit of an extra kick",
    variants     : [
    { name       : "",
      description: "",
      price      : 55
    },
  ],
    isSpicy  : true,
    protein      : ["Chicken", "Shrimp"],
  },
  {
    id           : "kung-pao-chicken",
    category     : "Spicy",
    alt          : "Kung Pao Chicken",
    topName      : "Kung Pao",
    bottomName   : "Chicken",
    img          : kungpaoChicken,
    translateX   : "0px",
    translateY   : "0px",
    description  : "",
    variants     : [
    { name       : "",
      description: "",
      price      : 55
    },
  ],
    isSpicy  : true,
    protein      : ["Chicken"],
  },
  {
    id           : "tom-yum-stir-fry",
    category     : "Spicy",
    alt          : "Tom Yum Stir Fry",
    topName      : "Tom Yum",
    bottomName   : "Stir Fry",
    img          : tomyumStirFry,
    translateX   : "0px",
    translateY   : "0px",
    description  : "",
    variants     : [
    { name       : "",
      description: "",
      price      : 55
    },
  ],
    isSpicy  : true,
  },

  // VEGETARIAN
  {
    id           : "tofu-fried-rice",
    category     : "Vegetarian",
    alt          : "Tofu Fried Rice",
    topName      : "Tofu",
    bottomName   : "Fried Rice",
    img          : tofuFriedRice,
    translateX   : "0px",
    translateY   : "0px",
    description  : "Eggs are scrambled directly into the fried rice",
    variants     : [
    { name       : "Standard",
      description: "250g rice & 1 egg",
      price      : 35
    },
    { name       : "Jumbo",
      description: "350g rice & 2 eggs",
      price      : 50
    },
  ],
    isVegetarian  : true,
  },
  {
    id           : "pineapple-fried-rice",
    category     : "Vegetarian",
    alt          : "Pineapple Fried Rice",
    topName      : "Pineapple",
    bottomName   : "Fried Rice",
    img          : pineappleFriedRice,
    translateX   : "0px",
    translateY   : "0px",
    description  : "Eggs are scrambled directly into the fried rice",
    variants     : [
    { name       : "Standard",
      description: "250g rice & 1 egg",
      price      : 55
    },
    { name       : "Jumbo",
      description: "350g rice & 2 eggs",
      price      : 70
    },
  ],
    isVegetarian  : true,
  },
  {
    id           : "tofu-fried-noodles",
    category     : "Vegetarian",
    alt          : "Tofu Fried Noodles",
    topName      : "Tofu",
    bottomName   : "Fried Noodles",
    img          : tofuFriedNoodles,
    translateX   : "0px",
    translateY   : "0px",
    description  : "Springy handmade noodles infused in our homemade sauce. wok-tossed with tofu, eggs, carrot, choy sum, and cabbage",
    variants     : [
    { name       : "",
      description: "",
      price      : 35
    },
  ],
    isVegetarian  : true,
  },
  {
    id           : "tofu-pad-thai",
    category     : "Vegetarian",
    alt          : "Tofu Pad Thai",
    topName      : "Tofu",
    bottomName   : "Pad Thai",
    img          : tofuPadThai,
    translateX   : "0px",
    translateY   : "0px",
    description  : "Eggs, beansprouts, protein of your choice, lime, ground peanuts, and chili flakes on the side",
    variants     : [
    { name       : "",
      description: "",
      price      : 45
    },
  ],
    isVegetarian  : true,
  },
  {
    id           : "vegetables-pad-thai",
    category     : "Vegetarian",
    alt          : "Vegetables Pad Thai",
    topName      : "Vegetables",
    bottomName   : "Pad Thai",
    img          : vegetablesPadThai,
    translateX   : "0px",
    translateY   : "0px",
    description  : "Eggs, beansprouts, protein of your choice, lime, ground peanuts, and chili flakes on the side",
    variants     : [
    { name       : "",
      description: "",
      price      : 45
    },
  ],
    isVegetarian  : true,
  },
  
  // FRIED RICE
  {
    id           : "republic-fried-rice",
    category     : "Fried Rice",
    alt          : "Republic Fried Rice",
    topName      : "Republic",
    bottomName   : "Fried Rice",
    img          : republicFriedRice,
    translateX   : "0.25px",
    translateY   : "-0.5px",
    description  : "Eggs are scrambled directly into the fried rice",
    variants     : [
    { name       : "Standard",
      description: "250g rice & 1 egg",
      price      : 45
    },
    { name       : "Jumbo",
      description: "350g rice & 2 eggs",
      price      : 60
    },
  ],
    isRecommended: true,
    protein      : ["Chicken"],
  },
  {
    id           : "wagyu-fried-rice",
    category     : "Fried Rice",
    alt          : "Wagyu Fried Rice",
    topName      : "Wagyu",
    bottomName   : "Fried Rice",
    img          : wagyuFriedRice,
    translateX   : "0.5px",
    translateY   : "0px",
    description  : "Eggs are scrambled directly into the fried rice",
    variants     : [
    { name       : "Standard",
      description: "250g rice & 1 egg",
      price      : 85
    },
    { name       : "Jumbo",
      description: "350g rice & 2 eggs",
      price      : 100
    },
  ],
    protein      : ["Beef"],
  },
  {
    id           : "yangzhou-fried-rice",
    category     : "Fried Rice",
    alt          : "Yangzhou Fried Rice",
    topName      : "Yangzhou",
    bottomName   : "Fried Rice",
    img          : yangzhouFriedRice,
    translateX   : "2px",
    translateY   : "0px",
    description  : "Eggs are scrambled directly into the fried rice",
    variants     : [
    { name       : "Standard",
      description: "250g rice & 1 egg",
      price      : 55
    },
    { name       : "Jumbo",
      description: "350g rice & 2 eggs",
      price      : 70
    },
  ],
    isRecommended: true,
    protein      : ["Pork", "Shrimp"],
  },
  {
    id           : "kampung-fried-rice",
    category     : "Fried Rice",
    alt          : "Kampung Fried Rice",
    topName      : "Kampung",
    bottomName   : "Fried Rice",
    img          : kampungFriedRice,
    translateX   : "0px",
    translateY   : "0px",
    description  : "Eggs are scrambled directly into the fried rice",
    variants     : [
    { name       : "Standard",
      description: "250g rice & 1 egg",
      price      : 45
    },
    { name       : "Jumbo",
      description: "350g rice & 2 eggs",
      price      : 60
    },
  ],
    protein      : ["Chicken"],
  },
  {
    id           : "seafood-fried-rice",
    category     : "Fried Rice",
    alt          : "Seafood Fried Rice",
    topName      : "Seafood",
    bottomName   : "Fried Rice",
    img          : seafoodFriedRice,
    translateX   : "0px",
    translateY   : "0px",
    description  : "Eggs are scrambled directly into the fried rice",
    variants     : [
    { name       : "Standard",
      description: "250g rice & 1 egg",
      price      : 50
    },
    { name       : "Jumbo",
      description: "350g rice & 2 eggs",
      price      : 65
    },
  ],
    protein      : ["Shrimp"],
  },
  {
    id           : "xo-fried-rice",
    category     : "Fried Rice",
    alt          : "XO Fried Rice",
    topName      : "XO",
    bottomName   : "Fried Rice",
    img          : xoFriedRice,
    translateX   : "0px",
    translateY   : "0px",
    description  : "Eggs are scrambled directly into the fried rice",
    variants     : [
    { name       : "Standard",
      description: "250g rice & 1 egg",
      price      : 50
    },
    { name       : "Jumbo",
      description: "350g rice & 2 eggs",
      price      : 65
    },
  ],
    protein      : ["Chicken"],
  },
  {
    id           : "tom-yum-fried-rice",
    category     : "Fried Rice",
    alt          : "Tom Yum Fried Rice",
    topName      : "Tom Yum",
    bottomName   : "Fried Rice",
    img          : tomyumFriedRice,
    translateX   : "0px",
    translateY   : "0px",
    description  : "Eggs are scrambled directly into the fried rice",
    variants     : [
    { name       : "Standard",
      description: "250g rice & 1 egg",
      price      : 50
    },
    { name       : "Jumbo",
      description: "350g rice & 2 eggs",
      price      : 65
    },
  ],
    isSpicy  : true,
    protein      : ["Chicken", "Shrimp"],
  },
  {
    id           : "shrimp-fried-rice",
    category     : "Fried Rice",
    alt          : "Shrimp Fried Rice",
    topName      : "Shrimp",
    bottomName   : "Fried Rice",
    img          : shrimpFriedRice,
    translateX   : "0px",
    translateY   : "0px",
    description  : "Eggs are scrambled directly into the fried rice",
    variants     : [
    { name       : "Standard",
      description: "250g rice & 1 egg",
      price      : 50
    },
    { name       : "Jumbo",
      description: "350g rice & 2 eggs",
      price      : 65
    },
  ],
    isSpicy  : true,
    protein      : ["Shrimp"],
  },
  {
    id           : "szechuan-fried-rice",
    category     : "Fried Rice",
    alt          : "Szechuan Fried Rice",
    topName      : "Szechuan",
    bottomName   : "Fried Rice",
    img          : szechuanFriedRice,
    translateX   : "0px",
    translateY   : "0px",
    description  : "Eggs are scrambled directly into the fried rice",
    variants     : [
    { name       : "Standard",
      description: "250g rice & 1 egg",
      price      : 45
    },
    { name       : "Jumbo",
      description: "350g rice & 2 eggs",
      price      : 60
    },
  ],
    isSpicy  : true,
    protein      : ["Chicken"],
  },
  {
    id           : "tofu-fried-rice",
    category     : "Fried Rice",
    alt          : "Tofu Fried Rice",
    topName      : "Tofu",
    bottomName   : "Fried Rice",
    img          : tofuFriedNoodles,
    translateX   : "0px",
    translateY   : "0px",
    description  : "Eggs are scrambled directly into the fried rice",
    variants     : [
    { name       : "Standard",
      description: "250g rice & 1 egg",
      price      : 35
    },
    { name       : "Jumbo",
      description: "350g rice & 2 eggs",
      price      : 50
    },
  ],
    isVegetarian  : true,
  },
  {
    id           : "pineapple-fried-rice",
    category     : "Fried Rice",
    alt          : "Pineapple Fried Rice",
    topName      : "Pineapple",
    bottomName   : "Fried Rice",
    img          : pineappleFriedRice,
    translateX   : "0px",
    translateY   : "0px",
    description  : "Eggs are scrambled directly into the fried rice",
    variants     : [
    { name       : "Standard",
      description: "250g rice & 1 egg",
      price      : 55
    },
    { name       : "Jumbo",
      description: "350g rice & 2 eggs",
      price      : 70
    },
  ],
    isVegetarian  : true,
  },


  // NOODLES
  {
    id           : "republic-fried-noodles",
    category     : "Noodles",
    alt          : "Republic Fried Noodles",
    topName      : "Republic",
    bottomName   : "Fried Noodles",
    img          : republicFriedNoodles,
    translateX   : "0px",
    translateY   : "0px",
    description  : "Dry egg noodles infused with caramelized soy sauce, wok-tossed with chicken, egg, carrots, choy sum, and cabbage",
    variants     : [
    { name       : "",
      description: "",
      price      : 45
    },
  ],
    isRecommended: true,
    protein      : ["Chicken"],
  },
  {
    id           : "republic-fried-kway-teow",
    category     : "Noodles",
    alt          : "Republic Fried Kway Teow",
    topName      : "Republic Fried",
    bottomName   : "Kway Teow",
    img          : republicFriedKwayTeow,
    translateX   : "0px",
    translateY   : "0px",
    description  : "Flat rice noodles with our homemade XO sauce (contains dried shrimp and anchovies), shrimp, and chicken.",
    variants     : [
    { name       : "",
      description: "",
      price      : 45
    },
  ],
    protein      : ["Chicken", "Shrimp"],
  },
  {
    id           : "tofu-fried-noodles",
    category     : "Noodles",
    alt          : "Tofu Fried Noodles",
    topName      : "Tofu",
    bottomName   : "Fried Noodles",
    img          : tofuFriedNoodles,
    translateX   : "0px",
    translateY   : "0px",
    description  : "Springy handmade noodles infused in our homemade sauce. wok-tossed with tofu, eggs, carrot, choy sum, and cabbage",
    variants     : [
    { name       : "",
      description: "",
      price      : 35
    },
  ],
    isVegetarian  : true,
  },
  {
    id           : "republic-noodle-soup",
    category     : "Noodles",
    alt          : "Republic Noodle Soup",
    topName      : "Republic",
    bottomName   : "Noodle Soup",
    img          : republicNoodleSoup,
    translateX   : "0px",
    translateY   : "0px",
    description  : "",
    variants     : [
    { name       : "",
      description: "",
      price      : 45
    },
  ],
    protein      : ["Chicken"],
  },
  {
    id           : "republic-kway-teow-soup",
    category     : "Noodles",
    alt          : "Republic Kway Teow Soup",
    topName      : "Republic Kway",
    bottomName   : "Teow Soup",
    img          : republicKwayTeowSoup,
    translateX   : "0px",
    translateY   : "0px",
    description  : "",
    variants     : [
    { name       : "",
      description: "",
      price      : 45
    },
  ],
    protein      : ["Chicken"],
  },
  {
    id           : "tom-yum-noodle-soup",
    category     : "Noodles",
    alt          : "Tom Yum Noodle Soup",
    topName      : "Tom Yum",
    bottomName   : "Noodle Soup",
    img          : tomyumNoodleSoup,
    translateX   : "0px",
    translateY   : "0px",
    description  : "",
    variants     : [
    { name       : "",
      description: "",
      price      : 55
    },
  ],
    isSpicy  : true,
    protein      : ["Chicken", "Shrimp"],
  },

  // PAD THAI
  {
    id           : "chicken-pad-thai",
    category     : "Pad Thai",
    alt          : "Chicken Pad Thai",
    topName      : "Chicken",
    bottomName   : "Pad Thai",
    img          : chickenPadThai,
    translateX   : "0px",
    translateY   : "0px",
    description  : "Eggs, beansprouts, protein of your choice, lime, ground peanuts, and chili flakes on the side",
    variants     : [
    { name       : "",
      description: "",
      price      : 60
    },
  ],
    protein      : ["Chicken"],
  },
  {
    id           : "tofu-pad-thai",
    category     : "Pad Thai",
    alt          : "Tofu Pad Thai",
    topName      : "Tofu",
    bottomName   : "Pad Thai",
    img          : tofuPadThai,
    translateX   : "0px",
    translateY   : "0px",
    description  : "Eggs, beansprouts, protein of your choice, lime, ground peanuts, and chili flakes on the side",
    variants     : [
    { name       : "",
      description: "",
      price      : 45
    },
  ],
    isVegetarian  : true,
  },
  {
    id           : "shrimp-pad-thai",
    category     : "Pad Thai",
    alt          : "Shrimp Pad Thai",
    topName      : "Shrimp",
    bottomName   : "Pad Thai",
    img          : shrimpPadKraPao,
    translateX   : "0px",
    translateY   : "0px",
    description  : "Eggs, beansprouts, protein of your choice, lime, ground peanuts, and chili flakes on the side",
    variants     : [
    { name       : "",
      description: "",
      price      : 65
    },
  ],
    protein      : ["Shrimp"],
  },
  {
    id           : "pork-pad-thai",
    category     : "Pad Thai",
    alt          : "Pork Pad Thai",
    topName      : "Pork",
    bottomName   : "Pad Thai",
    img          : porkPadKraPao,
    translateX   : "0px",
    translateY   : "0px",
    description  : "Eggs, beansprouts, protein of your choice, lime, ground peanuts, and chili flakes on the side",
    variants     : [
    { name       : "",
      description: "",
      price      : 65
    },
  ],
    isRecommended: true,
    protein      : ["Pork"],
  },
  {
    id           : "vegetables-pad-thai",
    category     : "Pad Thai",
    alt          : "Vegetables Pad Thai",
    topName      : "Vegetables",
    bottomName   : "Pad Thai",
    img          : vegetablesPadThai,
    translateX   : "0px",
    translateY   : "0px",
    description  : "Eggs, beansprouts, protein of your choice, lime, ground peanuts, and chili flakes on the side",
    variants     : [
    { name       : "",
      description: "",
      price      : 45
    },
  ],
    isVegetarian  : true,
  },

  // STIR FRY
  {
    id           : "beef-pad-kra-pao",
    category     : "Stir Fry",
    alt          : "Beef Pad Kra Pao",
    topName      : "Beef",
    bottomName   : "Pad Kra Pao",
    img          : beefPadKraPao,
    translateX   : "0px",
    translateY   : "0px",
    description  : "Fragrant Thai stir-fry with basil, protein of your choice, chopped green beans, fried egg. +15K upgrade rice to Egg Fried Rice",
    variants     : [
    { name       : "",
      description: "",
      price      : 65
    },
  ],
    protein      : ["Beef"],
  },
  {
    id           : "pork-pad-kra-pao",
    category     : "Stir Fry",
    alt          : "Pork Pad Kra Pao",
    topName      : "Pork",
    bottomName   : "Pad Kra Pao",
    img          : porkPadKraPao,
    translateX   : "0px",
    translateY   : "0px",
    description  : "Fragrant Thai stir-fry with basil, protein of your choice, chopped green beans, fried egg. +15K upgrade rice to Egg Fried Rice",
    variants     : [
    { name       : "",
      description: "",
      price      : 55
    },
  ],
    protein      : ["Pork"],
  },
  {
    id           : "chicken-pad-kra-pao",
    category     : "Stir Fry",
    alt          : "Chicken Pad Kra Pao",
    topName      : "Chicken",
    bottomName   : "Pad Kra Pao",
    img          : chickenPadKraPao,
    translateX   : "0px",
    translateY   : "0px",
    description  : "Fragrant Thai stir-fry with basil, protein of your choice, chopped green beans, fried egg. +15K upgrade rice to Egg Fried Rice",
    variants     : [
    { name       : "",
      description: "",
      price      : 55
    },
  ],
    protein      : ["Chicken"],
  },
  {
    id           : "shrimp-pad-kra-pao",
    category     : "Stir Fry",
    alt          : "Shrimp Pad Kra Pao",
    topName      : "Shrimp",
    bottomName   : "Pad Kra Pao",
    img          : shrimpPadKraPao,
    translateX   : "0px",
    translateY   : "0px",
    description  : "Fragrant Thai stir-fry with basil, protein of your choice, chopped green beans, fried egg. +15K upgrade rice to Egg Fried Rice",
    variants     : [
    { name       : "",
      description: "",
      price      : 75
    },
  ],
    protein      : ["Shrimp"],
  },
  {
    id           : "tempeh-pad-kra-pao",
    category     : "Stir Fry",
    alt          : "Tempeh Pad Kra Pao",
    topName      : "Tempeh",
    bottomName   : "Pad Kra Pao",
    img          : tempehPadKraPao,
    translateX   : "0px",
    translateY   : "0px",
    description  : "Fragrant Thai stir-fry with basil, protein of your choice, chopped green beans, fried egg. +15K upgrade rice to Egg Fried Rice",
    variants     : [
    { name       : "",
      description: "",
      price      : 45
    },
  ],
    hasTempeh    : true,
  },
  {
    id           : "beef-broccoli",
    category     : "Stir Fry",
    alt          : "Beef Broccoli",
    topName      : "Beef",
    bottomName   : "Broccoli",
    img          : beefBroccoli,
    translateX   : "0px",
    translateY   : "0px",
    description  : "+15K upgrade rice to Egg Fried Rice",
    variants     : [
    { name       : "",
      description: "",
      price      : 65
    },
  ],
    protein      : ["Beef"],
  },
  {
    id           : "cashew-chicken",
    category     : "Stir Fry",
    alt          : "Cashew Chicken",
    topName      : "Cashew",
    bottomName   : "Chicken",
    img          : cashewChicken,
    translateX   : "0px",
    translateY   : "0px",
    description  : "+15K upgrade rice to Egg Fried Rice",
    variants     : [
    { name       : "",
      description: "",
      price      : 55
    },
  ],
    protein      : ["Chicken"],
  },
  {
    id           : "kung-pao-chicken",
    category     : "Stir Fry",
    alt          : "Kung Pao Chicken",
    topName      : "Kung Pao",
    bottomName   : "Chicken",
    img          : kungpaoChicken,
    translateX   : "0px",
    translateY   : "0px",
    description  : "+15K upgrade rice to Egg Fried Rice",
    variants     : [
    { name       : "",
      description: "",
      price      : 55
    },
  ],
    isSpicy  : true,
    protein      : ["Chicken"],
  },
  {
    id           : "tom-yum-stir-fry",
    category     : "Stir Fry",
    alt          : "Tom Yum Stir Fry",
    topName      : "Tom Yum",
    bottomName   : "Stir Fry",
    img          : tomyumStirFry,
    translateX   : "0px",
    translateY   : "0px",
    description  : "+15K upgrade rice to Egg Fried Rice",
    variants     : [
    { name       : "",
      description: "",
      price      : 55
    },
  ],
    isSpicy  : true,
  },
  {
    id           : "crispy-pork-belly-rice",
    category     : "Stir Fry",
    alt          : "Crispy Pork Belly Rice",
    topName      : "Crispy Pork",
    bottomName   : "Belly Rice",
    img          : crispyPorkBellyRice,
    translateX   : "0px",
    translateY   : "0px",
    description  : "+15K upgrade rice to Egg Fried Rice",
    variants     : [
    { name       : "",
      description: "",
      price      : 60
    },
  ],
    protein      : ["Pork"],
  },

  // CHOW MEIN
  {
    id           : "chicken-chow-mein",
    category     : "Chow Mein",
    alt          : "Chicken Chow Mein",
    topName      : "Chicken",
    bottomName   : "Chow Mein",
    img          : chickenChowMein,
    translateX   : "0px",
    translateY   : "0px",
    description  : "Homemade noodles, eggs, vegetables, protein of your choice",
    variants     : [
    { name       : "",
      description: "",
      price      : 60
    },
  ],
    isRecommended: true,
    protein      : ["Chicken"],
  },
  {
    id           : "shrimp-chow-mein",
    category     : "Chow Mein",
    alt          : "Shrimp Chow Mein",
    topName      : "Shrimp",
    bottomName   : "Chow Mein",
    img          : shrimpChowMein,
    translateX   : "0px",
    translateY   : "0px",
    description  : "Homemade noodles, eggs, vegetables, protein of your choice",
    variants     : [
    { name       : "",
      description: "",
      price      : 65
    },
  ],
    protein      : ["Shrimp"],
  },
  {
    id           : "pork-chow-mein",
    category     : "Chow Mein",
    alt          : "Pork Chow Mein",
    topName      : "Pork",
    bottomName   : "Chow Mein",
    img          : porkChowMein,
    translateX   : "0px",
    translateY   : "0px",
    description  : "Homemade noodles, eggs, vegetables, protein of your choice",
    variants     : [
    { name       : "",
      description: "",
      price      : 65
    },
  ],
    protein      : ["Pork"],
  },
]
