
import imageCard1 from "../data/roster-imgCard.jpg";
import hero1 from "../data/roster1.png";
import hero2 from "../data/roster2.png";
import hero3 from "../data/roster3.png";
import hero4 from "../data/roster4.png";
import hero5 from "../data/roster5.png";
import hero6 from "../data/roster6.png";

const rosterData = [
  {
    id: 1,
    slug: "nba-2k14-complete-roster-package",

    title: "NBA 2K14 Complete Roster Package",

    downloadUrl: [
      {
        name: "Download Complete Roster Package",
        url: "https://www.mediafire.com/file/b959074r9k357cy/Full_pack_Roster_v1.zip/file",
      },
    ],

    description:
      "A collection of roster files for different NBA 2K14 game modes, bringing together Exhibition, MyCAREER, Association, and Draft Class roster options.",

    descriptionModal:
      "The NBA 2K14 Complete Roster Package brings several roster options together in one download. Instead of downloading each roster separately, players can access the included roster files from a single package. The actual player updates and lineup changes depend on the version included in the downloaded archive.",

    version: "Ver 1.0",
    date: "July 2026",
    category: "Roster",
    fileFormat: "ZIP",

    author: "Lockcaps",
    credits: "Kamatis2k",
    creditsTwo: "Mackubex",

    image: imageCard1,

    slides: [
      hero1,
      hero2,
      hero3,
      hero4,
      hero5,
      hero6,
    ],

    features: [
      "Exhibition roster",
      "MyCAREER roster",
      "Association roster",
      "Draft Classes",
    ],

    compatibility: {
      game: "NBA 2K14",
      platform: "PC",
      version: "Not yet specified",
    },

    requirements: [
      "A working NBA 2K14 PC installation",
      "The downloaded roster package",
      "Enough storage space to extract the files",
    ],

    installation: [
      "Download the roster package.",
      "Extract the ZIP archive using a file extraction utility.",
      "Read any included installation instructions.",
      "Back up your existing roster and save files before replacing anything.",
      "Copy the files to the locations specified in the included instructions.",
      "Launch NBA 2K14 and check whether the roster loads correctly.",
    ],

    importantNotes: [
      "Back up your existing files before installing.",
      "Installation paths may vary depending on your game installation.",
      "Check the included README file for version-specific instructions.",
    ],

    faqs: [
      {
        question: "What is included in this package?",
        answer:
          "The package is described as containing Exhibition, MyCAREER, Association, and Draft Class roster files. Check the downloaded archive for the exact files.",
      },
      {
        question: "Can I use this with NBA 2K14 on PC?",
        answer:
          "This listing is intended for the PC version. Confirm the package instructions and compatibility before installing.",
      },
      {
        question: "Should I back up my original roster?",
        answer:
          "Yes. Always make a backup of your existing roster and save files before replacing game files.",
      },
    ],
  },
];

export default rosterData;
