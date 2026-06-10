// destinations.js — the data that powers the board.
// Each object is one travel destination in Nepal. DestinationCard.jsx turns a
// single object into a card, and App.jsx maps over this array to render them
// all. Add or edit an entry here and the board updates automatically.
//
// `image` is a real photo (from Wikimedia Commons). If a photo ever fails to
// load, the card falls back to the `gradient` cover with the `emoji` on top.

const destinations = [
  {
    name: "Pokhara",
    region: "Gandaki",
    emoji: "🪂",
    gradient: "linear-gradient(135deg, #2193b0, #6dd5ed)",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/Pokhara_Valley.jpg/500px-Pokhara_Valley.jpg",
    description:
      "Lakeside resort city beneath the Annapurnas. Boat on Phewa Lake, paraglide over the valley, and use it as a gateway to the mountains.",
    url: "https://en.wikipedia.org/wiki/Pokhara",
  },
  {
    name: "Everest Base Camp",
    region: "Solukhumbu",
    emoji: "🏔️",
    gradient: "linear-gradient(135deg, #1f4037, #99f2c8)",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/1/15/Mt._Everest_from_Gokyo_Ri_November_5%2C_2012.jpg/500px-Mt._Everest_from_Gokyo_Ri_November_5%2C_2012.jpg",
    description:
      "The classic trek to the foot of the world's highest peak (8,849 m), through Sherpa villages, monasteries, and glaciers in the Khumbu.",
    url: "https://en.wikipedia.org/wiki/Mount_Everest_base_camps",
  },
  {
    name: "Kathmandu Durbar Square",
    region: "Bagmati",
    emoji: "🛕",
    gradient: "linear-gradient(135deg, #b24592, #f15f79)",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fd/Basantapurpalace.JPG/500px-Basantapurpalace.JPG",
    description:
      "A UNESCO World Heritage royal square packed with palaces, courtyards, and pagoda temples at the heart of the old city.",
    url: "https://en.wikipedia.org/wiki/Kathmandu_Durbar_Square",
  },
  {
    name: "Boudhanath Stupa",
    region: "Kathmandu",
    emoji: "☸️",
    gradient: "linear-gradient(135deg, #614385, #516395)",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Boudhanath_stupa_%2C_Kathmandu%2C_Nepal.jpg/500px-Boudhanath_stupa_%2C_Kathmandu%2C_Nepal.jpg",
    description:
      "One of the largest stupas in the world and the centre of Tibetan Buddhism in Nepal. Walk the kora as monks and pilgrims circle it.",
    url: "https://en.wikipedia.org/wiki/Boudhanath",
  },
  {
    name: "Chitwan National Park",
    region: "Chitwan",
    emoji: "🦏",
    gradient: "linear-gradient(135deg, #11998e, #38ef7d)",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/8/82/Chitwan_swamp.jpg/500px-Chitwan_swamp.jpg",
    description:
      "Subtropical jungle famous for one-horned rhinos, Bengal tigers, and gharials. Jeep and canoe safaris through the Terai lowlands.",
    url: "https://en.wikipedia.org/wiki/Chitwan_National_Park",
  },
  {
    name: "Lumbini",
    region: "Rupandehi",
    emoji: "🪷",
    gradient: "linear-gradient(135deg, #f7971e, #ffd200)",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/BRP_Lumbini_Mayadevi_temple.jpg/500px-BRP_Lumbini_Mayadevi_temple.jpg",
    description:
      "The birthplace of the Buddha and a major pilgrimage site, with the Maya Devi Temple, the sacred garden, and monasteries from many nations.",
    url: "https://en.wikipedia.org/wiki/Lumbini",
  },
  {
    name: "Annapurna Circuit",
    region: "Annapurna",
    emoji: "🥾",
    gradient: "linear-gradient(135deg, #355c7d, #6c5b7b)",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/Under_stars_and_snows.jpg/500px-Under_stars_and_snows.jpg",
    description:
      "A legendary multi-day trek crossing the Thorong La pass (5,416 m), through changing landscapes from rice terraces to high desert.",
    url: "https://en.wikipedia.org/wiki/Annapurna_Circuit",
  },
  {
    name: "Bhaktapur",
    region: "Bagmati",
    emoji: "🏺",
    gradient: "linear-gradient(135deg, #c94b4b, #4b134f)",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d9/Nyatpola_%26_Bhairav_Temple.jpg/500px-Nyatpola_%26_Bhairav_Temple.jpg",
    description:
      "A beautifully preserved medieval city of Newari architecture, pottery squares, and the five-storey Nyatapola Temple.",
    url: "https://en.wikipedia.org/wiki/Bhaktapur",
  },
  {
    name: "Nagarkot",
    region: "Bagmati",
    emoji: "🌄",
    gradient: "linear-gradient(135deg, #ff6e7f, #bfe9ff)",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/6/66/2015-03-18_Nagarkot_Hotel_Galaxy_DSCF2094.jpg/500px-2015-03-18_Nagarkot_Hotel_Galaxy_DSCF2094.jpg",
    description:
      "A hill station near Kathmandu famous for panoramic Himalayan sunrises, including views toward Everest on clear mornings.",
    url: "https://en.wikipedia.org/wiki/Nagarkot",
  },
  {
    name: "Swayambhunath",
    region: "Kathmandu",
    emoji: "🐒",
    gradient: "linear-gradient(135deg, #c33764, #1d2671)",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fe/Swayambhunath_2018.jpg/500px-Swayambhunath_2018.jpg",
    description:
      "The hilltop 'Monkey Temple' — an ancient stupa with the watchful eyes of the Buddha and sweeping views over the Kathmandu Valley.",
    url: "https://en.wikipedia.org/wiki/Swayambhunath",
  },
  {
    name: "Gosaikunda",
    region: "Rasuwa",
    emoji: "🏞️",
    gradient: "linear-gradient(135deg, #2c3e50, #4ca1af)",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/8/84/Starry_night_in_Langtang_National_Park.jpg/500px-Starry_night_in_Langtang_National_Park.jpg",
    description:
      "A sacred high-altitude alpine lake (4,380 m) in Langtang National Park, a revered pilgrimage destination and rewarding trek.",
    url: "https://en.wikipedia.org/wiki/Gosaikunda",
  },
  {
    name: "Janakpur",
    region: "Madhesh",
    emoji: "🕌",
    gradient: "linear-gradient(135deg, #f12711, #f5af19)",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Janki_Mandir.JPG/500px-Janki_Mandir.JPG",
    description:
      "Home to the ornate Janaki Mandir and the heart of Mithila culture, celebrated for its vivid traditional folk art.",
    url: "https://en.wikipedia.org/wiki/Janakpur",
  },
];

export default destinations;
