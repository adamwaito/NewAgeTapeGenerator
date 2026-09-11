// ========================================
// EFFECT TOGGLES
// ========================================

const vintageGifEffect = true;
const photocopyEffect = true;
const xeroxPaperTones = [
    "rgb(254, 244, 127)",
    "rgb(160, 198, 255)",
    "rgb(255, 195, 195)",
    "rgb(174, 255, 190)"
];
const recentXeroxTones = [];
let artworkGenerationToken = 0;

function waitForImageDecode(image) {
    if (!image || !image.getAttribute("src")) return Promise.resolve();

    if (image.complete) {
        return Promise.resolve();
    }

    return new Promise((resolve) => {
        let isSettled = false;
        const finish = () => {
            if (isSettled) return;
            isSettled = true;
            resolve();
        };

        image.addEventListener("load", () => {
            if (typeof image.decode === "function") {
                image.decode().catch(() => undefined).finally(finish);
                return;
            }
            finish();
        }, { once: true });
        image.addEventListener("error", finish, { once: true });

        window.setTimeout(() => {
            if (image.complete) finish();
        }, 0);
    });
}

function finishArtworkConjuring(token) {
    const artworkArea = document.querySelector(".artwork-area");
    const images = [
        document.querySelector(".generated-layout .artwork-image"),
        document.getElementById("texture-screen"),
        document.getElementById("texture-multiply"),
        document.getElementById("texture-xerox-screen")
    ];

    Promise.all(images.map(waitForImageDecode)).then(() => {
        if (token === artworkGenerationToken) {
            artworkArea?.classList.remove("is-conjuring");
        }
    });
}

// ========================================
// WORD LIST — A
// ========================================

const wordsA = [
    "Transcendent",
    "Cosmic",
    "Calming",
    "Crystalline",
    "Forever",
    "Ancient",
    "Starborn",
    "Eternal",
    "Sageborn",
    "Oceanic",
    "Universal",
    "Peaceful",
    "Scenic",
    "Serene",
    "Prayerful",
    "Meditative",
    "Mindful",
    "Misty",
    "Mystic",
    "Arcane",
    "Occult",
    "Pagan",
    "Dolphin",
    "Playful",
    "Gentle",
    "Inner",
    "Internal",
    "Sounds of",
    "Memories of",
    "Dreams of",
    "Imaginary",
    "Wyld",
    "Immortal",
    "Radiant",
    "Dark",
    "Meditation",
    "Reaching for",
    "Searching for",
    "Pathways of",
    "Forest",
    "Green",
    "Beyond",
    "Enchanted",
    "Sacred",
    "Hidden",
    "Sexual",
    "Tantric",
    "Karmic",
    "Sensual",
    "Illuminated",
    "Boreal",
    "Tropical",
    "Perfect",
    "Infinite",
    "Celestial",
    "Portals to",
    "Stargate to",
    "Dreamscapes of",
    "Memories of",
    "Visions of",
    "Reflections of",
    "Whispers of",
    "Secrets of",
    "Mysteries of",
    "Journeys to",
    "Blessings of",
    "Communion with",
    "Communication with",
    "Transmutations of",
    "Cycles of",
    "Destinations of",
    "Illusions of",
    "Truths of",
    "Realms of",
    "Kingdoms of",
    "Orgasmic",
    "Dharmas of",
    "Chakras of",
    "Tantras of",
    "Rememberings of",
    "Senses of",
    "Vibrations of",
    "Frequencies of",
    "Moments of",
    "Vistas of",
    "Evenings of",
    "Mornings of",
    "Afternoons of",
    "Questing to",
    "Praying to",
    "Dancing to",
    "Journeying to",
    "Patchoouli",
    "Sandalwood",
    "Frankincense",
    "Sweetgrass",
    "Sweet",
    "Echoes of",
    "Ascending",
    "Transcending",
    "Awakening",
    "Stargazing",
    "Astral",
    "Voices of",
    "Stirring",
    "In Tune With",
    "Aligning With",
    "In Harmony With",
    "In Balance With",
    "In Equilibrium With",
    "In Symmetry With",
    "In Oneness With",
    "In Wholeness With",
    "Psychic",
    "Ethereal",
    "Extrasensory",
    "Clairvoyant",
    "Clairaudient",
    "Metaphysical",
    "Paranormal",
    "Supernatural",
    "Grounded",
    "Earthbound",
    "Starbound",
    "Spacial",
    "Interdimensional",
    "Temporal",
    "Prismatic",
    "Transformative",
    "Lightwork of",
    "Manifesting",
    "Manifestations of",
    "Reincarnated",
    "Emotional",
    "Holistic",
    "Natural",
    "Haunted",
    "Occulting",
    "Emergent",
    "Evolving",
    "Awakened",
    "Converging",
    "Diverging",
    "Hyperdimensional",
    "Multidimensional",
    "Nonbinary",
    "Fluid",
    "Existential",
    "Ontologies of",
    "Phenomena of",
    "Primordial",
    "Archetypal",
    "Mythological",
    "Primeval",
    "Ethereal",
    "Enigmatic",
    "Ephemeral",
    "Transitory",
    "Fleeting",
    "Temporary",
    "Jupiter's",
    "Saturn's",
    "Venus's",
    "The Universe's",
    "Rising",
    "Glass",
    "Guilded",
    "Silver",
    "Mists of",
    "Glimmers of",
    "Garlanded",
    "Cascading",
    "Cresting",
    "Intuitive",
    "Icey",
    "Digital",
    "Polyamorous",
    "Lives of",
    "Silence of",
    "Spirits in",
    "Truths within",
    "Moist",
    "Lush",
    "Fertile",
    "Aroused by",
    "Awakened by",
    "Touched by",
    "Caressed by",
    "Plant-based",
    "Omni",
    "Aqua",
    "Aquamarine",
    "The",
    "Of",


    

];


// ========================================
// WORD LIST — B
// ========================================

const wordsB = [
    "Blooms",
    "Dew",
    "Peace",
    "Runes",
    "Frequencies",
    "Moments",
    "Vistas",
    "Evening",
    "Morning",
    "Afternoon",
    "Prayer",
    "Stargate",
    "Portals",
    "Dreamscapes",
    "Landscapes",
    "Oceanstar",
    "Mindbloom",
    "Constellations",
    "Solace",
    "Paradise",
    "Enigma",
    "Flow",
    "Communion",
    "Communication",
    "Dreams",
    "Imagination",
    "Transmutations",
    "Journey",
    "Mystery",
    "Cycles",
    "Moonbeams",
    "Pipes",
    "Crystals",
    "Illusions",
    "Destinations",
    "Mountains",
    "Tantra",
    "Dharma",
    "Chakras",
    "Sensuality",
    "Massage",
    "Borealis",
    "Aurora",
    "平和な水",
    "Starseed",
    "Mind",
    "Serenity",
    "Eternity",
    "Kingdoms",
    "Realms",
    "Sage",
    "Mist",
    "Torrent",
    "Worlds",
    "Waves",
    "Secrets",
    "Whispers",
    "Reflections",
    "Meditations",
    "Sanctuary",
    "Sanctum",
    "Oasis",
    "Haven",
    "Reverie",
    "Tranquility",
    "Quietude",
    "Stillness",
    "Solitude",
    "Silence",
    "Harmony",
    "Balance",
    "Equilibrium",
    "Symmetry",
    "Oneness",
    "Wholeness",
    "Senses",
    "Vibrations",
    "Frequencies",
    "Blessings",
    "Echoes",
    "Consiousness",
    "Awareness",
    "Enlightenment",
    "Illumination",
    "Transcendence",
    "Ascension",
    "Earthstar",
    "Moonstar",
    "Sunstar",
    "Soulseed",
    "Projections",
    "Visions",
    "Longing",
    "Searching",
    "Reaching",
    "Questing",
    "Prayers",
    "Ceremonies",
    "Rituals",
    "Epiphany",
    "Stones",
    "Minerals",
    "Gems",
    "Jewels",
    "Treasures",
    "Ontology",
    "Metaphysics",
    "Cosmology",
    "Epistemology",
    "Auras",
    "Lightwork",
    "Synchronicity",
    "Destiny",
    "Intelligence",
    "Energies",
    "Knowledges",
    "Wisdoms",
    "Questionings",
    "Beams",
    "Sexuality",
    "Tantrics",
    "Pleasures",
    "Sensations",
    "Affections",
    "Affirmations",
    "Meditations",
    "Starscapes",
    "Starfields",
    "Starways",
    "Wishtrails",
    "Heavenscapes",
    "Celestials",
    "Wholeness",
    "Truthscapes",
    "Runes",
    "Artifacts",
    "Relics",
    "Symbols",
    "Solace",
    "Rising Sign",
    "Dewdrops",
    "Medium",
    "Stars",
    "Hope",
    "Daydreams",
    "Nightdreams",
    "Fields",
    "Mindfields",
    "Frost",
    "Barista",
    "Polycule",
    "Animation",
    "Touch",
    "Caresses",
    "Kisses",
    "Whalesong",
    "Mantra",
    "Godhead",
    "Plazas",
    "Sanctuary",
    "Henge",
    "Orbs",
    "Spheres",
    "Druids",
    "Groves",
    "Wokeness",
 



 

];


// ========================================
// FIRST NAMES
// ========================================

const firstNames = [
    "Karen",
    "Susan",
    "Brenda",
    "Olivia",
    "John",
    "Alexander P.",
    "Yoshi",
    "Guru",
    "Dr. Elizabeth",
    "Dr. Stephen",
    "Aaron C.",
    "Matt",
    "Bob",
    "Bill",
    "Kyle",
    "Hitoshi R.",
    "Masayuki",
    "Sachiko",
    "Keiko",
    "Stefan",
    "Alan G.",
    "Christine",
    "Dr. Judy",
    "Murphy",
    "Adam",
    "Sylvia",
    "Sarah Jessica",
    "Jennifer Lee",
    "Bob Joseph",
    "Gordon",
    "Cynthia",
    "Dr. Miranda",
    "C. J.",
    "D. G.",
    "K. Mckenzie",
    "Ernst",
    "Paul",
    "Pauline",
    "Simone De",
    "High Priestess",
    "Elinor",
    "Doctor",
    "Professor",
    "Tiffany Saint",
    "Kelly R. L.",
    "Samantha",
    "Ronald",
    "Peter",
    "Pam",
    "Mike",
    "Steve",
    "Deb",
    "Bev",
    "Jules",
    "Zachary",
    "Homer",
    "",
    "Father",
    "Mother",
    "Sister",
    "Brother",
    "Bud",
    "Skip",
    "Scooter",
    "Buddy",
    "Butch",
    "Sissy",
    "Terry",
    "Jamie",
    "Kathy",
    "Karen",
    "Linda",
    "Patricia",
    "Deborah",
    "Rose",
    "Daisy",
    "Lily",
    "Violet",
    "Iris",
    "Poppy",
    "Flo",
    "Dotty",
    "Blue",
    "Sky",
    "Skylar",
    "Aurora",
    "Luna",
    "Sol",
    "Stella",
    "Celeste",
    "Nova",
    "Orion",
    "Lyra",
    "Cassiopeia",
    "Airick",
    "Zephyr",
    "Orpheus",
    "Kate",
    "Cath",
    "Banana",
    "BJ",
    "Spencer",
    "Professor M. C.",
    "Angel",
    "Winona",


];


// ========================================
// LAST NAMES
// ========================================

const lastNames = [
    "Suzuki",
    "Tanaka",
    "Watanabe",
    "Ito",
    "Kobayashi",
    "Johnson",
    "H. Williams",
    "White",
    "P. Tremblay",
    "Ivanov",
    "Devi",
    "Collins",
    "Saint Claire",
    "Murati",
    "Fisher",
    "Waito",
    "Winkler",
    "Schmidt",
    "Lang",
    "Willems",
    "Dupont",
    "Vukovic",
    "Christensen",
    "Olsen",
    "Koppel",
    "Dubois",
    "Leroy",
    "Fournier",
    "Kennedy",
    "Lefebvre",
    "Petite",
    "Perrier",
    "San Pallegrino",
    "La Croix",
    "III",
    "the Knowing",
    "the Seeing",
    "Guðmundsdóttir",
    "Håkansson",
    "Müller",
    "Schneider",
    "Balážová",
    "Novák",
    "Kovařík",
    "Dvořák",
    "Adebayo",
    "Oluwaseun",
    "Okonkwo",
    "Nwankwo",
    "Chukwuemeka",
    "Qureshi",
    "Hussain",
    "Khan",
    "Patel",
    "Singh",
    "Sharma",
    "Gupta",
    "",
    "Lionheart",
    "Sunstrider",
    "Moonshadow",
    "The Dog",
    "Sunflower",
    "Phoenix",
    "Al-Saddique",
    "Al-Mansour",
    "Cohen",
    "Levi",
    "Goldberg",
    "García",
    "Hernández",
    "Torres",
    "Flores",
    "Rivera",
    "Cloud",
    "Brown",
    "Miller",
    "Hollingworth IV",
    "Taylor",
    "Jackson",
    "Freemont",
    "Hawthorne",
    "Montgomery",
    "Harrington",
    "Winchester",
    "Kingsley",
    "Fairchild",
    "Price",
    "Järv",
    "Håkansson",
    "Öberg",
    "Ødegård",
    "Binesi",
    "Rossi",
    "Bianchi",
    "Ferrari",
    "Mukwa",
    "Nguyen",
    "Tran",
    "Le",
    "Pham",
    "Ho",
    "Ngoc",
    "Dang",


];


