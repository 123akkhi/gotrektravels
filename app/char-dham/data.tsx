export interface DhamFacts {
  trekDistance: string;
  trekDifficulty: string;
  nearestRailway: string;
  nearestAirport: string;
  openingClosing: string;
  idealDuration: string;
  templeArchitecture: string;
  legend: string;
}

export interface Dham {
  slug: string;
  name: string;
  deity: string;
  elevation: string;
  district: string;
  order: string;
  image: string;
  imageAlt: string;
  access: string;
  significance: string;
  highlights: string[];
  facts: DhamFacts;
  fullDescription: string[];
  ritualsAndPuja: string[];
  nearbyAttractions: { name: string; note: string }[];
  whereToStay: string;
  weatherNote: string;
  tips: string[];
}

export const dhams: Dham[] = [
  {
    slug: "yamunotri",
    name: "Yamunotri",
    deity: "Goddess Yamuna",
    elevation: "3,293 m",
    district: "Uttarkashi",
    order: "1st Dham",
    image: "/chardham/yamunotri.jpg",
    imageAlt: "Yamunotri temple beside the Surya Kund hot spring in the Garhwal Himalayas",
    access:
      "Nearest road head is Janki Chatti (approx. 5 km trek/pony/palki to the temple). Motorable road connects Janki Chatti to Dehradun (~215 km) and Rishikesh (~190 km) via Barkot.",
    significance:
      "The source of the Yamuna River, believed to be the sister of Yama, the god of death. Bathing in the hot springs of Surya Kund near the temple, followed by darshan, is said to protect devotees from an untimely death.",
    highlights: [
      "Surya Kund hot water spring beside the temple",
      "Divya Shila, a rock pillar worshipped before entering the temple",
      "Rice cooked in the hot spring, taken home as prasad",
    ],
    facts: {
      trekDistance: "~5 km (Janki Chatti to temple)",
      trekDifficulty: "Easy-moderate; pony/palki/doli available",
      nearestRailway: "Rishikesh (~210 km from temple base)",
      nearestAirport: "Jolly Grant, Dehradun (~220 km)",
      openingClosing: "Akshaya Tritiya (Apr/May) to Yama Dwitiya (Oct/Nov)",
      idealDuration: "1-2 days from Barkot",
      templeArchitecture:
        "Small stone shrine rebuilt in the 19th century by Maharani Gularia of Jaipur; original temple destroyed by an earlier avalanche.",
      legend:
        "Sage Asit Muni is said to have bathed daily in both the Ganga and Yamuna. In old age, unable to travel to the Ganga, a stream is believed to have appeared beside his ashram at Yamunotri — considered a manifestation of the Ganga itself, still visible as a small spring near the temple.",
    },
    fullDescription: [
      "Yamunotri is the westernmost of the four dhams and traditionally the first stop on the yatra. The temple sits close to the Yamuna's glacial source, Champasar Glacier, on Kalind Parvat, though the glacier itself is not accessible to pilgrims.",
      "The approach from Janki Chatti follows the Yamuna gorge along a paved but steep bridle path. Pony, palki, and doli (porter-carried basket) services operate throughout the season for those unable to walk the full distance.",
      "Unlike Gangotri and Badrinath, Yamunotri has no road connectivity to the shrine itself, which keeps the immediate temple precinct relatively quiet even during peak season.",
    ],
    ritualsAndPuja: [
      "Pilgrims traditionally bathe in the Surya Kund hot spring before entering the temple",
      "Rice or potatoes tied in a cloth are dipped into the spring, cooked by its natural heat, and carried back as prasad",
      "A brief darshan and aarti of the Yamuna idol inside the sanctum",
    ],
    nearbyAttractions: [
      { name: "Divya Shila", note: "Stone pillar worshipped just before the temple entrance" },
      { name: "Hanuman Chatti", note: "Base village with basic lodging, roughly 13 km before Janki Chatti" },
      { name: "Kharsali", note: "Village near Janki Chatti, winter home of the Yamuna deity" },
    ],
    whereToStay:
      "Barkot is the main overnight base with hotels and guesthouses across budgets. Janki Chatti has basic lodges closer to the trek start for those wanting an early morning ascent.",
    weatherNote:
      "Daytime temperatures in May-June are mild (10-20°C) but drop sharply near the temple due to elevation. Expect near-freezing nights even in peak season; monsoon months bring frequent landslides on the Barkot-Janki Chatti stretch.",
    tips: [
      "Start the trek early morning to avoid afternoon cloud cover and crowding at the hot spring",
      "Carry cash — limited ATM/card facilities beyond Barkot",
      "Mules and palki rates are fixed by the local union; confirm the rate card before hiring",
    ],
  },
  {
    slug: "gangotri",
    name: "Gangotri",
    deity: "Goddess Ganga",
    elevation: "3,100 m",
    district: "Uttarkashi",
    order: "2nd Dham",
    image: "/chardham/gangotri.jpg",
    imageAlt: "Gangotri temple on the banks of the Bhagirathi river",
    access:
      "Directly motorable — temple is located in Gangotri town, about 100 km from Uttarkashi and 250 km from Rishikesh.",
    significance:
      "Marks the point where the Ganga is believed to have descended to earth. The actual source, Gaumukh, lies about 18 km further via a trek. The temple was built by Gorkha commander Amar Singh Thapa in the early 19th century.",
    highlights: [
      "Gaumukh glacier trek (optional, 2 days round trip)",
      "Submerged Shivling rock visible only in winter when water levels drop",
      "Pandava Gufa, a cave associated with the Pandavas",
    ],
    facts: {
      trekDistance: "Temple is roadside; Gaumukh extension is ~18 km one-way",
      trekDifficulty: "Temple: none. Gaumukh trek: moderate, permit required",
      nearestRailway: "Rishikesh (~250 km)",
      nearestAirport: "Jolly Grant, Dehradun (~260 km)",
      openingClosing: "Akshaya Tritiya (Apr/May) to Diwali (Oct/Nov)",
      idealDuration: "1 day for temple; add 2 days for Gaumukh trek",
      templeArchitecture:
        "White granite structure built in the early 1800s by Gorkha general Amar Singh Thapa; renovated by the Kingdom of Jaipur.",
      legend:
        "King Bhagirath is said to have performed severe penance to bring the Ganga down from the heavens to liberate the souls of his ancestors. Shiva agreed to break the river's fall by catching it in his matted hair, releasing it gently onto the earth — the origin of the name Gaumukh (\"cow's mouth\"), the glacier snout from which the river emerges.",
    },
    fullDescription: [
      "Gangotri is unique among the four dhams in being fully accessible by road, which makes it the easiest stop logistically despite being among the most spiritually significant.",
      "The temple town sits on the banks of the Bhagirathi River — the name given to the Ganga at this stretch, before it is joined by the Alaknanda at Devprayag further downstream.",
      "Pilgrims wanting to visit the literal source of the river continue on a well-marked but physically demanding trek to Gaumukh, requiring a forest permit obtainable in Gangotri town.",
    ],
    ritualsAndPuja: [
      "Ganga aarti held every evening on the temple ghats, similar in spirit to the Haridwar/Rishikesh aarti but smaller in scale",
      "Pilgrims take a ceremonial dip in the Bhagirathi before entering the temple",
      "Collection of Gangajal (holy water) in copper or plastic containers to carry home",
    ],
    nearbyAttractions: [
      { name: "Gaumukh Glacier", note: "Source of the Ganga; 18 km trek, permit required" },
      { name: "Tapovan", note: "High meadow beyond Gaumukh, popular with mountaineers and sadhus" },
      { name: "Submerged Shivling", note: "Natural rock formation visible in the riverbed in winter" },
    ],
    whereToStay:
      "Gangotri town itself has a range of guesthouses and dharamshalas within walking distance of the temple. Uttarkashi, about 100 km away, is a common overnight halt for those combining Gangotri with the rest of the circuit.",
    weatherNote:
      "Being at a comparatively lower elevation than Kedarnath or Yamunotri, Gangotri is milder, though nights remain cold through the season. The Gaumukh trek gains significant altitude and should not be attempted without acclimatization.",
    tips: [
      "Apply for the Gaumukh forest permit early in the day at the forest office in Gangotri",
      "Carry your own trekking gear for Gaumukh — rental options are limited",
      "Visit the ghats at dusk for the aarti before it gets too crowded the next morning",
    ],
  },
  {
    slug: "kedarnath",
    name: "Kedarnath",
    deity: "Lord Shiva (Jyotirlinga)",
    elevation: "3,583 m",
    district: "Rudraprayag",
    order: "3rd Dham",
    image: "/chardham/kedarnath.jpg",
    imageAlt: "Kedarnath temple against the snow-capped Kedarnath massif",
    access:
      "Motorable road up to Gaurikund/Sonprayag, followed by a 16-18 km trek, pony, palki, or helicopter to the temple.",
    significance:
      "One of the twelve Jyotirlingas and part of the Panch Kedar group. According to legend, the Pandavas built the original temple after seeking Shiva's forgiveness following the Kurukshetra war.",
    highlights: [
      "Adi Shankaracharya's samadhi located behind the temple",
      "Helicopter services available from Phata, Sersi, and Guptkashi",
      "Vasuki Tal, a high-altitude lake reachable via a side trek",
    ],
    facts: {
      trekDistance: "~16-18 km (Gaurikund/Sonprayag to temple)",
      trekDifficulty: "Moderate-strenuous; pony, palki, and helicopter options available",
      nearestRailway: "Rishikesh (~215 km from Sonprayag)",
      nearestAirport: "Jolly Grant, Dehradun (~225 km from Sonprayag)",
      openingClosing: "Akshaya Tritiya (Apr/May) to Bhai Dooj (Oct/Nov)",
      idealDuration: "2 days including trek up and down",
      templeArchitecture:
        "12th-century stone temple built in North Indian Nagara style; survived the 2013 flash floods largely intact.",
      legend:
        "After the Kurukshetra war, the Pandavas sought Shiva's forgiveness for the bloodshed. Shiva evaded them by taking the form of a bull and diving underground; when Bhima caught hold of him, the bull is said to have split apart, leaving its hump at Kedarnath. Other body parts are worshipped at four other Panch Kedar shrines nearby.",
    },
    fullDescription: [
      "Kedarnath is the most physically demanding of the four dhams, requiring a trek of 16-18 km each way from Gaurikund or Sonprayag, gaining significant elevation along the way.",
      "The temple, dedicated to Shiva as a Jyotirlinga, sits in a valley ringed by snow peaks including the Kedarnath massif. Its survival of the devastating 2013 Himalayan floods, when a boulder is believed to have deflected the debris flow around the structure, is widely regarded by pilgrims as significant.",
      "Since 2013, infrastructure along the route has been substantially rebuilt, including a wider, better-maintained trekking path and expanded helicopter services for those unable to walk the distance.",
    ],
    ritualsAndPuja: [
      "Abhishek (ritual bathing) of the Shiva lingam, generally performed by temple priests on behalf of pilgrims",
      "Evening aarti at the temple, drawing large crowds during peak season",
      "Visit to Adi Shankaracharya's samadhi shrine directly behind the main temple",
    ],
    nearbyAttractions: [
      { name: "Vasuki Tal", note: "High-altitude lake, additional 6 km trek from Kedarnath" },
      { name: "Bhairav Temple", note: "Guardian deity shrine on a ridge above Kedarnath" },
      { name: "Gandhi Sarovar (Chorabari Tal)", note: "Glacial lake roughly 3 km above the temple" },
    ],
    whereToStay:
      "Guptkashi, Sonprayag, and Sitapur have the bulk of hotel infrastructure. Basic guesthouses and GMVN (Garhwal Mandal Vikas Nigam) accommodation are available near the shrine itself for those doing an early-morning darshan.",
    weatherNote:
      "Weather can change abruptly — clear mornings frequently give way to afternoon cloud, rain, or even snow. Temperatures near the temple can fall below freezing at night throughout the season.",
    tips: [
      "Start the trek by early morning to avoid afternoon weather and finish before dark",
      "Book helicopter tickets well in advance during May-June; seats sell out quickly",
      "Carry a poncho rather than just an umbrella — wind on the trail makes umbrellas impractical",
    ],
  },
  {
    slug: "badrinath",
    name: "Badrinath",
    deity: "Lord Vishnu (as Badrinarayan)",
    elevation: "3,133 m",
    district: "Chamoli",
    order: "4th Dham",
    image: "/chardham/badrinath.jpg",
    imageAlt: "Badrinath temple with Neelkanth peak rising behind it",
    access:
      "Fully motorable — temple town is well connected by road, about 300 km from Rishikesh via Joshimath.",
    significance:
      "One of the Char Dhams and also part of the 108 Divya Desams of Vaishnavism. The temple sits on the banks of the Alaknanda River, flanked by the Nar and Narayan mountain ranges, with Neelkanth peak visible behind it.",
    highlights: [
      "Tapt Kund hot spring at the base of the temple steps",
      "Mana village, the last Indian village before the Tibet border",
      "Vyas Gufa and Bhim Pul near Mana",
    ],
    facts: {
      trekDistance: "None — fully motorable to the temple",
      trekDifficulty: "N/A; short walk from parking to temple steps",
      nearestRailway: "Rishikesh (~295 km)",
      nearestAirport: "Jolly Grant, Dehradun (~315 km)",
      openingClosing: "Akshaya Tritiya (Apr/May) to mid-Nov (dates fixed by temple committee)",
      idealDuration: "1-2 days including Mana village",
      templeArchitecture:
        "Colorful conical-roofed shrine rebuilt multiple times after glacial/avalanche damage; current structure largely dates to Garhwal kings and later Jaipur-era renovation.",
      legend:
        "Legend holds that Lord Vishnu meditated here for ages, and Goddess Lakshmi shielded him from the harsh weather by turning into a badri (jujube/berry) tree — giving the site its name, Badrinath, or \"lord of the berry tree.\" The idol is believed to have been rediscovered by Adi Shankaracharya in the 8th-9th century, having been hidden in the Narad Kund.",
    },
    fullDescription: [
      "Badrinath is the final and easternmost stop of the traditional Char Dham circuit, and the only one of the four fully connected by road right up to the temple gate.",
      "The temple town sits at the base of Neelkanth peak, on the banks of the Alaknanda, and is flanked by the Nar and Narayan mountain ranges — believed in mythology to be manifestations of two sage-brothers.",
      "Just beyond Badrinath lies Mana, often described as India's last village before the Tibet border, with sites linked to the sage Ved Vyasa and the Mahabharata.",
    ],
    ritualsAndPuja: [
      "Pilgrims bathe in the Tapt Kund hot spring at the base of the temple steps before darshan",
      "Maha Abhishek, an elaborate ritual bathing of the deity, performed early each morning by the temple's head priest (Rawal)",
      "Evening aarti, typically the most crowded darshan slot of the day",
    ],
    nearbyAttractions: [
      { name: "Mana Village", note: "Last village before the Tibet border, ~3 km from Badrinath" },
      { name: "Vyas Gufa & Ganesh Gufa", note: "Caves associated with the writing of the Mahabharata" },
      { name: "Bhim Pul", note: "Natural rock bridge over the Saraswati River near Mana" },
      { name: "Neelkanth Peak Viewpoint", note: "Views of the peak that towers behind the temple" },
    ],
    whereToStay:
      "Badrinath town has hotels and GMVN guesthouses across budgets, adequate for an overnight stay. Joshimath, about 45 km away, is a common alternative base with more established infrastructure.",
    weatherNote:
      "Being road-connected and slightly lower than Kedarnath, Badrinath is comparatively milder, though nights are still cold through the season and early/late-season snowfall can affect the Joshimath-Badrinath road.",
    tips: [
      "Visit Mana village in the same trip — it's a short drive and adds meaningful context to the area's mythology",
      "Early morning darshan slots are less crowded than the evening aarti",
      "Road conditions between Joshimath and Badrinath can be affected by landslides; keep a buffer day in the itinerary",
    ],
  },
];

export function getDhamBySlug(slug: string) {
  return dhams.find((d) => d.slug === slug);
}