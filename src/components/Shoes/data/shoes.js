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

        version: "Ver 1.0",
        date: "July 2026",
        category: "Shoes",
        fileFormat: "RAR",

        author: "Lockcaps",
        credits: "Kamatis2K",
        creditsTwo: "Mackubex",

        image: imageCard1,

        slides: [
            hero1,
            hero2,
            hero3,
            hero4,
        ],

        // FEATURES
        features: [
            "Kobe 4 Protro Mambacita",
            "Nike KD 19 Blood",
            "Nike Zoom GT Hustle 2",
            "Nike KD 19 Candy Apple",
        ],

        // COMPATIBILITY
        compatibility: {
            game: "NBA 2K14",
            platform: "PC",
            version: "Not yet specified",
        },

        // REQUIREMENTS
        requirements: [
            "A working NBA 2K14 PC installation.",
            "The downloaded shoe package.",
            "Enough storage space to extract the files.",
        ],

        // INSTALLATION
        installation: [
            "Download the shoes package.",
            "Extract the RAR archive.",
            "Read the included instructions to identify the correct shoe files and installation locations.",
            "Back up your original shoe files before replacing anything.",
            "Install the files according to the package instructions.",
            "Launch NBA 2K14 and check the shoe models in-game.",
        ],

        // IMPORTANT NOTES
        importantNotes: [
            "Back up your original shoe files before installing the package.",
            "Follow the included instructions to identify the correct installation locations.",
            "Check for overlapping files when using multiple shoe modifications.",
            "Some shoe modifications may require matching shoe assignments in your roster.",
        ],

        // FREQUENTLY ASKED QUESTIONS
        faqs: [
            {
                question: "What shoes are included in this package?",
                answer:
                    "The package features Kobe 4 Protro Mambacita, Nike KD 19 Blood, Nike Zoom GT Hustle 2, and Nike KD 19 Candy Apple designs.",
            },
            {
                question: "Is this shoe package compatible with NBA 2K14 PC?",
                answer:
                    "This package is intended for NBA 2K14 PC. Follow the included installation instructions and check any compatibility notes provided with the download.",
            },
            {
                question: "How do I install the shoe package?",
                answer:
                    "Download and extract the RAR archive. Read the included instructions to identify the correct shoe files and installation locations before installing them.",
            },
            {
                question: "Why are the new shoes not appearing in the game?",
                answer:
                    "Check whether you installed the files in the correct locations. Some shoe modifications may also require matching shoe assignments in your roster.",
            },
            {
                question: "Can I install this with other shoe mods?",
                answer:
                    "Yes, but check for overlapping files. Installing modifications that replace the same files may cause one shoe design to overwrite another.",
            },
            {
                question: "Should I back up my original shoe files?",
                answer:
                    "Yes. Always back up your original files before installing modifications so you can restore them if something goes wrong.",
            },
            {
                question: "Where can I download this shoe package?",
                answer:
                    "Use the Download Files section in this modal to access the MediaFire download page.",
            },
        ],
    },
];

export default ShoesData;