// ========================================
// ARTWORK
// ========================================

const artwork = [
    "MIL32015.webp",
    "MIL32046.webp",
    "MIL32056.webp",
    "MIL32081.webp",
    "MIL32082.webp",
    "MIL32092.webp",
    "CG0001.webp",
    "CG0002.webp",
    "CG0010.webp",
    "CG0011.webp",
    "CG0012.webp",
    "CG0021.webp",
    "CG0034.webp",
    "CG0037.webp",
    "CG0042.webp",
    "CG0046.webp",
    "CG0049.webp",
    "CG0052.webp",
    "CG0056.webp",
    "CG0065.webp",
    "CG0077.webp",
    "CG0093.webp",
    "CG0095.webp",
    "CG0100.webp",
    "Cloudscape 3.0•32•1024x512.webp",
    "ForestFloor 1.0•32•640x480.webp",
    "Jupiter 1.0•32•2048x1024.webp",
    "MilkyWay 1.0•32•640x480.webp",
    "Rainforest 1.0•32•1024x512.webp",
    "Sand 1.0•32•1024x512.webp",
    "Trees 1.0•32•640x480.webp",
    "Pittosporum 1.0•32•640x480.webp",
    "Silver Lamium 1.0•32•640x480.webp",
    "Gray Santolina 1.0•32•640x480.webp",
    "MIL32069.webp",
    "MIL32085.webp",
    "MIL32052.webp",
    "MIL32072.webp",
    "MIL32084.webp",
    "IMG0006.webp",
    "IMG0009.webp",
    "IMG0010.webp",
    "IMG0011.webp",
    "IMG0015.webp",
    "IMG0020.webp",
    "IMG0023.webp",
    "IMG0029.webp",
    "IMG0036.webp",
    "IMG0053.webp",
    "IMG0063.webp",
    "IMG0065.webp",
    "IMG0066.webp",
    "IMG0071.webp",
    "IMG0083.webp",
    "IMG0089.webp",
    "IMG0090.webp",
    "IMG0091.webp",
    "IMG0092.webp",
    "IMG0094.webp",
    "IMG0096.webp",
    "IMG0015 2.webp",
    "IMG0057.webp",
    "IMG0072.webp",
    "IMG0099.webp",
    "OBJ01005.webp",
    "OBJ01002.webp",
    "OBJ01007.webp",
    "OBJ01010.webp",
    "IMG0049.webp",
    "IMG0007.webp",
    "IMG0009 2.webp",
    "IMG0001.webp",
    "IMG0031.webp",
    "IMG0034.webp",
    "IMG0006 2.webp",
    "IMG0020 2.webp",
    "IMG0019.webp",
    "IMG0088.webp",
    "IMG0093.webp",
    "IMG0091.webp",
    "IMG0085.webp",
    "IMG0056.webp",
    "IMG0051.webp",
    "IMG0008.webp",
    "IMG0014.webp",
    "BIMG0050.webp",
    "BIMG0002.webp",
    "BIMG0006.webp",
    "BIMG0012.webp",
    "BIMG0041.webp",
    "BIMG0042.webp",
    "BIMG0045.webp",
    "LOTUSFLO.webp",
    "MASK.webp",
    "GALAXIES.webp",
    "FINGERPT.webp",
    "CORAL.webp",
    "ANGLES.webp",
    "WAVE.webp",
    "WASH.webp",
    "CLOUDNEP.webp",
    "CRESCENT.webp",
    "CUMULO.webp",
    "CYCLONE.webp",
    "GREATRED.webp",
    "GULFMEX.webp",
    "LAGOON.webp",
    "NEPTUNE.webp",
    "URANUS.webp",
    "VELA.webp",
    "VOLCANO.webp",
    "RF025.webp",
    "RF024.webp",
    "RF021.webp",
    "RF010.webp",
    "RF003.webp",
    "RF002.webp",
    "RF035.webp",
    "RF085.webp",
    "RF083.webp",
    "RF079.webp",
    "RF078.webp",
    "RF068.webp",
    "RF106.webp",
    "RF101.webp",
    "RF094.webp",
    "RF020.webp",
    "RF042.webp",
    "RF041.webp",
    "RF037.webp",
    "IMG0066b.webp",
    "IMG0057b.webp",
    "IMG0048b.webp",
    "IMG0036b.webp",
    "IMG0031b.webp",
    "IMG0017b.webp",
    "IMG0014b.webp",
    "MP003032.webp",
    "MP003033.webp",
    "MP003048.webp",
    "MP003047.webp",
    "MP003001.webp",
    "MP003005.webp",
    "MP003007.webp",
    "MP003010.webp",
    "MP003009.webp",
    "MP003026.webp",
    "MP003016.webp",
    "MP003017.webp",
    "MP003022.webp",
    "MP003046.webp",
    "MP003041.webp",
    "MP003015.webp",
    "MP003035.webp",
    "MP003044.webp",
    "valery-rabchenyuk-MOWiJ_URUHU-unsplash.webp",
    "pagie-page-UaaHbkk40Ow-unsplash.webp",
    "rudney-uezu-l93tk44HErI-unsplash.webp",
    "HJ004_350A.webp",
    "HJ005_350A.webp",
    "HJ010_350A.webp",
    "HJ015_350A.webp",
    "HJ036_350A.webp",
    "HJ046_350A.webp",
    "HJ048_350A.webp",
    "HJ053_350A.webp",
    "HJ060_350A.webp",
    "HJ072_350A.webp",
    "HJ075_350A.webp",
    "HJ096_350A.webp",
    "HJ117_350A.webp",
    "HJ123_350A.webp",
    "HJ137_350A.webp",
    "HJ140_350A.webp",
    "HJ143_350A.webp",
    "HJ197_350A.webp",
    "HJ198_350A.webp"


];

const recentArtwork = [];


// ========================================
// SCREEN TEXTURES
// ========================================

const screenTextures = [
    "texture_screen1.png",
    "texture_screen2.png",
    "texture_screen3.png",
    "texture_screen4.png"
];


// ========================================
// MULTIPLY TEXTURES
// ========================================

const multiplyTextures = [
    "texture_multiply1.png",
    "texture_multiply2.png",
    "texture_multiply3.png"
];

// ========================================
// PRICE TAG STICKERS
// ========================================

const stickers = [
    "sticker1.png",
    "sticker2.png",
    "sticker3.png",
    "sticker4.png",
    "sticker5.png",
    "sticker6.png",
    "sticker7.png",
    "sticker8.png"
];


// ========================================
// LAYOUTS
// ========================================

const layouts = [
    "full",
    "square-border",
    "square-bottom",
    "portrait-border",
    "diamond"
];

const layoutWeights = [
    { value: "full", weight: 0.9 },
    { value: "square-border", weight: 1 },
    { value: "square-bottom", weight: 1.2 },
    { value: "portrait-border", weight: 0.4 },
    { value: "diamond", weight: 0.4 }
];

const recentLayouts = [];


// ========================================
// BORDER COLOURS
// ========================================

const borderColours = [
    "#eeeae0",
    "#f2eee4",
    "#dedbd0",
    "#d7d3c5",
    "#e7dfd0",
    "#d8d9ce"
];


// ========================================
// PORTRAIT BORDER BACKGROUND COLOURS
// ========================================

const portraitBorderColours = [
    "#a8a58c",
    "#a3897a",
    "#73876b",
    "#5b6c74",
    "#98718a",
    "#a08a5f"
];

function getPortraitBackgroundColour() {

    return randomItem(portraitBorderColours);
}


// ========================================
// RANDOM FONTS
// ========================================

const randomFonts = [
    "Archivo Narrow",
    "Roboto",
    "Jim Nightshade",
    "Felipa",
    "Jura",
    "Spectral",
    "Almendra",
    "Quintessential",
    "Cinzel Decorative",
    "forager",
    "brush-script-std",
    "blippo-mn",
    "stop-mn",
    "bd-geminis",
    "times-italic",
    
];


// ========================================
// BLACK-BOTTOM FONTS
// ========================================

const bottomLayoutFonts = [
    "Roboto",
    "Archivo Narrow"
];


const squareBorderFonts = [
    "Archivo Narrow",
    "Roboto",
    "Jim Nightshade",
    "Felipa",
    "Spectral",
    "Almendra",
    "Cinzel Decorative",
    "forager",
    "brush-script-std",
];


// ========================================
// WORD BAR
// ========================================

const barWords = [
    "RELAXATION",
    "Serenity",
    "Inner Peace",
    "INSTRUMENTAL",
    "Healing Music",
    "Religious",
    "Meditation",
    "WELLBEING",
    "PSYCHIC POWER",
    "SPIRITUAL",
    "Calmness",
    "Tranquility",
    "INNER HARMONY",
    "Stress Relief",
    "REFLECTIONS",
    "MEDITATIVE",
    "Subliminal",
    "Easy Listening"
];


// ========================================
// WORD BAR COLOURS
// ========================================

const barColours = [
    "#bbbf8f",
    "#e2d8c9",
    "#cbd4c5",
    "#abc9d0",
    "#d8c8c0",
    "#b49dcb",
    "#dedbd0",
    "#d3c3a7"
];


// ========================================
// CHROME WORD BAR
// ========================================

const chromeBarWords = [
    "CHROMIUM DIOXIDE",
    "CrO₂ C H R O M E ⬪ D I O X I D E",
    "[◗◖] DOLBY SYSTEM",
    "▶STEREO◀",
];

const chromeBarColours = [
    "#202020bc",
    "#ec292992",
    "#ff000043",
    "#2963ec61",
];

const chromeBarFonts = [
    "overtime-lcd-pro",
    "arial-black",
    "sans-serif"
];


// ========================================
// TAGLINE — WORD LIST A
// ========================================

const taglineWordsA = [
    "Healing",
    "Electronic",
    "Prayerful",
    "Sacred",
    "World",
    "Healing",
    "Sonic",
    "Tantric",
    "Instrumental",
    "Synthesized",
    "Experimental",
    "Medicinal",
    "Herbal",
    "Therapeutic",
    "Scientifically Proven",
    "Ethereal",
    "Transcendental",
    "Wordless",
    "Carbon Neutral",
    "High Fidelity",
    "International",
    "Ethnic",
    "Improvised",
    "Jazzy",
    "Naturopathic",
    "Homeopathic",

];


// ========================================
// TAGLINE — WORD LIST B
// ========================================

const taglineWordsB = [
    "Music",
    "Sounds",
    "Flutes",
    "Vibrations",
    "Transmissions",
    "Communications",
    "Melodies",
    "Rhythms",
    "Whispers",
    "Prayers",
    "Excursions",
    "Sonics",
    "Frequencies",
    "Mantras",
    "Hymns",
    "Harmonics",
    "Movements",
    "Suites",
    "Compositions",
    "Symphony",
    "Concertos",
    "Moods"
];


// ========================================
// TAGLINE — WORD LIST C
// ========================================

const taglineWordsC = [
    "for Massage and Meditation",
    "for Contemplation",
    "for Mental Clarity",
    "for Psychic Peace",
    "for World Peace",
    "for Sexual Healing",
    "for Self Actualization",
    "for Lightworkers",
    "for Dance and Massage",
    "for Contemporary Dance",
    "for Meditation",
    "for Yoga",
    "for Searchers",
    "for Tantric Yoga",
    "for Department Stores",
    "for Lobbies",
    "for Computer Scientists",
    "for Oneness",
    "for Artists",
    "for Music Therapy",
    "for Healing Trauma",
    "for the Rapture",
    "for Breakfast or Lunch",
    "for Cafes",
    "for Advertising",
    "for Reiki",
    "for Sound Healing",
    "for Bodywork",
    "for Aromatherapy",
    "for Earthships",
    "for Eco Villages",
    "for Community Centers",
    "for Retirement Communities",
    "for Communes",
    "for Spas",
    "for Sauna",
    

];


// ========================================
// TAGLINE FONTS
// ========================================

const taglineFonts = [
    "times",
    "Archivo Narrow",
    "brush-script-std"
];


// ========================================
// RANDOM ITEM
// ========================================

function randomItem(array) {

    return array[
        Math.floor(
            Math.random() * array.length
        )
    ];
}


