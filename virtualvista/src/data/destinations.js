const destinations = [
  {
    id: "paris",
    name: "Paris",
    country: "France",
    category: "Europe",
    rating: 4.9,

    image:
      "https://images.unsplash.com/photo-1502602898657-3e91760cbb34",

    description:
      "Paris is one of the world's most iconic cities, famous for its art, architecture, fashion and romantic atmosphere.",

    history:
      "Paris has a history spanning more than 2,000 years. It became an important European center for culture, science and politics.",

    culture:
      "Paris is known for French cuisine, museums, fashion, cafés, art and historic architecture.",

    attractions: [
      "Eiffel Tower",
      "Louvre Museum",
      "Arc de Triomphe",
      "Notre-Dame Cathedral"
    ],

    bestTime:
      "April to June and September to October",

    coordinates: {
      lat: 48.8584,
      lng: 2.2945
    }
  },

  {
    id: "tokyo",
    name: "Tokyo",
    country: "Japan",
    category: "Asia",
    rating: 4.8,

    image:
      "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf",

    description:
      "Tokyo is a vibrant city where futuristic technology meets traditional Japanese culture.",

    history:
      "Tokyo began as a small fishing village called Edo and developed into one of the world's largest metropolitan areas.",

    culture:
      "Japanese traditions, anime, technology, temples, cuisine and modern pop culture all come together in Tokyo.",

    attractions: [
      "Tokyo Tower",
      "Shibuya Crossing",
      "Senso-ji Temple",
      "Meiji Shrine"
    ],

    bestTime:
      "March to May and October to November",

    coordinates: {
      lat: 35.6762,
      lng: 139.6503
    }
  },

  {
    id: "taj-mahal",
    name: "Taj Mahal",
    country: "India",
    category: "Asia",
    rating: 4.9,

    image:
      "https://images.unsplash.com/photo-1564507592333-c60657eea523",

    description:
      "The Taj Mahal is one of India's most famous landmarks and a UNESCO World Heritage Site.",

    history:
      "The Taj Mahal was commissioned by Mughal emperor Shah Jahan in memory of Mumtaz Mahal.",

    culture:
      "The monument represents Mughal architecture and combines influences from Persian, Islamic and Indian traditions.",

    attractions: [
      "Taj Mahal",
      "Agra Fort",
      "Mehtab Bagh",
      "Itmad-ud-Daulah"
    ],

    bestTime:
      "October to March",

    coordinates: {
      lat: 27.1751,
      lng: 78.0421
    }
  },

  {
    id: "dubai",
    name: "Dubai",
    country: "United Arab Emirates",
    category: "Middle East",
    rating: 4.7,

    image:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c",

    description:
      "Dubai is famous for its futuristic skyline, luxury experiences, shopping and desert adventures.",

    history:
      "Dubai developed from a small trading settlement into a major global city through trade, infrastructure and tourism.",

    culture:
      "Dubai combines Emirati traditions with a highly international population and modern lifestyle.",

    attractions: [
      "Burj Khalifa",
      "Palm Jumeirah",
      "Dubai Mall",
      "Dubai Marina"
    ],

    bestTime:
      "November to March",

    coordinates: {
      lat: 25.1972,
      lng: 55.2744
    }
  },

  {
    id: "london",
    name: "London",
    country: "United Kingdom",
    category: "Europe",
    rating: 4.8,

    image:
      "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad",

    description:
      "London is a historic global city known for its landmarks, museums, royal heritage and diverse culture.",

    history:
      "London was founded by the Romans and has grown into one of the world's most influential cities.",

    culture:
      "London is known for theatre, music, literature, museums, British traditions and multicultural communities.",

    attractions: [
      "Big Ben",
      "Tower Bridge",
      "London Eye",
      "Buckingham Palace"
    ],

    bestTime:
      "March to May and September to October",

    coordinates: {
      lat: 51.5074,
      lng: -0.1278
    }
  },

  {
    id: "new-york",
    name: "New York",
    country: "United States",
    category: "North America",
    rating: 4.8,

    image:
      "https://images.unsplash.com/photo-1485871981521-5b1fd3805eee",

    description:
      "New York City is a global center for business, entertainment, art, food and culture.",

    history:
      "New York developed from a Dutch settlement into one of the world's most important cities.",

    culture:
      "The city is famous for Broadway, diverse cuisine, music, art, fashion and its multicultural population.",

    attractions: [
      "Statue of Liberty",
      "Times Square",
      "Central Park",
      "Empire State Building"
    ],

    bestTime:
      "April to June and September to November",

    coordinates: {
      lat: 40.7128,
      lng: -74.006
    }
  },

  {
    id: "rome",
    name: "Rome",
    country: "Italy",
    category: "Europe",
    rating: 4.9,

    image:
      "https://images.unsplash.com/photo-1529260830199-42c24126f198",

    description:
      "Rome is an ancient city filled with extraordinary architecture, art, history and Italian culture.",

    history:
      "Rome was the center of the Roman Empire and played a major role in European history.",

    culture:
      "Rome is famous for Italian cuisine, ancient architecture, art, religion and traditional Roman life.",

    attractions: [
      "Colosseum",
      "Trevi Fountain",
      "Roman Forum",
      "Pantheon"
    ],

    bestTime:
      "April to June and September to October",

    coordinates: {
      lat: 41.8902,
      lng: 12.4922
    }
  },

  {
    id: "switzerland",
    name: "Switzerland",
    country: "Switzerland",
    category: "Europe",
    rating: 4.9,

    image:
      "https://images.unsplash.com/photo-1527668752968-14dc70a27c95",

    description:
      "Switzerland is famous for its spectacular Alps, peaceful lakes, charming towns and breathtaking landscapes.",

    history:
      "Switzerland developed as a federation of cantons and became known for its neutrality and independence.",

    culture:
      "Swiss culture includes alpine traditions, watches, chocolate, cheese and a strong connection with nature.",

    attractions: [
      "Swiss Alps",
      "Lake Geneva",
      "Zermatt",
      "Interlaken"
    ],

    bestTime:
      "June to September",

    coordinates: {
      lat: 46.8182,
      lng: 8.2275
    }
  },

  {
    id: "bali",
    name: "Bali",
    country: "Indonesia",
    category: "Asia",
    rating: 4.8,

    image:
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4",

    description:
      "Bali is a tropical paradise known for its lush rice terraces, ancient temples, vibrant arts scene and stunning beaches.",

    history:
      "Bali has a rich Hindu heritage dating back over 2,000 years, uniquely preserved through the island's traditions and ceremonies.",

    culture:
      "Balinese culture is deeply spiritual, blending Hindu traditions with local customs through dance, art, music and elaborate temple festivals.",

    attractions: [
      "Tanah Lot Temple",
      "Ubud Rice Terraces",
      "Mount Agung",
      "Seminyak Beach"
    ],

    bestTime:
      "April to October",

    coordinates: {
      lat: -8.3405,
      lng: 115.092
    }
  },

  {
    id: "machu-picchu",
    name: "Machu Picchu",
    country: "Peru",
    category: "South America",
    rating: 4.9,

    image:
      "https://images.unsplash.com/photo-1526392060635-9d6019884377",

    description:
      "Machu Picchu is an awe-inspiring Incan citadel set high in the Andes mountains, one of humanity's greatest architectural achievements.",

    history:
      "Built in the 15th century by Incan emperor Pachacuti, Machu Picchu was abandoned during the Spanish conquest and rediscovered in 1911.",

    culture:
      "The site reflects the advanced engineering and astronomical knowledge of the Inca civilization, deeply tied to nature and the cosmos.",

    attractions: [
      "Sun Gate",
      "Intihuatana Stone",
      "Temple of the Sun",
      "Huayna Picchu"
    ],

    bestTime:
      "May to September",

    coordinates: {
      lat: -13.1631,
      lng: -72.545
    }
  },

  {
    id: "cape-town",
    name: "Cape Town",
    country: "South Africa",
    category: "Africa",
    rating: 4.7,

    image:
      "https://images.unsplash.com/photo-1580060839134-75a5edca2e99",

    description:
      "Cape Town is a breathtaking city where dramatic mountains meet the ocean, offering world-class food, wine and natural wonders.",

    history:
      "Founded as a supply station by the Dutch East India Company in 1652, Cape Town became a melting pot of cultures and a symbol of South Africa's complex history.",

    culture:
      "Cape Town's culture is a vibrant mix of African, Malay, European and indigenous Khoisan influences reflected in food, music and festivals.",

    attractions: [
      "Table Mountain",
      "Cape of Good Hope",
      "Robben Island",
      "Boulders Beach Penguins"
    ],

    bestTime:
      "October to April",

    coordinates: {
      lat: -33.9249,
      lng: 18.4241
    }
  },

  {
    id: "sydney",
    name: "Sydney",
    country: "Australia",
    category: "Oceania",
    rating: 4.8,

    image:
      "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9",

    description:
      "Sydney is Australia's iconic harbor city, famous for its stunning Opera House, Harbour Bridge, golden beaches and outdoor lifestyle.",

    history:
      "Established in 1788 as Britain's first Australian colony, Sydney grew from a penal settlement into one of the Asia-Pacific's most vibrant global cities.",

    culture:
      "Sydney's culture embraces outdoor living, multiculturalism, surf culture, world-class dining and a strong arts and sports scene.",

    attractions: [
      "Sydney Opera House",
      "Harbour Bridge",
      "Bondi Beach",
      "Taronga Zoo"
    ],

    bestTime:
      "September to November",

    coordinates: {
      lat: -33.8688,
      lng: 151.2093
    }
  },

  {
    id: "barcelona",
    name: "Barcelona",
    country: "Spain",
    category: "Europe",
    rating: 4.8,

    image:
      "https://images.unsplash.com/photo-1539037116277-4db20889f2d4",

    description:
      "Barcelona is a dazzling Mediterranean city celebrated for Gaudí's surreal architecture, vibrant street life, beaches and world-class cuisine.",

    history:
      "Founded over 2,000 years ago, Barcelona rose to prominence as the capital of Catalonia and became a hub of modernist architecture and culture.",

    culture:
      "Catalan culture infuses everything in Barcelona — from its distinctive language and cuisine to flamenco-free folk traditions like castells and sardana.",

    attractions: [
      "Sagrada Família",
      "Park Güell",
      "La Rambla",
      "Casa Batlló"
    ],

    bestTime:
      "May to June and September to October",

    coordinates: {
      lat: 41.3851,
      lng: 2.1734
    }
  },

  {
    id: "maldives",
    name: "Maldives",
    country: "Maldives",
    category: "Asia",
    rating: 4.9,

    image:
      "https://images.unsplash.com/photo-1514282401047-d79a71a590e8",

    description:
      "The Maldives is an archipelago of over 1,000 coral islands featuring crystal-clear turquoise waters, overwater bungalows and spectacular marine life.",

    history:
      "The Maldives has been inhabited for over 2,500 years, historically a key stop on ancient trade routes between East Africa, the Arabian Peninsula and Asia.",

    culture:
      "Maldivian culture blends South Asian, Arab and African influences, with a strong connection to the ocean reflected in fishing traditions and island life.",

    attractions: [
      "Overwater Bungalows",
      "Biyadhoo Coral Reef",
      "Male Fish Market",
      "Bioluminescent Beaches"
    ],

    bestTime:
      "November to April",

    coordinates: {
      lat: 3.2028,
      lng: 73.2207
    }
  },

  {
    id: "kyoto",
    name: "Kyoto",
    country: "Japan",
    category: "Asia",
    rating: 4.9,

    image:
      "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e",

    description:
      "Kyoto is Japan's ancient imperial capital, a living museum of thousands of temples, Zen gardens, geisha districts and traditional tea culture.",

    history:
      "Kyoto served as Japan's imperial capital for over a thousand years, preserving the country's artistic and cultural traditions through centuries of change.",

    culture:
      "Traditional Japanese arts — ikebana, tea ceremony, kabuki and the way of the geisha — are beautifully preserved in Kyoto's historic Gion district.",

    attractions: [
      "Fushimi Inari Shrine",
      "Arashiyama Bamboo Grove",
      "Kinkaku-ji Golden Pavilion",
      "Gion Geisha District"
    ],

    bestTime:
      "March to May and October to November",

    coordinates: {
      lat: 35.0116,
      lng: 135.7681
    }
  },

  {
    id: "santorini",
    name: "Santorini",
    country: "Greece",
    category: "Europe",
    rating: 4.9,

    image:
      "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff",

    description:
      "Santorini is a volcanic Greek island renowned for its white-washed clifftop villages, breathtaking caldera sunsets, and deep blue Aegean waters.",

    history:
      "Santorini was shaped by one of history's most powerful volcanic eruptions around 1600 BC, possibly inspiring the myth of the lost city of Atlantis.",

    culture:
      "Greek island culture thrives in Santorini through fresh Aegean seafood, local wine from volcanic-soil vineyards, and vibrant Orthodox traditions.",

    attractions: [
      "Oia Sunset Village",
      "Akrotiri Archaeological Site",
      "Red Beach",
      "Caldera Boat Tours"
    ],

    bestTime:
      "April to June and September to October",

    coordinates: {
      lat: 36.3932,
      lng: 25.4615
    }
  }
];

export default destinations;