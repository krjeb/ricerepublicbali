import republicFriedRice from "~/assets/images/dishes/fried-rice/republic-fried-rice.webp";
import chickenPadThai from "~/assets/images/dishes/pad-thai/chicken-pad-thai.webp";
import republicFriedNoodles from "~/assets/images/dishes/noodles/republic-fried-noodles.webp";
import wagyuFriedRice from "~/assets/images/dishes/fried-rice/wagyu-fried-rice.webp";
import yangzhouFriedRice from "~/assets/images/dishes/fried-rice/yangzhou-fried-rice.webp";

export interface Dish {
  id        : number;
  topName   : string;
  bottomName: string;
  img       : string;
  alt       : string;
  translateX: string;
  translateY: string;
}

export const DISHES: Dish[] = [
  {
    id        : 1,
    topName   : "Republic",
    bottomName: "Fried Rice",
    img       : republicFriedRice,
    alt       : "Republic Fried Rice",
    translateX: "0.25px",
    translateY: "-0.5px",
  },
  {
    id        : 2,
    topName   : "Chicken",
    bottomName: "Pad Thai",
    img       : chickenPadThai,
    alt       : "Chicken Pad Thai",
    translateX: "-0.75px",
    translateY: "-0.25px",
  },
  {
    id        : 3,
    topName   : "Republic",
    bottomName: "Fried Noodles",
    img       : republicFriedNoodles,
    alt       : "Republic Fried Noodles",
    translateX: "0px",
    translateY: "0px",
  },
  {
    id        : 4,
    topName   : "Wagyu",
    bottomName: "Fried Rice",
    img       : wagyuFriedRice,
    alt       : "Wagyu Fried Rice",
    translateX: "0.5px",
    translateY: "0px",
  },
  {
    id        : 5,
    topName   : "Yangzhou",
    bottomName: "Fried Rice",
    img       : yangzhouFriedRice,
    alt       : "Yangzhou Fried Rice",
    translateX: "1.5px",
    translateY: "0px",
  },
]