function randomWeightedItem(items) {

    const totalWeight = items.reduce(
        (total, item) => total + item.weight,
        0
    );

    let threshold = Math.random() * totalWeight;

    for (const item of items) {

        threshold -= item.weight;

        if (threshold <= 0) {
            return item.value;
        }
    }

    return items[items.length - 1].value;
}


function randomWeightedItemNoRepeat(items, recentItems, maxRecent = 20) {

    const availableItems =
        items.filter(
            item => !recentItems.includes(item.value)
        );

    const sourceItems =
        availableItems.length > 0
            ? availableItems
            : items;

    const totalWeight = sourceItems.reduce(
        (total, item) => total + item.weight,
        0
    );

    let threshold = Math.random() * totalWeight;

    for (const item of sourceItems) {
        threshold -= item.weight;
        if (threshold <= 0) {
            recentItems.push(item.value);
            if (recentItems.length > maxRecent) {
                recentItems.shift();
            }
            return item.value;
        }
    }

    const fallback = sourceItems[sourceItems.length - 1].value;
    recentItems.push(fallback);
    if (recentItems.length > maxRecent) {
        recentItems.shift();
    }
    return fallback;
}


// ========================================
// RANDOM ITEM WITH RECENT REJECTION
// ========================================

function randomItemNoRepeat(array, recentItems, maxRecent = 20) {

    const availableItems =
        array.filter(
            item => !recentItems.includes(item)
        );

    const sourceArray =
        availableItems.length > 0
            ? availableItems
            : array;

    const item =
        sourceArray[
            Math.floor(
                Math.random() * sourceArray.length
            )
        ];

    recentItems.push(item);

    if (recentItems.length > maxRecent) {
        recentItems.shift();
    }

    return item;
}


// ========================================
// GENERATE ALBUM NAME
// ========================================

function generateName() {

    const wordA =
        randomItem(wordsA);

    const wordB =
        randomItem(wordsB);

    return `${wordA} ${wordB}`;
}


// ========================================
// GENERATE ARTIST NAME
// ========================================

function generateArtistName() {

    const firstName =
        randomItem(firstNames);

    const lastName =
        randomItem(lastNames);

    return `${firstName} ${lastName}`;
}


// ========================================
// AUTO-SIZE TEXT
// ========================================

function autoSizeText(
    element,
    maxSize,
    minSize,
    availableWidth
) {

    let fontSize = maxSize;

    element.style.fontSize =
        `${fontSize}px`;

    while (
        element.scrollWidth > availableWidth &&
        fontSize > minSize
    ) {

        fontSize -= 1;

        element.style.fontSize =
            `${fontSize}px`;
    }
}


// ========================================
// CREATE WORD BAR
// ========================================

function createWordBar() {

    // 35% chance of appearing

    if (Math.random() >= 0.35) {
        return null;
    }


    const bar =
        document.createElement("div");

    bar.className =
        "word-bar";


    // ====================================
    // RANDOM WORD
    // ====================================

    const word =
        randomItem(barWords);

    bar.textContent =
        word;


    // ====================================
    // RANDOM COLOUR
    // ====================================

    bar.style.backgroundColor =
        randomItem(barColours);


    // ====================================
    // AUTO LETTER SPACING
    // ====================================

    /*
        Start with normal spacing and
        gradually increase it until the
        word occupies most of the width.
    */

    bar.style.letterSpacing =
        "0px";

    const targetWidth =
        542 * 0.88;

    let spacing = 0;

    while (
        bar.scrollWidth < targetWidth &&
        spacing < 25
    ) {

        spacing += 0.25;

        bar.style.letterSpacing =
            `${spacing}px`;
    }


    return bar;
}


// ========================================
// CREATE CHROME WORD BAR
// ========================================

function createChromeWordBar(regularBarAtBottom = false) {

    // 5% chance of appearing

    if (Math.random() >= 0.05) {
        return null;
    }


    const bar =
        document.createElement("div");

    bar.className =
        "word-bar word-bar-chrome";


    // ====================================
    // RANDOM WORD
    // ====================================

    const word =
        randomItem(chromeBarWords);

    bar.textContent =
        word;


    // ====================================
    // RANDOM COLOUR
    // ====================================

    bar.style.backgroundColor =
        randomItem(chromeBarColours);


    // ====================================
    // RANDOM FONT
    // ====================================

    const selectedFont =
        randomItem(chromeBarFonts);

    bar.style.fontFamily =
        `"${selectedFont}", sans-serif`;


    // ====================================
    // PLACEMENT — OPPOSITE OF REGULAR BAR
    // ====================================

    if (regularBarAtBottom) {
        bar.style.top = "0px";
        bar.style.bottom = "auto";
    } else {
        bar.style.top = "auto";
        bar.style.bottom = "0px";
    }


    // ====================================
    // LETTER SPACING
    // ====================================

    bar.style.letterSpacing =
        "0.4em";


    return bar;
}


// ========================================
// GENERATE TAGLINE
// ========================================

function generateTagline() {

    const wordA =
        randomItem(taglineWordsA);

    const wordB =
        randomItem(taglineWordsB);

    const wordC =
        randomItem(taglineWordsC);

    return `${wordA} ${wordB} ${wordC}`;
}


// ========================================
// CREATE TAGLINE
// ========================================

/*
    Bottom-third tagline, e.g. "Electronic Sounds
    for Contemplation". Appears 40% of the time,
    and never when a word bar already occupies the
    same bottom area (see layout-square-border).
*/

function createTagline(wordBarAtBottom = false) {

    if (wordBarAtBottom || Math.random() >= 0.4) {
        return null;
    }

    const tagline =
        document.createElement("div");

    tagline.className =
        "tagline";

    tagline.textContent =
        generateTagline();

    const selectedFont =
        randomItem(taglineFonts);

    tagline.style.fontFamily =
        `"${selectedFont}", serif`;

    return tagline;
}


// ========================================
// LAYOUT 1 — FULL IMAGE
// ========================================

function createFullLayout(
    image,
    title,
    artist
) {

    const layout =
        document.createElement("div");

    layout.className =
        "layout-full";


    // ====================================
    // ARTWORK
    // ====================================

    const artworkImage =
        document.createElement("img");

    artworkImage.className =
        "artwork-image";

    artworkImage.decoding =
        "async";

    artworkImage.src =
        `assets/artwork/${image}`;


    // ====================================
    // RANDOM FONT
    // ====================================

    const selectedFont =
        randomItem(randomFonts);


    // ====================================
    // RANDOM TEXT POSITION
    // ====================================

    const textPositions = [
        "bottom-center",
        "top-center",
        "bottom-left",
        "bottom-right",
        "middle-left",
        "middle-right",
        "top-left",
        "top-right",
        "rotated-center-above"
    ];

    const selectedPosition =
        randomItem(textPositions);

    layout.classList.add(
        selectedPosition
    );


    // ====================================
    // RANDOM TEXT SIZE
    // ====================================

    const textSizes = [
        {
            title: 38,
            artist: 18
        },
        {
            title: 48,
            artist: 20
        },
        {
            title: 60,
            artist: 20
        },
        {
            title: 72,
            artist: 22
        }
    ];

    const selectedSize =
        randomItem(textSizes);

    if (selectedPosition === "rotated-center-above") {
        selectedSize.title = 72;
        selectedSize.artist = 20;
    }


    // ====================================
    // TITLE
    // ====================================

    const titleElement =
        document.createElement("div");

    titleElement.className =
        "title";

    titleElement.textContent =
        title;

    titleElement.style.fontFamily = `"${selectedFont}", sans-serif`;

    titleElement.style.fontSize =
        `${selectedSize.title}px`;


    // ====================================
    // ARTIST
    // ====================================

    const artistElement =
        document.createElement("div");

    artistElement.className =
        "artist";

    artistElement.textContent =
        artist;

    artistElement.style.fontFamily = `"${selectedFont}", sans-serif`;

    artistElement.style.fontSize =
        `${selectedSize.artist}px`;

    artistElement.style.letterSpacing =
        "0.4em";

    if (selectedPosition === "rotated-center-above") {
        titleElement.style.transform = "rotate(-15deg)";
        artistElement.style.transform = "rotate(-15deg)";
    }


    // ====================================
    // WORD BAR
    // ====================================

    const wordBar =
        createWordBar();

    if (wordBar) {

        layout.appendChild(
            wordBar
        );

        layout.classList.add(
            "has-top-bar"
        );
    }

    const chromeWordBar =
        createChromeWordBar(false);

    if (chromeWordBar) {

        layout.appendChild(
            chromeWordBar
        );
    }


    // ====================================
    // TAGLINE
    // ====================================

    /*
        Skipped when title/artist already sit in
        the bottom third (bottom-center/left/right)
        to avoid overlapping them. The word bar here
        always sits at the top, so it never conflicts.
    */

    const isBottomTextPosition =
        selectedPosition === "bottom-center" ||
        selectedPosition === "bottom-left" ||
        selectedPosition === "bottom-right";

    const tagline =
        isBottomTextPosition
            ? null
            : createTagline();

    if (tagline) {
        layout.appendChild(
            tagline
        );
    }


    // ====================================
    // ASSEMBLE
    // ====================================

    layout.appendChild(
        artworkImage
    );

    layout.appendChild(
        titleElement
    );

    layout.appendChild(
        artistElement
    );


    document
        .getElementById("generated-layout")
        .appendChild(layout);


    // ====================================
    // AUTO-SIZE
    // ====================================

    autoSizeText(
        titleElement,
        selectedSize.title,
        22,
        482
    );

    autoSizeText(
        artistElement,
        selectedSize.artist,
        14,
        482
    );


    // ====================================
    // DYNAMIC TEXT SPACING
    // ====================================

    const gap = 12;

    const titleHeight =
        titleElement.offsetHeight;

    const artistHeight =
        artistElement.offsetHeight;


    // ====================================
    // BOTTOM POSITIONS
    // ====================================

    if (
        selectedPosition === "bottom-center" ||
        selectedPosition === "bottom-left" ||
        selectedPosition === "bottom-right"
    ) {

        const artistBottom = 32;

        const titleBottom =
            artistBottom +
            artistHeight +
            gap;

        titleElement.style.bottom =
            `${titleBottom}px`;

        artistElement.style.bottom =
            `${artistBottom}px`;
    }


    // ====================================
    // TOP POSITIONS
    // ====================================

    if (
        selectedPosition === "top-center" ||
        selectedPosition === "top-left" ||
        selectedPosition === "top-right"
    ) {

        /*
            If the bar exists, CSS will move
            this group down.
        */

        const titleTop =
            wordBar ? 95 : 45;

        const artistTop =
            titleTop +
            titleHeight +
            gap;

        titleElement.style.top =
            `${titleTop}px`;

        artistElement.style.top =
            `${artistTop}px`;
    }


    // ====================================
    // MIDDLE POSITIONS
    // ====================================

    if (
        selectedPosition === "middle-left" ||
        selectedPosition === "middle-right"
    ) {

        const totalHeight =
            titleHeight +
            gap +
            artistHeight;

        const blockTop =
            (863 - totalHeight) / 2;

        titleElement.style.top =
            `${blockTop}px`;

        artistElement.style.top =
            `${blockTop +
            titleHeight +
            gap}px`;
    }


    return layout;
}


// ========================================
// LAYOUT 2 — SQUARE + BORDER
// ========================================

