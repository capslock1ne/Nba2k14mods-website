
import imageCard1 from "../data/images/shoesCard.jpg";
import hero1 from "../data/images/img-shoe1.jpg";
import hero2 from "../data/images/img-shoe2.jpg";
import hero3 from "../data/images/img-shoe3.jpg";
import hero4 from "../data/images/candy.jpg";

const ShoesData = [
  {
    id: 1,
    slug: "nba-2k14-shoes-package",

    title: "NBA 2K14 Shoes Package",
    titleTwo: "Shoes Package",

    downloadUrl: [
      {
        name: "Download Shoes Package",
        url: "https://www.mediafire.com/file/1kldoklqrnqlqwn/Nba_shoe_package.rar/file",
      },
    ],

    description:
      "Customize your NBA 2K14 experience with a collection of basketball shoe designs, including Kobe 4 Protro Mambacita, Nike KD 19 Blood, Nike Zoom GT Hustle 2, and Nike KD 19 Candy Apple.",

    descriptionModal:
      "The NBA 2K14 Shoes Collection is a footwear modification package featuring multiple basketball shoe designs. It gives players more options for customizing the appearance of footwear in-game. The collection includes several designs listed below.",

    date: "July 2026",
    version: "Ver 1.0",
    category: "Shoes",
    fileFormat: "RAR",

    credits: "Kamatis2K",
    creditsTwo: "Mackubex",
    author: "Lockcaps",

    image: imageCard1,

    slides: [
      hero1,
      hero2,
      hero3,
      hero4,
    ],

   
    installation: [
      "Download the shoes package.",
      "Extract the RAR archive.",
      "Read the included instructions to identify the correct shoe files and installation locations.",
      "Back up your original shoe files before replacing anything.",
      "Install the files according to the package instructions.",
      "Launch NBA 2K14 and check the shoe models in-game.",
    ],

  },
];

export default ShoesData;
