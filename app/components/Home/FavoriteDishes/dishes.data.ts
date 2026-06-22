export interface Dish {
  id        : number;
  topName   : string;
  bottomName: string;
  img       : string;
  srcSet    : string;
  alt       : string;
  translateX: string;
  translateY: string;
}

export const DISHES: Dish[] = [
  {
    id        : 1,
    topName   : "Republic",
    bottomName: "Fried Rice",
    img       : "/images/dishes/republic-fried-rice.webp",
    srcSet    : "/images/dishes/republic-fried-rice-240w.webp 240w, /images/dishes/republic-fried-rice-480w.webp 480w, /images/dishes/republic-fried-rice.webp 1080w",
    alt       : "Republic Fried Rice",
    translateX: "0.25px",
    translateY: "-0.5px",
  },
  {
    id        : 2,
    topName   : "Chicken",
    bottomName: "Pad Thai",
    img       : "/images/dishes/chicken-pad-thai.webp",
    srcSet    : "/images/dishes/chicken-pad-thai-240w.webp 240w, /images/dishes/chicken-pad-thai-480w.webp 480w, /images/dishes/chicken-pad-thai.webp 1080w",
    alt       : "Chicken Pad Thai",
    translateX: "-0.75px",
    translateY: "-0.25px",
  },
  {
    id        : 3,
    topName   : "Republic",
    bottomName: "Fried Noodles",
    img       : "/images/dishes/republic-fried-noodles.webp",
    srcSet    : "/images/dishes/republic-fried-noodles-240w.webp 240w, /images/dishes/republic-fried-noodles-480w.webp 480w, /images/dishes/republic-fried-noodles.webp 1080w",
    alt       : "Republic Fried Noodles",
    translateX: "0px",
    translateY: "0px",
  },
  {
    id        : 4,
    topName   : "Wagyu",
    bottomName: "Fried Rice",
    img       : "/images/dishes/wagyu-fried-rice.webp",
    srcSet    : "/images/dishes/wagyu-fried-rice-240w.webp 240w, /images/dishes/wagyu-fried-rice-480w.webp 480w, /images/dishes/wagyu-fried-rice.webp 1080w",
    alt       : "Wagyu Fried Rice",
    translateX: "0.5px",
    translateY: "0px",
  },
  {
    id        : 5,
    topName   : "Yangzhou",
    bottomName: "Fried Rice",
    img       : "/images/dishes/yangzhou-fried-rice.webp",
    srcSet    : "/images/dishes/yangzhou-fried-rice-240w.webp 240w, /images/dishes/yangzhou-fried-rice-480w.webp 480w, /images/dishes/yangzhou-fried-rice.webp 1080w",
    alt       : "Yangzhou Fried Rice",
    translateX: "1.5px",
    translateY: "0px",
  },
]