function createSquareBorderLayout(
    image,
    title,
    artist
) {

    const layout =
        document.createElement("div");

    layout.className =
        "layout-square-border";


    // ====================================
    // RANDOM BORDER COLOUR
    // ====================================

    layout.style.backgroundColor =
        randomItem(borderColours);


    // ====================================
    // ARTWORK
    // ====================================

    const artworkImage =
        document.createElement("img");

    artworkImage.className =
        "artwork-image";

    artworkImage.decoding =
        "async";

    artworkImage.src =
        `assets/artwork/${image}`;


    // ====================================
    // RANDOM FONT
    // ====================================

    const selectedFont =
        randomItem(squareBorderFonts);


    // ====================================
    // RANDOM TYPOGRAPHY ARRANGEMENT
    // ====================================

    const artistAbove =
        Math.random() < 0.5;


    // ====================================
    // ARTIST ABOVE / TITLE BELOW
    // ====================================

    if (artistAbove) {

        const artistElement =
            document.createElement("div");

        artistElement.className =
            "artist-top";

        artistElement.textContent =
            artist;

        artistElement.style.fontFamily =
            `"${selectedFont}", sans-serif`;

        artistElement.style.fontSize =
            "24px";

        artistElement.style.letterSpacing =
        "0.3em";


        const titleElement =
            document.createElement("div");

        titleElement.className =
            "title-bottom";

        titleElement.textContent =
            title;

        titleElement.style.fontFamily =
            `"${selectedFont}", sans-serif`;

        titleElement.style.fontSize =
            "38px";


        layout.appendChild(
            artistElement
        );

        layout.appendChild(
            titleElement
        );

        layout.appendChild(
            artworkImage
        );


        document
            .getElementById("generated-layout")
            .appendChild(layout);


        autoSizeText(
            artistElement,
            24,
            18,
            482
        );

        autoSizeText(
            titleElement,
            38,
            26,
            482
        );
    }


    // ====================================
    // TITLE LEFT / ARTIST RIGHT
    // ====================================

    else {

        const titleElement =
            document.createElement("div");

        titleElement.className =
            "title-side";

        titleElement.textContent =
            title;

        titleElement.style.fontFamily =
            `"${selectedFont}", sans-serif`;

        titleElement.style.fontSize =
            "36px";


        const artistElement =
            document.createElement("div");

        artistElement.className =
            "artist-side";

        artistElement.textContent =
            artist;

        artistElement.style.fontFamily =
            `"${selectedFont}", sans-serif`;

        artistElement.style.fontSize =
            "20px";


        layout.appendChild(
            titleElement
        );

        layout.appendChild(
            artistElement
        );

        layout.appendChild(
            artworkImage
        );


        document
            .getElementById("generated-layout")
            .appendChild(layout);


        autoSizeText(
            titleElement,
            36,
            22,
            300
        );

        autoSizeText(
            artistElement,
            20,
            15,
            180
        );
    }


    // ====================================
    // WORD BAR — BOTTOM
    // ====================================

    const wordBar =
        createWordBar();

    if (wordBar) {

        layout.appendChild(
            wordBar
        );
    }

    const chromeWordBar =
        createChromeWordBar(true);

    if (chromeWordBar) {

        layout.appendChild(
            chromeWordBar
        );
    }


    // ====================================
    // TAGLINE — BOTTOM
    // ====================================

    const tagline =
        createTagline(Boolean(wordBar));

    if (tagline) {
        layout.appendChild(
            tagline
        );
    }


    return layout;
}


// ========================================
// LAYOUT 2.5 — DIAMOND
// ========================================

function createDiamondLayout(
    image,
    title,
    artist
) {

    const layout =
        document.createElement("div");

    layout.className =
        "layout-diamond";


    // ====================================
    // RANDOM BORDER COLOUR
    // ====================================

    layout.style.backgroundColor =
        randomItem(borderColours);


    // ====================================
    // ARTWORK
    // ====================================

    const artworkImage =
        document.createElement("img");

    artworkImage.className =
        "artwork-image diamond-image";

    artworkImage.decoding =
        "async";

    artworkImage.src =
        `assets/artwork/${image}`;


    // ====================================
    // RANDOM FONT
    // ====================================

    const selectedFont =
        randomItem(randomFonts);


    // ====================================
    // ARTIST TOP
    // ====================================

    const artistElement =
        document.createElement("div");

    artistElement.className =
        "artist-top";

    artistElement.textContent =
        artist;

    artistElement.style.fontFamily =
        "times, serif";

    artistElement.style.fontSize =
        "24px";

    artistElement.style.letterSpacing =
        "0.1em";
    
    artistElement.style.textTransform =
        "italic";

    


    // ====================================
    // TITLE BOTTOM
    // ====================================

    const titleElement =
        document.createElement("div");

    titleElement.className =
        "title-bottom";

    titleElement.textContent =
        title;

    titleElement.style.fontFamily = `"${selectedFont}", sans-serif`;

    titleElement.style.fontSize =
        "48px";


    layout.appendChild(
        artistElement
    );

    layout.appendChild(
        artworkImage
    );

    layout.appendChild(
        titleElement
    );


    document
        .getElementById("generated-layout")
        .appendChild(layout);


    autoSizeText(
        artistElement,
        24,
        18,
        482
    );

    autoSizeText(
        titleElement,
        48,
        26,
        482
    );


    // ====================================
    // WORD BAR — BOTTOM
    // ====================================

    const wordBar =
        createWordBar();

    if (wordBar) {

        layout.appendChild(
            wordBar
        );
    }

    const chromeWordBar =
        createChromeWordBar(false);

    if (chromeWordBar) {

        layout.appendChild(
            chromeWordBar
        );
    }


    // ====================================
    // TAGLINE — BOTTOM
    // ====================================

    const tagline =
        createTagline(Boolean(wordBar));

    if (tagline) {
        layout.appendChild(
            tagline
        );
    }


    return layout;
}


// ========================================
// LAYOUT 3 — SQUARE + BOTTOM
// ========================================

function createSquareBottomLayout(
    image,
    title,
    artist
) {

    const layout =
        document.createElement("div");

    layout.className =
        "layout-square-bottom";


    // ====================================
    // ARTWORK
    // ====================================

    const artworkImage =
        document.createElement("img");

    artworkImage.className =
        "artwork-image";

    artworkImage.decoding =
        "async";

    artworkImage.src =
        `assets/artwork/${image}`;


    // ====================================
    // BOTTOM PANEL
    // ====================================

    const bottomPanel =
        document.createElement("div");

    bottomPanel.className =
        "bottom-panel";


    // ====================================
    // RANDOM BLACK / WHITE COLOUR SCHEME
    // ====================================

    const lightBottom =
        Math.random() < 0.5;


    if (lightBottom) {

        bottomPanel.style.backgroundColor =
            "#e9e9e6";

        layout.style.backgroundColor =
            "#e9e9e6";

    } else {

        bottomPanel.style.backgroundColor =
            "#000000";

        layout.style.backgroundColor =
            "#000000";
    }


    // ====================================
    // RANDOM TEXT ALIGNMENT
    // ====================================

    const centeredText =
        Math.random() < 0.5;

    if (centeredText) {

        layout.classList.add(
            "centered"
        );

    } else {

        layout.classList.add(
            "left-aligned"
        );
    }


    // ====================================
    // RANDOM FONT
    // ====================================

    const selectedFont =
        randomItem(bottomLayoutFonts);


    // ====================================
    // TEXT COLOUR
    // ====================================

    const textColour =
        lightBottom
            ? "#000000"
            : "#e9e9e6";


    // ====================================
    // TITLE
    // ====================================

    const titleElement =
        document.createElement("div");

    titleElement.className =
        "title";


    if (
        selectedFont === "Archivo Narrow"
    ) {

        titleElement.textContent =
            title.toUpperCase();

    } else {

        titleElement.textContent =
            title;
    }


    titleElement.style.fontFamily = `"${selectedFont}", sans-serif`;

    titleElement.style.fontSize =
        "48px";

    titleElement.style.color =
        textColour;


    // ====================================
    // ARTIST
    // ====================================

    const artistElement =
        document.createElement("div");

    artistElement.className =
        "artist";

    artistElement.textContent =
        artist;

    artistElement.style.fontFamily = `"${selectedFont}", sans-serif`;

    artistElement.style.fontSize =
        "20px";

    artistElement.style.color =
        textColour;


    // ====================================
    // TAGLINE
    // ====================================

    /*
        The word bar in this layout sits at the
        top (see .word-bar default CSS), so it
        never overlaps this bottom-panel tagline.
    */

    const tagline =
        createTagline();

    if (tagline) {

        tagline.style.color =
            textColour;
    }


    // ====================================
    // ASSEMBLE
    // ====================================

    bottomPanel.appendChild(
        titleElement
    );

    bottomPanel.appendChild(
        artistElement
    );

    if (tagline) {
        bottomPanel.appendChild(
            tagline
        );
    }

    layout.appendChild(
        artworkImage
    );

    layout.appendChild(
        bottomPanel
    );


    document
        .getElementById("generated-layout")
        .appendChild(layout);


    // ====================================
    // WORD BAR — TOP
    // ====================================

    const wordBar =
        createWordBar();

    if (wordBar) {

        layout.appendChild(
            wordBar
        );
    }

    const chromeWordBar =
        createChromeWordBar(false);

    if (chromeWordBar) {

        layout.appendChild(
            chromeWordBar
        );
    }


    // ====================================
    // AUTO-SIZE TITLE
    // ====================================

    autoSizeText(
        titleElement,
        48,
        24,
        462
    );


    // ====================================
    // AUTO-SIZE ARTIST
    // ====================================

    autoSizeText(
        artistElement,
        20,
        14,
        462
    );


    return layout;
}


// ========================================
// LAYOUT 4 — PORTRAIT + BORDER
// ========================================

function createPortraitBorderLayout(
    image,
    title,
    artist
) {

    const layout =
        document.createElement("div");

    layout.className =
        "layout-portrait-border";


    // ====================================
    // RANDOM BACKGROUND COLOUR
    // ====================================

    layout.style.backgroundColor =
        getPortraitBackgroundColour();


    // ====================================
    // ARTWORK
    // ====================================

    const artworkImage =
        document.createElement("img");

    artworkImage.className =
        "artwork-image";

    artworkImage.decoding =
        "async";

    artworkImage.src =
        `assets/artwork/${image}`;


    // ====================================
    // RANDOM FONT
    // ====================================

    const selectedFont =
        randomItem(randomFonts);


    // ====================================
    // RANDOM TYPOGRAPHY ARRANGEMENT
    // ====================================

    const stackedBelow =
        Math.random() < 0.5;

    if (stackedBelow) {

        layout.classList.add(
            "stacked-below"
        );
    }


    // ====================================
    // ARTIST ABOVE / TITLE BELOW
    // ====================================

    if (!stackedBelow) {

        const artistElement =
            document.createElement("div");

        artistElement.className =
            "artist-top";

        artistElement.textContent =
            artist;

        artistElement.style.fontFamily =
            `"${selectedFont}", sans-serif`;

        artistElement.style.fontSize =
            "22px";


        const titleElement =
            document.createElement("div");

        titleElement.className =
            "title-bottom";

        titleElement.textContent =
            title;

        titleElement.style.fontFamily =
            `"${selectedFont}", sans-serif`;

        titleElement.style.fontSize =
            "34px";


        layout.appendChild(
            artistElement
        );

        layout.appendChild(
            titleElement
        );

        layout.appendChild(
            artworkImage
        );


        document
            .getElementById("generated-layout")
            .appendChild(layout);


        autoSizeText(
            artistElement,
            22,
            16,
            482
        );

        autoSizeText(
            titleElement,
            34,
            24,
            482
        );
    }


    // ====================================
    // TITLE + ARTIST STACKED BELOW
    // ====================================

    else {

        const titleElement =
            document.createElement("div");

        titleElement.className =
            "title";

        titleElement.textContent =
            title;

        titleElement.style.fontFamily =
            `"${selectedFont}", sans-serif`;

        titleElement.style.fontSize =
            "34px";


        const artistElement =
            document.createElement("div");

        artistElement.className =
            "artist";

        artistElement.textContent =
            artist;

        artistElement.style.fontFamily =
            `"${selectedFont}", sans-serif`;

        artistElement.style.fontSize =
            "18px";


        layout.appendChild(
            artworkImage
        );

        layout.appendChild(
            titleElement
        );

        layout.appendChild(
            artistElement
        );


        document
            .getElementById("generated-layout")
            .appendChild(layout);


        autoSizeText(
            titleElement,
            34,
            24,
            482
        );

        autoSizeText(
            artistElement,
            18,
            13,
            482
        );


        // ====================================
        // DYNAMIC STACKING
        // ====================================

        const gap = 10;

        const imageBottom =
            artworkImage.offsetTop +
            artworkImage.offsetHeight;

        const titleTop =
            imageBottom + 24;

        titleElement.style.top =
            `${titleTop}px`;

        artistElement.style.top =
            `${titleTop +
            titleElement.offsetHeight +
            gap}px`;
    }


    // ====================================
    // WORD BAR — BOTTOM
    // ====================================

    const wordBar =
        createWordBar();

    if (wordBar) {

        layout.appendChild(
            wordBar
        );
    }

    const chromeWordBar =
        createChromeWordBar(true);

    if (chromeWordBar) {

        layout.appendChild(
            chromeWordBar
        );
    }


    // ====================================
    // TAGLINE — BOTTOM
    // ====================================

    const tagline =
        createTagline(Boolean(wordBar));

    if (tagline) {
        layout.appendChild(
            tagline
        );
    }


    return layout;
}


// ========================================
// GENERATE RANDOM STICKER
// ========================================

