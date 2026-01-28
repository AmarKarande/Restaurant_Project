import images from "./images";

const wines = [
  {
    title: "Bhindi Masala",
    price: "₹ 80",
    tags: "Okra stir fry | per dish",
  },
  {
    title: "Tawa Paneer",
    price: "₹100",
    tags: "Grilled paneer cubes in masala | per dish",
  },
  {
    title: "Matar Pulao",
    price: "₹120",
    tags: "Peas pilaf | per dish",
  },
  {
    title: "Besan Chilla",
    price: "₹ 60",
    tags: "Savory chickpea flour pancakes | per dish",
  },
  {
    title: "Cabbage Thoran",
    price: "₹ 60",
    tags: "Kerala-style sautéed cabbage with coconut | per dish",
  },
];

const cocktails = [
  {
    title: "Kheer",
    price: "₹ 80",
    tags: "Traditional rice pudding | 1 bowl",
  },
  {
    title: "Gajar ka Halwa",
    price: "₹100",
    tags: "Carrot halwa | per plate",
  },
  {
    title: "Rasgulla",
    price: "₹120",
    tags: "Bengali spongy sweets | 250gm",
  },
  {
    title: "Besan Ladoo",
    price: "₹ 60",
    tags: "Desi mithai | 250gm",
  },
  {
    title: "Gulab Jamun",
    price: "₹ 60",
    tags: "Soft and juicy | 250gm",
  },
];
const awards = [
  {
    imgUrl: images.award02,
    title: "Bib Gourmond",
    subtitle: "Lorem ipsum dolor sit amet, consectetur.",
  },
  {
    imgUrl: images.award01,
    title: "Rising Star",
    subtitle: "Lorem ipsum dolor sit amet, consectetur.",
  },
  {
    imgUrl: images.award05,
    title: "AA Hospitality",
    subtitle: "Lorem ipsum dolor sit amet, consectetur.",
  },
  {
    imgUrl: images.award03,
    title: "Outstanding Chef",
    subtitle: "Lorem ipsum dolor sit amet, consectetur.",
  },
];

export default { wines, cocktails, awards };