function createRandomSticker() {

    const artworkArea = document.querySelector(".artwork-area");

    if (!artworkArea) {
        return;
    }

    const existingSticker = artworkArea.querySelector(".random-sticker");

    if (existingSticker) {
        existingSticker.remove();
    }

    // 50% chance of appearing
    if (Math.random() >= 0.3) {
        return;
    }


    // ====================================
    // CREATE STICKER
    // ====================================

    const sticker =
        document.createElement("img");

    sticker.className =
        "random-sticker";


    // ====================================
    // RANDOM STICKER IMAGE
    // ====================================

    sticker.src =
        `assets/stickers/${randomItem(stickers)}`;


    // ====================================
    // POSITION AFTER IMAGE LOADS
    // ====================================

    sticker.onload = function () {

        const stickerWidth =
            sticker.naturalWidth;

        const stickerHeight =
            sticker.naturalHeight;


        // =================================
        // CORNER ZONES
        // =================================

        const corner =
            randomItem([
                "top-left",
                "top-right",
                "bottom-left",
                "bottom-right"
            ]);


        // =================================
        // RANDOM OFFSET FROM CORNER
        // =================================

        const horizontalOffset =
            15 + Math.random() * 70;

        const verticalOffset =
            15 + Math.random() * 70;


        // =================================
        // POSITION
        // =================================

        if (corner === "top-left") {

            sticker.style.left =
                `${horizontalOffset}px`;

            sticker.style.top =
                `${verticalOffset}px`;
        }


        if (corner === "top-right") {

            sticker.style.right =
                `${horizontalOffset}px`;

            sticker.style.top =
                `${verticalOffset}px`;
        }


        if (corner === "bottom-left") {

            sticker.style.left =
                `${horizontalOffset}px`;

            sticker.style.bottom =
                `${verticalOffset}px`;
        }


        if (corner === "bottom-right") {

            sticker.style.right =
                `${horizontalOffset}px`;

            sticker.style.bottom =
                `${verticalOffset}px`;
        }


        // =================================
        // RANDOM ROTATION
        // =================================

        const rotation =
            -15 +
            Math.random() * 30;

        sticker.style.transform =
            `rotate(${rotation}deg)`;
    };


    // ====================================
    // ADD TO ARTWORK OVERLAY
    // ====================================

    artworkArea.appendChild(sticker);
}

// ========================================
// GENERATE COVER
// ========================================

function showInitialWelcome() {
    const container = document.getElementById("generated-layout");
    if (container) {
        container.innerHTML = "";
    }

    const artworkArea = document.querySelector(".artwork-area");
    if (artworkArea) {
        artworkArea.querySelectorAll(".random-sticker").forEach((node) => node.remove());
    }

    const layout = document.createElement("div");
    layout.className = "layout-full";

    const artworkImage = document.createElement("img");
    artworkImage.className = "artwork-image";
    artworkImage.src = "assets/CassetteTapeInitialArtwork.png";

    const logoImage = document.createElement("img");
    logoImage.className = "logo-image";
    logoImage.src = "assets/logo.png";
    logoImage.style.position = "absolute";
    logoImage.style.width = "300px";
    logoImage.style.height = "auto";
    logoImage.style.left = "50%";
    logoImage.style.top = "50%";
    logoImage.style.transform = "translate(-50%, -50%)";

    const titleElement = document.createElement("div");
    titleElement.className = "title";
    titleElement.innerHTML = "1.0.0-beta.1";
    titleElement.style.fontFamily = '"Chicago_12", sans-serif';
    titleElement.style.fontSize = "24px";
    titleElement.style.whiteSpace = "pre-line";
    titleElement.style.color = "#000000";
    titleElement.style.textShadow = "none";

    const artistElement = document.createElement("div");
    artistElement.className = "artist";
    artistElement.textContent = "";

    layout.appendChild(artworkImage);
    layout.appendChild(logoImage);
    layout.appendChild(titleElement);
    layout.appendChild(artistElement);

    layout.classList.add("bottom-center");

    if (container) {
        container.appendChild(layout);
    }

    const generatedName = document.getElementById("generated-name");
    const generatedArtist = document.getElementById("generated-artist");
    if (generatedName) generatedName.textContent = "";
    if (generatedArtist) generatedArtist.textContent = "";

    const screenTexture = screenTextures[0];
    const multiplyTexture = multiplyTextures[0];

    const textureScreen = document.getElementById("texture-screen");
    const textureMultiply = document.getElementById("texture-multiply");

    if (textureScreen) textureScreen.src = `assets/textures/${screenTexture}`;
    if (textureMultiply) textureMultiply.src = `assets/textures/${multiplyTexture}`;

    const paperOverlay = document.getElementById("xerox-paper-overlay");
    const xeroxTexture = document.getElementById("texture-xerox-screen");

    if (paperOverlay) {
        paperOverlay.style.background = "transparent";
        paperOverlay.style.opacity = "0";
    }

    if (xeroxTexture) {
        xeroxTexture.src = "";
        xeroxTexture.style.opacity = "0";
    }

    if (vintageGifEffect) {
        document.querySelector(".cassette")?.classList.add("vintage-gif-active");
    } else {
        document.querySelector(".cassette")?.classList.remove("vintage-gif-active");
    }

    const artistHeight = artistElement.offsetHeight || 0;
    const titleHeight = titleElement.offsetHeight || 0;
    const gap = 12;
    const artistBottom = 32;
    const titleBottom = artistBottom + artistHeight + gap;
    const logoBottom = titleBottom + titleHeight + gap;

    logoImage.style.bottom = `${logoBottom}px`;
    titleElement.style.bottom = `${titleBottom}px`;
    artistElement.style.bottom = `${artistBottom}px`;
}

function generateCover() {

    saveState();

    const generationToken = ++artworkGenerationToken;

    if (typeof generateAudioSelection === "function") {
        generateAudioSelection();
    }

    const title =
        generateName();

    const artist =
        generateArtistName();

    const selectedArtwork =
        randomItemNoRepeat(
            artwork,
            recentArtwork,
            20
        );

    const selectedLayout =
        randomWeightedItemNoRepeat(layoutWeights, recentLayouts);


    const container =
        document.getElementById(
            "generated-layout"
        );


    // ====================================
    // CLEAR PREVIOUS LAYOUT
    // ====================================

    container.innerHTML = "";

    const artworkArea = document.querySelector(".artwork-area");

    artworkArea?.classList.add("is-conjuring");

    if (artworkArea) {
        artworkArea.querySelectorAll(".random-sticker").forEach((node) => node.remove());
    }


    // ====================================
    // CREATE SELECTED LAYOUT
    // ====================================

    if (
        selectedLayout === "full"
    ) {

        createFullLayout(
            selectedArtwork,
            title,
            artist
        );
    }


    if (
        selectedLayout === "square-border"
    ) {

        createSquareBorderLayout(
            selectedArtwork,
            title,
            artist
        );
    }


    if (
        selectedLayout === "square-bottom"
    ) {

        createSquareBottomLayout(
            selectedArtwork,
            title,
            artist
        );
    }


    if (
        selectedLayout === "portrait-border"
    ) {

        createPortraitBorderLayout(
            selectedArtwork,
            title,
            artist
        );
    }


    if (
        selectedLayout === "diamond"
    ) {

        createDiamondLayout(
            selectedArtwork,
            title,
            artist
        );
    }

// ====================================
// RANDOM STICKER
// ====================================

createRandomSticker();

// ========================================
// VINTAGE GIF EFFECT
// ========================================

if (vintageGifEffect) {

    document
        .querySelector(".cassette")
        .classList.add(
            "vintage-gif-active"
        );

} else {

    document
        .querySelector(".cassette")
        .classList.remove(
            "vintage-gif-active"
        );
}

// ========================================
// PHOTOCOPY EFFECT
// ========================================

const cassette = document.querySelector(".cassette");
const generatedLayout = document.getElementById("generated-layout");
const activeLayoutNode = generatedLayout?.querySelector(
    ".layout-full, .layout-square-border, .layout-diamond"
);
const xeroxEligibleLayouts = [
    "layout-full",
    "layout-square-border",
    "layout-diamond"
];
const shouldApplyXerox =
    photocopyEffect &&
    activeLayoutNode &&
    xeroxEligibleLayouts.some((className) => activeLayoutNode.classList.contains(className)) &&
    Math.random() < 1 / 5;

if (shouldApplyXerox) {

    cassette.classList.add("photocopy-active");
    container.classList.add("photocopy-processed");

    const paperOverlay = document.getElementById("xerox-paper-overlay");
    const xeroxTexture = document.getElementById("texture-xerox-screen");
    const tint = randomItemNoRepeat(xeroxPaperTones, recentXeroxTones, 3);
    const selectedXeroxTexture = randomItem([
        "texture_xerox_screen1.png",
        "texture_xerox_screen2.png"
    ]);

    document.documentElement.style.setProperty(
        "--xerox-paper-tint",
        tint
    );

    paperOverlay.style.background = tint;
    paperOverlay.style.opacity = "0.85";

    xeroxTexture.src = `assets/textures/${selectedXeroxTexture}`;
    xeroxTexture.style.opacity = "0.8";

} else {

    cassette.classList.remove("photocopy-active");
    container.classList.remove("photocopy-processed");
    document.documentElement.style.setProperty("--xerox-paper-tint", "transparent");

    const paperOverlay = document.getElementById("xerox-paper-overlay");
    const xeroxTexture = document.getElementById("texture-xerox-screen");

    if (paperOverlay) {
        paperOverlay.style.background = "transparent";
        paperOverlay.style.opacity = "0";
    }

    if (xeroxTexture) {
        xeroxTexture.src = "";
        xeroxTexture.style.opacity = "0";
    }
}

    // ====================================
    // TEXTURES
    // ====================================

    const screenTexture =
        randomItem(screenTextures);

    const multiplyTexture =
        randomItem(multiplyTextures);


    document.getElementById(
        "texture-screen"
    ).src =
        `assets/textures/${screenTexture}`;


    document.getElementById(
        "texture-multiply"
    ).src =
        `assets/textures/${multiplyTexture}`;


    // ====================================
    // PAGE INFORMATION
    // ====================================

    document.getElementById(
        "generated-name"
    ).textContent =
        title;


    document.getElementById(
        "generated-artist"
    ).textContent =
        artist;


    // layout-name element removed from the side text area for now
    const layoutNameElement =
        document.getElementById("layout-name");

    if (layoutNameElement) {

        layoutNameElement.textContent =
            selectedLayout
                .replace("-", " ")
                .toUpperCase();
    }

    finishArtworkConjuring(generationToken);
}


// ========================================
// DOWNLOAD COVER
// ========================================

function loadImage(src) {

    return new Promise((resolve) => {

        const img = new Image();

        img.crossOrigin = "anonymous";
        img.onload = () => resolve(img);
        img.onerror = () => resolve(null);
        img.src = src;
    });
}


// ========================================
// BLEND MODE MAP
// ========================================

/*
    Maps the CSS mix-blend-mode used by each
    texture layer to the matching canvas
    globalCompositeOperation, so the exported
    PNG blends the textures the same way the
    live page does instead of just stamping
    them on top as opaque images.
*/

function getCompositeOperation(element) {

    const style = getComputedStyle(element);
    const mixBlend = style.mixBlendMode;

    if (mixBlend && mixBlend !== "normal" && mixBlend !== "unset") {
        return mixBlend;
    }

    return "source-over";
}


// ========================================
// ROTATION HELPER
// ========================================

/*
    Random stickers are rotated with a CSS
    transform. getBoundingClientRect() returns
    the axis-aligned bounding box of the
    ROTATED element, which is larger than the
    element itself — drawing the image into
    that box would stretch/distort it. Instead
    we pull the rotation angle out of the
    computed transform matrix and rotate the
    canvas context around the element's true
    (unrotated) center.
*/

// ========================================
// ROUNDED RECT HELPER
// ========================================

/*
    Used for images with CSS border-radius (e.g. the
    portrait-border layout artwork), since drawImage()
    otherwise always draws a plain rectangle.
*/

function traceRoundedRect(ctx, x, y, width, height, radius) {

    const r = Math.max(0, Math.min(radius, width / 2, height / 2));

    ctx.beginPath();

    if (ctx.roundRect) {
        ctx.roundRect(x, y, width, height, r);
        return;
    }

    ctx.moveTo(x + r, y);
    ctx.arcTo(x + width, y, x + width, y + height, r);
    ctx.arcTo(x + width, y + height, x, y + height, r);
    ctx.arcTo(x, y + height, x, y, r);
    ctx.arcTo(x, y, x + width, y, r);
    ctx.closePath();
}


// ========================================
// OBJECT-FIT: COVER HELPER
// ========================================

/*
    drawImage() always stretches the source into the
    destination box, unlike CSS object-fit: cover which
    crops the source to match the box's aspect ratio.
    Returns the source rect to sample so the image fills
    drawWidth x drawHeight without distortion.
*/

function getCoverSourceRect(image, drawWidth, drawHeight) {

    const imageRatio = image.naturalWidth / image.naturalHeight;
    const boxRatio = drawWidth / drawHeight;

    let sWidth = image.naturalWidth;
    let sHeight = image.naturalHeight;

    if (imageRatio > boxRatio) {
        sWidth = image.naturalHeight * boxRatio;
    } else {
        sHeight = image.naturalWidth / boxRatio;
    }

    return {
        sx: (image.naturalWidth - sWidth) / 2,
        sy: (image.naturalHeight - sHeight) / 2,
        sWidth,
        sHeight
    };
}


function getRotationDegrees(style) {

    const transform = style.transform;

    if (!transform || transform === "none") {
        return 0;
    }

    const match = transform.match(/^matrix\(([^)]+)\)$/);

    if (!match) {
        return 0;
    }

    const [a, b] = match[1]
        .split(",")
        .map(parseFloat);

    return Math.atan2(b, a) * (180 / Math.PI);
}


// ========================================
// TEXT WRAPPING HELPER
// ========================================

/*
    fillText() never wraps on its own, unlike the DOM
    text these elements mirror (title/artist boxes wrap
    onto multiple lines once they hit their CSS width).
    Greedily breaks `text` into lines that each fit within
    maxWidth, using the context's currently active font/
    letter-spacing for measurement.
*/

function wrapCanvasText(ctx, text, maxWidth) {

    const words = text.split(/\s+/).filter(Boolean);
    const lines = [];
    let currentLine = "";

    for (const word of words) {

        const candidate = currentLine ? `${currentLine} ${word}` : word;

        if (currentLine && ctx.measureText(candidate).width > maxWidth) {
            lines.push(currentLine);
            currentLine = word;
        } else {
            currentLine = candidate;
        }
    }

    if (currentLine) {
        lines.push(currentLine);
    }

    return lines.length ? lines : [text];
}


async function drawElementToCanvas(ctx, element, cassetteRect, scale = 1) {

    if (!element || !element.isConnected) {
        return;
    }

    const style = getComputedStyle(element);

    if (
        style.display === "none" ||
        style.visibility === "hidden" ||
        parseFloat(style.opacity) === 0
    ) {
        return;
    }

    const rect = element.getBoundingClientRect();

    // Bounding-box position/size (used for non-rotated
    // elements, backgrounds, and text placement).
    const x = (rect.left - cassetteRect.left) * scale;
    const y = (rect.top - cassetteRect.top) * scale;
    const width = rect.width * scale;
    const height = rect.height * scale;

    if (width <= 0 || height <= 0) {
        return;
    }

    // Container with CSS filter (e.g. .generated-layout in Xerox mode).
    // Draw its contents to a sub-canvas first, then apply its CSS filter
    // once when blitting the sub-canvas onto parent ctx.
    if (
        element !== document.querySelector(".cassette") &&
        style.filter &&
        style.filter !== "none" &&
        element.children.length > 0
    ) {
        const subW = Math.round(width);
        const subH = Math.round(height);
        const subCanvas = document.createElement("canvas");
        subCanvas.width = subW;
        subCanvas.height = subH;
        const subCtx = subCanvas.getContext("2d");

        if (
            style.backgroundColor &&
            style.backgroundColor !== "rgba(0, 0, 0, 0)" &&
            style.backgroundColor !== "transparent"
        ) {
            subCtx.fillStyle = style.backgroundColor;
            subCtx.fillRect(0, 0, subW, subH);
        }

        const children = Array.from(element.children).sort((a, b) => {
            const zA = parseInt(getComputedStyle(a).zIndex, 10) || 0;
            const zB = parseInt(getComputedStyle(b).zIndex, 10) || 0;
            return zA - zB;
        });

        for (const child of children) {
            await drawElementToCanvas(subCtx, child, rect, scale);
        }

        ctx.save();

        const opacity = parseFloat(style.opacity);
        if (!isNaN(opacity) && opacity < 1) {
            ctx.globalAlpha *= opacity;
        }

        const mixBlendMode = style.mixBlendMode;
        if (mixBlendMode && mixBlendMode !== "normal" && mixBlendMode !== "unset") {
            ctx.globalCompositeOperation = mixBlendMode;
        }

        ctx.filter = style.filter;
        ctx.drawImage(subCanvas, x, y, width, height);
        ctx.restore();
        return;
    }

    const clips = style.overflow === "hidden";

    ctx.save();

    const opacity = parseFloat(style.opacity);
    if (!isNaN(opacity) && opacity < 1) {
        ctx.globalAlpha *= opacity;
    }

    const mixBlendMode = style.mixBlendMode;
    if (mixBlendMode && mixBlendMode !== "normal" && mixBlendMode !== "unset") {
        ctx.globalCompositeOperation = mixBlendMode;
    }

    if (clips) {
        ctx.beginPath();
        ctx.rect(x, y, width, height);
        ctx.clip();
    }

    if (
        element !== document.querySelector(".cassette") &&
        style.backgroundColor &&
        style.backgroundColor !== "rgba(0, 0, 0, 0)" &&
        style.backgroundColor !== "transparent"
    ) {
        ctx.fillStyle = style.backgroundColor;
        ctx.fillRect(x, y, width, height);
    }

    if (element.tagName === "IMG") {

        const src = element.currentSrc || element.src;
        if (!src) {
            ctx.restore();
            return;
        }

        const image = await loadImage(src);
        if (!image) {
            ctx.restore();
            return;
        }

        const rotation = getRotationDegrees(style);

        // True (unrotated) box size, taken from layout
        // rather than the rotated bounding rect. offsetWidth/
        // offsetHeight are already in raw template units (they
        // ignore both the element's own rotation and the
        // ancestor .cassette scale transform), so — unlike
        // rect-derived sizes above — they must NOT be multiplied
        // by `scale` again, or the image is drawn at double size
        // whenever the cassette is shrunk to fit the window.
        const drawWidth = element.offsetWidth;
        const drawHeight = element.offsetHeight;

        // Center of the AABB == center of the unrotated
        // box, since rotation happens around the center.
        const centerX = x + width / 2;
        const centerY = y + height / 2;

        ctx.save();

        ctx.translate(centerX, centerY);

        if (rotation) {
            ctx.rotate(rotation * (Math.PI / 180));
        }

        // border-radius (e.g. portrait-border artwork) clips the
        // image's rendered corners on the live page — drawImage()
        // has no concept of that, so clip to the same rounded
        // rect here before drawing.
        const borderRadius = parseFloat(style.borderRadius) || 0;

        if (borderRadius > 0) {
            traceRoundedRect(ctx, -drawWidth / 2, -drawHeight / 2, drawWidth, drawHeight, borderRadius);
            ctx.clip();
        }

        if (style.clipPath && style.clipPath.includes("polygon")) {

            ctx.beginPath();
            const match = style.clipPath.match(/polygon\(([^)]+)\)/);
            if (match) {
                const points = match[1].split(",").map(p => {
                    const [px, py] = p.trim().split(/\s+/).map(v => parseFloat(v) / 100);
                    return [px * drawWidth - drawWidth / 2, py * drawHeight - drawHeight / 2];
                });
                ctx.moveTo(points[0][0], points[0][1]);
                for (let i = 1; i < points.length; i++) {
                    ctx.lineTo(points[i][0], points[i][1]);
                }
                ctx.closePath();
                ctx.clip();
            }
        }

        if (style.objectFit === "cover" && image.naturalWidth && image.naturalHeight) {

            const { sx, sy, sWidth, sHeight } = getCoverSourceRect(image, drawWidth, drawHeight);

            ctx.drawImage(
                image,
                sx,
                sy,
                sWidth,
                sHeight,
                -drawWidth / 2,
                -drawHeight / 2,
                drawWidth,
                drawHeight
            );
        } else {

            ctx.drawImage(
                image,
                -drawWidth / 2,
                -drawHeight / 2,
                drawWidth,
                drawHeight
            );
        }

        // CSS borders on <img> elements are drawn separately from
        // the image content and drawImage() never reproduces them,
        // so stroke the same rounded rect the border used.
        const borderWidth = parseFloat(style.borderTopWidth) || 0;

        if (borderWidth > 0 && style.borderTopStyle !== "none") {

            ctx.lineWidth = borderWidth;
            ctx.strokeStyle = style.borderTopColor;

            traceRoundedRect(
                ctx,
                -drawWidth / 2 + borderWidth / 2,
                -drawHeight / 2 + borderWidth / 2,
                drawWidth - borderWidth,
                drawHeight - borderWidth,
                Math.max(0, borderRadius - borderWidth / 2)
            );

            ctx.stroke();
        }

        ctx.restore();
        ctx.restore();

        return;
    }

        let text = element.innerHTML || "";

        text = text.replace(/<br\s*\/?>/gi, "\n");
        text = text.replace(/<[^>]+>/g, "");
        text = text.trim();

        const whiteSpace = style.whiteSpace || "normal";
        const textTransform = style.textTransform || "none";

        if (textTransform === "uppercase") {
            text = text.toUpperCase();
        } else if (textTransform === "lowercase") {
            text = text.toLowerCase();
        } else if (textTransform === "capitalize") {
            text = text.replace(/\b\w/g, (c) => c.toUpperCase());
        }

        if (text && (
        element.classList.contains("title") ||
        element.classList.contains("artist") ||
        element.classList.contains("artist-top") ||
        element.classList.contains("title-bottom") ||
        element.classList.contains("title-side") ||
        element.classList.contains("artist-side") ||
        element.classList.contains("word-bar") ||
        element.classList.contains("tagline") ||
        element.classList.contains("generated-name") ||
        element.classList.contains("generated-artist") ||
        element.classList.contains("layout-name")
    )) {

        ctx.save();
        ctx.font = style.font;
        ctx.fillStyle = style.color || "#000";
        ctx.textAlign = style.textAlign || "left";
        ctx.textBaseline = "top";

        // Canvas fillText ignores CSS letter-spacing on its own.
        // word-bar in particular stretches its letter-spacing up
        // to 25px to fill its width, so without this the exported
        // text renders far narrower than the bar behind it.
        if (style.letterSpacing && style.letterSpacing !== "normal" && "letterSpacing" in ctx) {
            ctx.letterSpacing = style.letterSpacing;
        }

        if (style.textShadow && style.textShadow !== "none") {
            ctx.shadowColor = "rgba(0,0,0,0.4)";
            ctx.shadowBlur = 2;
        }

        // textAlign "right"/"center" anchor fillText relative to
        // x itself, so the box's left edge must not be used as-is
        // for anything but left alignment.
        const textX =
            ctx.textAlign === "center" ? x + width / 2 :
            ctx.textAlign === "right" ? x + width :
            x;

        const lineHeight =
            style.lineHeight === "normal" || !parseFloat(style.lineHeight)
                ? parseFloat(style.fontSize) * 1.2
                : parseFloat(style.lineHeight);

        // Flex children (e.g. title/artist in the square-bottom
        // layout) shrink-to-fit to the width of their widest
        // wrapped line, so by the time we read rect.width the box
        // is already narrower than the width the browser actually
        // wrapped against. Re-wrapping with that shrunk width
        // causes extra line breaks the browser never made, making
        // the title taller than its real box and overlapping the
        // artist line below it. CSS max-width (if set) reflects
        // the true wrap width, so it takes priority over rect.width.
        const maxWidthStyle = parseFloat(style.maxWidth);
        const wrapWidth =
            style.maxWidth !== "none" && !Number.isNaN(maxWidthStyle)
                ? maxWidthStyle
                : width;

        const rawLines = text.split('\n');
        const lines = rawLines.flatMap((line) => {
            if (whiteSpace === "nowrap") {
                return [line];
            }
            return wrapCanvasText(ctx, line, wrapWidth);
        });
        const textBlockHeight = lines.length * lineHeight;
        const isWordBar = element.classList.contains("word-bar");
        const startY = isWordBar
            ? y + Math.max(0, (height - textBlockHeight) / 2)
            : y;

        lines.forEach((line, index) => {
            ctx.fillText(line, textX, startY + index * lineHeight);
        });

        ctx.restore();
        ctx.restore();

        return;
    }

    // Children are walked in DOM order, but stacking on the live
    // page follows z-index (e.g. word-bar has z-index:3 and sits
    // above the artwork image even though it's authored earlier
    // in the DOM) — sort so the canvas paints in the same order,
    // otherwise a later, opaque sibling can paint over it.
    const children = Array.from(element.children).sort((a, b) => {
        const zA = parseInt(getComputedStyle(a).zIndex, 10) || 0;
        const zB = parseInt(getComputedStyle(b).zIndex, 10) || 0;
        return zA - zB;
    });

    for (const child of children) {
        await drawElementToCanvas(
            ctx,
            child,
            cassetteRect,
            scale
        );
    }

    ctx.restore();
}


// ========================================
// VINTAGE FILTER STRING
// ========================================

/*
    Reads the same CSS custom properties the
    live .vintage-gif-active class uses and
    builds an equivalent canvas filter string
    (canvas ctx.filter supports url(#svgFilter)
    plus the standard CSS filter functions),
    so the exported PNG gets the same posterize
    + contrast/saturation/hue treatment visible
    on screen.
*/

function getVintageFilterString() {

    const root = getComputedStyle(document.documentElement);

    const contrast = root.getPropertyValue("--vintage-contrast").trim() || "1";
    const saturation = root.getPropertyValue("--vintage-saturation").trim() || "1";
    const brightness = root.getPropertyValue("--vintage-brightness").trim() || "1";
    const sepiaAmount = root.getPropertyValue("--vintage-sepia").trim() || "0";
    const hue = root.getPropertyValue("--vintage-hue").trim() || "0deg";

    return (
        `url(#vintage-gif-filter) ` +
        `contrast(${contrast}) ` +
        `saturate(${saturation}) ` +
        `brightness(${brightness}) ` +
        `sepia(${sepiaAmount}) ` +
        `hue-rotate(${hue})`
    );
}


// ========================================
// GRAIN OVERLAY
// ========================================

/*
    Reproduces the ::after dither/grain layer
    (a tiled 4x4 SVG dot pattern, overlay blend,
    8% opacity) since pseudo-elements aren't
    part of the DOM tree drawElementToCanvas
    walks and would otherwise be dropped.
*/

function drawGrainOverlay(ctx, width, height) {

    const tile = document.createElement("canvas");
    tile.width = 4;
    tile.height = 4;

    const tileCtx = tile.getContext("2d");
    tileCtx.fillStyle = "#000";
    tileCtx.beginPath();
    tileCtx.arc(1, 1, 0.5, 0, Math.PI * 2);
    tileCtx.fill();

    tileCtx.fillStyle = "#fff";
    tileCtx.beginPath();
    tileCtx.arc(3, 3, 0.5, 0, Math.PI * 2);
    tileCtx.fill();

    const pattern = ctx.createPattern(tile, "repeat");

    ctx.save();
    ctx.globalCompositeOperation = "overlay";
    ctx.globalAlpha = 0.08;
    ctx.fillStyle = pattern;
    ctx.fillRect(0, 0, width, height);
    ctx.restore();
}


async function downloadCover() {

    const cassette = document.querySelector(".cassette");

    if (!cassette) {
        return;
    }

    const title = document.getElementById("generated-name").textContent.trim();
    const safeTitle = title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "") || "album-cover";

    const cassetteRect = cassette.getBoundingClientRect();
    const width = 1000;
    const height = 1217;

    const templateEl = document.querySelector(".cassette-template");
    const templateRect = templateEl ? templateEl.getBoundingClientRect() : cassetteRect;
    const renderScale = width / templateRect.width;

    const isVintage = cassette.classList.contains("vintage-gif-active");

    const buffer = document.createElement("canvas");
    buffer.width = width * 2;
    buffer.height = height * 2;

    const bufferCtx = buffer.getContext("2d");
    bufferCtx.scale(2, 2);

    const baseImage = await loadImage("assets/CassetteTapeBase.png");
    if (baseImage) {
        bufferCtx.drawImage(baseImage, 0, 0, width, height);
    }

    await drawElementToCanvas(
        bufferCtx,
        cassette,
        cassetteRect,
        renderScale
    );

    if (isVintage) {
        drawGrainOverlay(bufferCtx, width, height);
    }

    const canvas = document.createElement("canvas");
    canvas.width = width * 2;
    canvas.height = height * 2;

    const ctx = canvas.getContext("2d");

    if (isVintage) {
        ctx.filter = getVintageFilterString();
    }

    ctx.drawImage(buffer, 0, 0);
    ctx.filter = "none";

    const link = document.createElement("a");
    link.download = `${safeTitle}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
}


// ========================================
// GENERATE BUTTON
// ========================================

let isFirstGenerate = true;

let lastState = null;

function setMobilePlayToggleEnabled(isEnabled) {
    const playToggles = document.querySelectorAll("#mobile-play-toggle, #desktop-play-toggle");

    playToggles.forEach((playToggle) => {
        playToggle.disabled = !isEnabled;
    });

    document.querySelector(".tape-player-image")?.classList.toggle("is-disabled", !isEnabled);
}

function saveState() {
    const container = document.getElementById("generated-layout");
    const generatedName = document.getElementById("generated-name");
    const generatedArtist = document.getElementById("generated-artist");
    const textureScreen = document.getElementById("texture-screen");
    const textureMultiply = document.getElementById("texture-multiply");
    const xeroxPaperOverlay = document.getElementById("xerox-paper-overlay");
    const xeroxTexture = document.getElementById("texture-xerox-screen");
    const cassette = document.querySelector(".cassette");

    lastState = {
        layoutHTML: container ? container.innerHTML : "",
        titleText: generatedName ? generatedName.textContent : "",
        artistText: generatedArtist ? generatedArtist.textContent : "",
        textureScreenSrc: textureScreen ? textureScreen.src : "",
        textureMultiplySrc: textureMultiply ? textureMultiply.src : "",
        xeroxPaperOverlayBackground: xeroxPaperOverlay ? xeroxPaperOverlay.style.background : "",
        xeroxPaperOverlayOpacity: xeroxPaperOverlay ? xeroxPaperOverlay.style.opacity : "",
        xeroxTextureSrc: xeroxTexture ? xeroxTexture.src : "",
        xeroxTextureOpacity: xeroxTexture ? xeroxTexture.style.opacity : "",
        vintageActive: cassette ? cassette.classList.contains("vintage-gif-active") : false,
        photoCopyActive: cassette ? cassette.classList.contains("photocopy-active") : false,
        containerProcessed: container ? container.classList.contains("photocopy-processed") : false,
        audioTracks: typeof currentSelectedTracks !== "undefined" ? [...currentSelectedTracks] : [],
        audioPlaybackRate: typeof currentPlaybackRate !== "undefined" ? currentPlaybackRate : 1.0,
        audioIsWornTape: typeof isWornTape !== "undefined" ? isWornTape : false,
        audioIsWashyReverb: typeof isWashyReverb !== "undefined" ? isWashyReverb : false,
        audioIsPlaying: typeof isAudioPlaying !== "undefined" ? isAudioPlaying : false,
    };

    document.getElementById("back-button")?.removeAttribute("disabled");
    syncMenuButtonStates();
}

function restoreState() {
    if (!lastState) return;

    const container = document.getElementById("generated-layout");
    const generatedName = document.getElementById("generated-name");
    const generatedArtist = document.getElementById("generated-artist");
    const textureScreen = document.getElementById("texture-screen");
    const textureMultiply = document.getElementById("texture-multiply");
    const xeroxPaperOverlay = document.getElementById("xerox-paper-overlay");
    const xeroxTexture = document.getElementById("texture-xerox-screen");
    const cassette = document.querySelector(".cassette");

    if (container) container.innerHTML = lastState.layoutHTML;
    if (generatedName) generatedName.textContent = lastState.titleText;
    if (generatedArtist) generatedArtist.textContent = lastState.artistText;

    if (textureScreen) textureScreen.src = lastState.textureScreenSrc;
    if (textureMultiply) textureMultiply.src = lastState.textureMultiplySrc;

    if (xeroxPaperOverlay) {
        xeroxPaperOverlay.style.background = lastState.xeroxPaperOverlayBackground;
        xeroxPaperOverlay.style.opacity = lastState.xeroxPaperOverlayOpacity;
    }

    if (xeroxTexture) {
        xeroxTexture.src = lastState.xeroxTextureSrc;
        xeroxTexture.style.opacity = lastState.xeroxTextureOpacity;
    }

    if (cassette) {
        if (lastState.vintageActive) {
            cassette.classList.add("vintage-gif-active");
        } else {
            cassette.classList.remove("vintage-gif-active");
        }

        if (lastState.photoCopyActive) {
            cassette.classList.add("photocopy-active");
        } else {
            cassette.classList.remove("photocopy-active");
        }
    }

    if (container) {
        if (lastState.containerProcessed) {
            container.classList.add("photocopy-processed");
        } else {
            container.classList.remove("photocopy-processed");
        }
    }

    if (typeof currentSelectedTracks !== "undefined") {
        currentSelectedTracks = lastState.audioTracks;
    }
    if (typeof currentPlaybackRate !== "undefined") {
        currentPlaybackRate = lastState.audioPlaybackRate;
    }
    if (typeof isWornTape !== "undefined") {
        isWornTape = lastState.audioIsWornTape;
    }
    if (typeof isWashyReverb !== "undefined") {
        isWashyReverb = lastState.audioIsWashyReverb;
    }

    isFirstGenerate = false;
    document.getElementById("download-cover")?.removeAttribute("disabled");
    setMobilePlayToggleEnabled(true);
    syncMenuButtonStates();

    const wasPlaying = lastState.audioIsPlaying;
    if (typeof stopPlayback === "function") {
        stopPlayback();
    }
    if (wasPlaying && typeof startPlayback === "function") {
        startPlayback();
    }

    document.getElementById("back-button")?.setAttribute("disabled", "");
    syncMenuButtonStates();
}

document
    .getElementById("generate")
    .addEventListener(
        "click",
        () => {
            generateCover();
            isFirstGenerate = false;
            document.getElementById("download-cover")?.removeAttribute("disabled");
            setMobilePlayToggleEnabled(true);
            syncMenuButtonStates();
        }
    );


document
    .getElementById("back-button")
    .addEventListener(
        "click",
        () => {
            restoreState();
        }
    );


document
    .getElementById("download-cover")
    .addEventListener(
        "click",
        downloadCover
    );


const menuGenerate = document.getElementById("menu-generate");
const menuBackButton = document.getElementById("menu-back-button");
const menuDownloadCover = document.getElementById("menu-download-cover");
const menuTitles = document.querySelectorAll('[role="menu-bar"] > [role="menu-item"]');

function closeOpenMenus() {
    menuTitles.forEach((menuTitle) => {
        menuTitle.classList.remove("menu-open");
        menuTitle.blur();
    });
}

menuTitles.forEach((menuTitle) => {
    menuTitle.addEventListener("click", (event) => {
        if (event.target !== menuTitle) return;

        const isOpen = menuTitle.classList.contains("menu-open");
        closeOpenMenus();

        if (!isOpen) {
            menuTitle.classList.add("menu-open");
            menuTitle.focus();
        } else {
            menuTitle.blur();
        }
    });
});

document.addEventListener("click", (event) => {
    if (!event.target.closest('[role="menu-bar"]')) {
        closeOpenMenus();
    }
});

if (menuGenerate) {
    menuGenerate.addEventListener("click", () => {
        document.getElementById("generate")?.click();
    });
}

if (menuBackButton) {
    menuBackButton.addEventListener("click", () => {
        document.getElementById("back-button")?.click();
    });
}

if (menuDownloadCover) {
    menuDownloadCover.addEventListener("click", () => {
        document.getElementById("download-cover")?.click();
    });
}

const autoPlayOption = document.getElementById("auto-play-option");

if (autoPlayOption) {
    autoPlayOption.addEventListener("click", () => {
        const isEnabled = autoPlayOption.getAttribute("aria-pressed") === "true";
        autoPlayOption.setAttribute("aria-pressed", String(!isEnabled));
        autoPlayOption.textContent = `Auto play next: ${isEnabled ? "Off" : "On"}`;
    });
}

const visualizerOption = document.getElementById("visualizer-option");
const visualizerStyleOption = document.getElementById("visualizer-style-option");

function setVisualizerStyle(isWater) {
    const videoSources = isWater
        ? ["assets/visualizer_water_lo.mp4", "assets/visualizer_water_lo.mp4"]
        : ["assets/visualizer_morph_lo.mp4", "assets/visualizer_morph_lo.mp4"];

    document.querySelectorAll(".visualizer-video, .cassette-visualizer-video").forEach((video, index) => {
        video.querySelector("source").src = videoSources[index];
        video.load();
    });

    updateVisualizerVideos();
}

if (visualizerOption) {
    visualizerOption.addEventListener("click", () => {
        const isEnabled = visualizerOption.getAttribute("aria-pressed") === "true";
        visualizerOption.setAttribute("aria-pressed", String(!isEnabled));
        visualizerOption.textContent = `Visualizer: ${isEnabled ? "Off" : "On"}`;
        document.body.classList.toggle("visualizer-disabled", isEnabled);
        updateVisualizerVideos();
    });
}

if (visualizerStyleOption) {
    visualizerStyleOption.addEventListener("click", () => {
        const isWater = visualizerStyleOption.getAttribute("aria-pressed") === "true";
        const shouldUseWater = !isWater;
        visualizerStyleOption.setAttribute("aria-pressed", String(shouldUseWater));
        visualizerStyleOption.textContent = `Visualizer: ${shouldUseWater ? "Water" : "Rainbow"}`;
        setVisualizerStyle(shouldUseWater);
    });
}

const mobileFullscreenOption = document.getElementById("mobile-fullscreen-option");
const mobileFullscreenExit = document.getElementById("mobile-fullscreen-exit");

function setMobileFullscreen(enabled) {
    document.body.classList.toggle("mobile-fullscreen", enabled);
    mobileFullscreenOption?.setAttribute("aria-pressed", String(enabled));
    if (mobileFullscreenOption) {
        mobileFullscreenOption.textContent = `Full screen: ${enabled ? "On" : "Off"}`;
    }
}

if (mobileFullscreenOption) {
    mobileFullscreenOption.addEventListener("click", () => {
        const isEnabled = mobileFullscreenOption.getAttribute("aria-pressed") === "true";
        const shouldEnable = !isEnabled;
        setMobileFullscreen(shouldEnable);

        if (shouldEnable && document.documentElement.requestFullscreen) {
            document.documentElement.requestFullscreen().catch(() => undefined);
        } else if (!shouldEnable && document.fullscreenElement && document.exitFullscreen) {
            document.exitFullscreen().catch(() => undefined);
        }
    });
}

mobileFullscreenExit?.addEventListener("click", () => {
    setMobileFullscreen(false);
    if (document.fullscreenElement && document.exitFullscreen) {
        document.exitFullscreen().catch(() => undefined);
    }
});

function syncMenuButtonStates() {
    const generateBtn = document.getElementById("generate");
    const backBtn = document.getElementById("back-button");
    const downloadBtn = document.getElementById("download-cover");

    if (menuBackButton && backBtn) {
        menuBackButton.disabled = backBtn.disabled;
    }
    if (menuDownloadCover && downloadBtn) {
        menuDownloadCover.disabled = downloadBtn.disabled;
    }
}

syncMenuButtonStates();


const logoLink = document.querySelector(".logo-link");
if (logoLink) {
    logoLink.addEventListener("click", () => {
        window.location.reload();
    });
}


// ========================================
// INITIAL GENERATION
// ========================================

showInitialWelcome();


// Cassette auto-scaling is handled by the inline script in
// index.html <head> (sets --cassette-scale / --cassette-wrapper-width
// before first paint to avoid a flash of unscaled content).


// ========================================
// TAPE PLAYER ANIMATION & AUDIO TOGGLE
// ========================================

const tapePlayer = document.querySelector(".tape-player-image");
const mobilePlayToggle = document.querySelector("#mobile-play-toggle");
const desktopPlayToggle = document.querySelector("#desktop-play-toggle");

if (tapePlayer) {
    tapePlayer.addEventListener("click", () => {
        if (isFirstGenerate) return;
        if (typeof toggleAudioPlay === "function") {
            toggleAudioPlay();
        } else {
            if (tapePlayer.src.includes("tape-player-animated.gif")) {
                tapePlayer.src = "assets/tape-player-still.gif";
            } else {
                tapePlayer.src = "assets/tape-player-animated.gif";
            }
        }
    });
}

if (mobilePlayToggle) {
    mobilePlayToggle.addEventListener("click", () => {
        if (typeof toggleAudioPlay === "function") {
            toggleAudioPlay();
        }
    });
}

if (desktopPlayToggle) {
    desktopPlayToggle.addEventListener("click", () => {
        if (typeof toggleAudioPlay === "function") {
            toggleAudioPlay();
        }
    });
}

// ========================================
// QUICK GUIDE MODAL
// ========================================

const quickGuideOverlay = document.getElementById("quick-guide-overlay");
const quickGuideWindow = document.querySelector(".quick-guide-window");
const quickGuideOkBtn = document.getElementById("quick-guide-ok-btn");
const quickGuideCloseBtn = document.getElementById("quick-guide-close-btn");
const quickGuideLink = document.getElementById("quick-guide-link");
const iosAudioNoticeOverlay = document.getElementById("ios-audio-notice-overlay");
const iosAudioNoticeOkBtn = document.getElementById("ios-audio-notice-ok-btn");
const iosAudioNoticeCloseBtn = document.getElementById("ios-audio-notice-close-btn");

let isDragging = false;
let startX = 0;
let startY = 0;
let initialTranslateX = 0;
let initialTranslateY = 0;

if (quickGuideLink && quickGuideOverlay) {
    quickGuideLink.addEventListener("click", (e) => {
        e.preventDefault();
        quickGuideOverlay.classList.add("active");
        if (quickGuideWindow) {
            quickGuideWindow.style.transform = "translate(0px, 0px)";
        }
    });
}

if (quickGuideOkBtn && quickGuideOverlay) {
    quickGuideOkBtn.addEventListener("click", () => {
        quickGuideOverlay.classList.remove("active");
    });
}

if (quickGuideCloseBtn && quickGuideOverlay) {
    quickGuideCloseBtn.addEventListener("click", () => {
        quickGuideOverlay.classList.remove("active");
    });
}

function closeIosAudioNotice() {
    iosAudioNoticeOverlay?.classList.remove("active");
}

iosAudioNoticeOkBtn?.addEventListener("click", closeIosAudioNotice);
iosAudioNoticeCloseBtn?.addEventListener("click", closeIosAudioNotice);

if (quickGuideWindow) {
    const titleBar = quickGuideWindow.querySelector(".title-bar");

    titleBar.addEventListener("mousedown", (e) => {
        isDragging = true;
        startX = e.clientX;
        startY = e.clientY;
        const transform = quickGuideWindow.style.transform;
        const match = transform.match(/translate\(([^p]+)px,\s*([^p]+)px\)/);
        initialTranslateX = match ? parseFloat(match[1]) : 0;
        initialTranslateY = match ? parseFloat(match[2]) : 0;
        e.preventDefault();
    });

    document.addEventListener("mousemove", (e) => {
        if (!isDragging) return;
        const dx = e.clientX - startX;
        const dy = e.clientY - startY;
        const newTranslateX = initialTranslateX + dx;
        const newTranslateY = initialTranslateY + dy;
        quickGuideWindow.style.transform = `translate(${newTranslateX}px, ${newTranslateY}px)`;
    });

    document.addEventListener("mouseup", () => {
        isDragging = false;
    });
}


const isIos = /iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

if (isIos && iosAudioNoticeOverlay) {
    iosAudioNoticeOverlay.classList.add("active");
}


// ========================================
// CREDITS MODAL
// ========================================

const creditsOverlay = document.getElementById("credits-overlay");
const creditsWindow = document.querySelector(".credits-window");
const creditsCloseBtn = document.getElementById("credits-close-btn");
const creditsLink = document.getElementById("credits-link");

if (creditsLink && creditsOverlay) {
    creditsLink.addEventListener("click", (e) => {
        e.preventDefault();
        creditsOverlay.classList.add("active");
        if (creditsWindow) {
            creditsWindow.style.transform = "translate(0px, 0px)";
        }
    });
}

if (creditsCloseBtn && creditsOverlay) {
    creditsCloseBtn.addEventListener("click", () => {
        creditsOverlay.classList.remove("active");
    });
}

if (creditsWindow) {
    const titleBar = creditsWindow.querySelector(".title-bar");

    titleBar.addEventListener("mousedown", (e) => {
        isDragging = true;
        startX = e.clientX;
        startY = e.clientY;
        const transform = creditsWindow.style.transform;
        const match = transform.match(/translate\(([^p]+)px,\s*([^p]+)px\)/);
        initialTranslateX = match ? parseFloat(match[1]) : 0;
        initialTranslateY = match ? parseFloat(match[2]) : 0;
        e.preventDefault();
    });

    document.addEventListener("mousemove", (e) => {
        if (!isDragging) return;
        const dx = e.clientX - startX;
        const dy = e.clientY - startY;
        const newTranslateX = initialTranslateX + dx;
        const newTranslateY = initialTranslateY + dy;
        creditsWindow.style.transform = `translate(${newTranslateX}px, ${newTranslateY}px)`;
    });

    document.addEventListener("mouseup", () => {
        isDragging = false;
    });
}

// ========================================
// HOW IT WORKS MODAL
// ========================================

const howItWorksOverlay = document.getElementById("how-it-works-overlay");
const howItWorksWindow = document.querySelector(".how-it-works-window");
const howItWorksCloseBtn = document.getElementById("how-it-works-close-btn");
const howItWorksLink = document.getElementById("how-it-works-link");

if (howItWorksLink && howItWorksOverlay) {
    howItWorksLink.addEventListener("click", (e) => {
        e.preventDefault();
        howItWorksOverlay.classList.add("active");
        if (howItWorksWindow) {
            howItWorksWindow.style.transform = "translate(0px, 0px)";
        }
    });
}

if (howItWorksCloseBtn && howItWorksOverlay) {
    howItWorksCloseBtn.addEventListener("click", () => {
        howItWorksOverlay.classList.remove("active");
    });
}

if (howItWorksWindow) {
    const titleBar = howItWorksWindow.querySelector(".title-bar");

    titleBar.addEventListener("mousedown", (e) => {
        isDragging = true;
        startX = e.clientX;
        startY = e.clientY;
        const transform = howItWorksWindow.style.transform;
        const match = transform.match(/translate\(([^p]+)px,\s*([^p]+)px\)/);
        initialTranslateX = match ? parseFloat(match[1]) : 0;
        initialTranslateY = match ? parseFloat(match[2]) : 0;
        e.preventDefault();
    });

    document.addEventListener("mousemove", (e) => {
        if (!isDragging) return;
        const dx = e.clientX - startX;
        const dy = e.clientY - startY;
        const newTranslateX = initialTranslateX + dx;
        const newTranslateY = initialTranslateY + dy;
        howItWorksWindow.style.transform = `translate(${newTranslateX}px, ${newTranslateY}px)`;
    });

    document.addEventListener("mouseup", () => {
        isDragging = false;
    });
}


// ========================================
// CONTACT MODAL
// ========================================

const contactOverlay = document.getElementById("contact-overlay");
const contactWindow = document.querySelector(".contact-window");
const contactOkBtn = document.getElementById("contact-ok-btn");
const contactCloseBtn = document.getElementById("contact-close-btn");
const contactLink = document.getElementById("contact-link");

if (contactLink && contactOverlay) {
    contactLink.addEventListener("click", (e) => {
        e.preventDefault();
        contactOverlay.classList.add("active");
        if (contactWindow) {
            contactWindow.style.transform = "translate(0px, 0px)";
        }
    });
}

if (contactOkBtn && contactOverlay) {
    contactOkBtn.addEventListener("click", () => {
        contactOverlay.classList.remove("active");
    });
}

if (contactCloseBtn && contactOverlay) {
    contactCloseBtn.addEventListener("click", () => {
        contactOverlay.classList.remove("active");
    });
}

if (contactWindow) {
    const titleBar = contactWindow.querySelector(".title-bar");

    titleBar.addEventListener("mousedown", (e) => {
        isDragging = true;
        startX = e.clientX;
        startY = e.clientY;
        const transform = contactWindow.style.transform;
        const match = transform.match(/translate\(([^p]+)px,\s*([^p]+)px\)/);
        initialTranslateX = match ? parseFloat(match[1]) : 0;
        initialTranslateY = match ? parseFloat(match[2]) : 0;
        e.preventDefault();
    });

    document.addEventListener("mousemove", (e) => {
        if (!isDragging) return;
        const dx = e.clientX - startX;
        const dy = e.clientY - startY;
        const newTranslateX = initialTranslateX + dx;
        const newTranslateY = initialTranslateY + dy;
        contactWindow.style.transform = `translate(${newTranslateX}px, ${newTranslateY}px)`;
    });

    document.addEventListener("mouseup", () => {
        isDragging = false;
    });
}

// ========================================
// ABOUT MODAL
// ========================================

const aboutOverlay = document.getElementById("about-overlay");
const aboutWindow = document.querySelector(".about-window");
const aboutCloseBtn = document.getElementById("about-close-btn");
const aboutLogoBtn = document.getElementById("about-logo-btn");

if (aboutLogoBtn && aboutOverlay) {
    aboutLogoBtn.addEventListener("click", (e) => {
        e.preventDefault();
        aboutOverlay.classList.add("active");
        if (aboutWindow) {
            aboutWindow.style.transform = "translate(0px, 0px)";
        }
    });
}

if (aboutCloseBtn && aboutOverlay) {
    aboutCloseBtn.addEventListener("click", () => {
        aboutOverlay.classList.remove("active");
    });
}

if (aboutWindow) {
    const titleBar = aboutWindow.querySelector(".title-bar");

    titleBar.addEventListener("mousedown", (e) => {
        isDragging = true;
        startX = e.clientX;
        startY = e.clientY;
        const transform = aboutWindow.style.transform;
        const match = transform.match(/translate\(([^p]+)px,\s*([^p]+)px\)/);
        initialTranslateX = match ? parseFloat(match[1]) : 0;
        initialTranslateY = match ? parseFloat(match[2]) : 0;
        e.preventDefault();
    });

    document.addEventListener("mousemove", (e) => {
        if (!isDragging) return;
        const dx = e.clientX - startX;
        const dy = e.clientY - startY;
        const newTranslateX = initialTranslateX + dx;
        const newTranslateY = initialTranslateY + dy;
        aboutWindow.style.transform = `translate(${newTranslateX}px, ${newTranslateY}px)`;
    });

    document.addEventListener("mouseup", () => {
        isDragging = false;
    });
}