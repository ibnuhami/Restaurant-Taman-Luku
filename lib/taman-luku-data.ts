import bannerPhoto from "@assets/products/menu-34.webp";
import frontViewRestaurant from "@assets/views/tampak_depan_resto_taman_luku.webp";
import perayaanRestauran from "@assets/views/perayaan_resto_taman_luku_1.webp";
import gazebo from "@assets/views/gazebo_taman_luku.webp";
import gazebo3 from "@assets/views/gazebo_taman_luku_3.webp";
import partyRestaurant from "@assets/views/hiburan-resto-taman-luku.webp";
import menu2 from "@assets/products/menu-2.webp";
import menu3 from "@assets/products/menu-3.webp";
import menu8 from "@assets/products/menu-8.webp";
import menu10 from "@assets/products/menu-10.webp";
import menu14 from "@assets/products/menu-14.webp";
import menu15 from "@assets/products/menu-15.webp";
import menu16 from "@assets/products/menu-16.webp";
import menu18 from "@assets/products/menu-18.webp";
import menu19 from "@assets/products/menu-19.webp";
import menu20 from "@assets/products/menu-20.webp";
import menu22 from "@assets/products/menu-22.webp";
import menu25 from "@assets/products/menu-25.webp";
import menu26 from "@assets/products/menu-26.webp";
import menu28 from "@assets/products/menu-28.webp";
import menu30 from "@assets/products/menu-30.webp";
import menu35 from "@assets/products/menu-35.webp";
import menu36 from "@assets/products/menu-36.webp";
import menu39 from "@assets/products/menu-39.webp";
import menu40 from "@assets/products/menu-40.webp";
import menu42 from "@assets/products/menu-42.webp";
import menu43 from "@assets/products/menu-43.webp";
import menu48 from "@assets/products/menu-48.webp";
import menu49 from "@assets/products/menu-49.webp";
import menu50 from "@assets/products/menu-50.webp";
import menu51 from "@assets/products/menu-51.webp";
import menu52 from "@assets/products/menu-52.webp";
import menu32 from "@assets/products/menu-32.webp";
import menu38 from "@assets/products/menu-38.webp";
import menu44 from "@assets/products/menu-44.webp";
import menu45 from "@assets/products/menu-45.webp";
import menu47 from "@assets/products/menu-47.webp";

import familyPhoto from "@assets/views/family-photo-taman-luku.webp";
import gazeboSingle from "@assets/views/gazebo_taman_luku_2.webp";
import gazeboRow from "@assets/views/gazebo_taman_luku_3.webp";
import gazeboMain from "@assets/views/gazebo_taman_luku.webp";
import liveMusic from "@assets/views/hiburan-resto-taman-luku.webp";
import gardenUmbrella from "@assets/views/outdoor-resto-taman-luku-2.webp";
import weddingSetup from "@assets/views/outdoor-resto-taman-luku.webp";
import indoorDining from "@assets/views/perayaan_resto_taman_luku_1.webp";
import gardenPath from "@assets/views/pesona_jalan_taman_luku.webp";
import panoramicView from "@assets/views/resto-taman-luku.webp";
import frontSign from "@assets/views/tampak_depan_resto_taman_luku.webp";
import aerialGroup from "@assets/views/top_view_taman_luku_2.webp";
import aerialView from "@assets/views/top_view_taman_luku.webp";

import ownerImage from "@assets/pak_untoro_result.webp";

const viewImages = {
  familyPhoto,
  gazeboSingle,
  gazeboRow,
  gazeboMain,
  liveMusic,
  gardenUmbrella,
  weddingSetup,
  indoorDining,
  gardenPath,
  panoramicView,
  frontSign,
  aerialGroup,
  aerialView,
  paketSpread1: menu10,
  paketSpread2: menu35,
};

export const images = {
  heroFood: bannerPhoto,
  frontView: frontViewRestaurant,
  perayaan: perayaanRestauran,
  gazebo: gazebo,
  gazebo3: gazebo3,
  partyRestaurant: partyRestaurant,
  dining: viewImages.indoorDining,
  interior: viewImages.panoramicView,
  chef: ownerImage,
  backgroundHeroAbout: viewImages.frontSign,
  bar: viewImages.gazeboMain,
  garden: viewImages.gardenUmbrella,
  plate2: viewImages.paketSpread1,
  plate4: viewImages.paketSpread2,
  event: viewImages.weddingSetup,
};

export const dishes = [
  {
    name: "Ayam Negeri Goreng",
    description:
      "Ayam negeri segar pilihan yang dibumbui rempah kuning meresap hingga ke tulang, lalu digoreng perlahan sampai kulitnya garing keemasan namun dagingnya tetap juicy. Disantap hangat bersama lalapan segar dan sambal, rasa gurihnya bikin nagih suapan demi suapan.",
    image: menu2.src,
    fav: true,
    price: 45000,
  },
  {
    name: "Mangut Lele",
    description:
      "Lele goreng garing yang dimasak ulang dalam kuah santan pedas gurih berempah khas Jawa, menciptakan perpaduan rasa creamy, pedas, dan smoky yang begitu khas. Setiap suapan menghadirkan sensasi hangat yang menenangkan, cocok dinikmati dengan nasi putih panas.",
    image: menu3.src,
    fav: true,
    price: 52000,
  },
  {
    name: "Nasi Goreng Telur",
    description:
      "Nasi goreng gurih dengan bumbu bawang dan cabai yang harum menggoda, dimasak bersama telur orak-arik lembut yang menyatu sempurna di setiap butir nasi. Disajikan lengkap dengan taburan bawang goreng renyah, kerupuk, dan lalapan segar — sederhana tapi selalu memuaskan.",
    image: menu8.src,
    fav: false,
    price: 37000,
  },
  {
    name: "Capcay Kuah",
    description:
      "Sajian sayuran sehat berwarna-warni — wortel, kubis, dan sawi putih — ditumis ringan lalu disiram kuah gurih beraroma bawang yang hangat. Segar, ringan, dan cocok jadi pendamping sempurna untuk menu utama apa pun.",
    image: menu15.src,
    fav: false,
    price: 36000,
  },
  {
    name: "Capcay Kuah Seafood",
    description:
      "Tumisan sayuran segar berpadu dengan udang pilihan yang manis dan kenyal, disiram kuah kental kaya rasa yang masih mengepul panas saat disajikan. Kombinasi rasa laut dan sayuran segar ini benar-benar menggugah selera.",
    image: menu18.src,
    fav: false,
    price: 48000,
  },
  {
    name: "Ayam Bakar",
    description:
      "Ayam pilihan yang dibakar hingga matang sempurna dengan bumbu meresap dan aroma smoky yang menggugah selera, kulitnya sedikit karamelisasi manis gurih. Disajikan hangat, cocok dinikmati bersama nasi putih dan sambal pedas.",
    image: menu19.src,
    fav: false,
    price: 48000,
  },
  {
    name: "Soto Tangkar",
    description:
      "Iga dan daging sapi empuk yang direbus lama dalam kuah santan kaya rempah hingga rasanya meresap sempurna, disajikan panas dengan emping renyah, sambal, dan kecap manis. Hangat, gurih, dan menenangkan di setiap seruputnya — khas soto tangkar yang legendaris.",
    image: menu20.src,
    fav: false,
    price: 75000,
  },
  {
    name: "Mie Goreng Seafood",
    description:
      "Mie kuning ditumis dengan bumbu gurih bersama udang dan cumi segar, sawi hijau, serta kubis renyah yang menambah kesegaran di setiap suapan. Perpaduan rasa laut dan bumbu tumis yang kaya membuatnya jadi pilihan mie goreng paling istimewa.",
    image: menu22.src,
    fav: false,
    price: 48000,
  },
  {
    name: "Spaghetti Carbonara",
    description:
      "Pasta spaghetti al dente yang berbalut saus krim gurih nan lembut, disempurnakan dengan taburan keju parut melimpah dan lada hitam yang menghangatkan. Sajian western yang creamy dan memanjakan lidah.",
    image: menu25.src,
    fav: false,
    price: 57000,
  },
  {
    name: "Iga Bakar",
    description:
      "Iga sapi empuk yang dipanggang hingga karamelisasi sempurna dengan balutan saus manis gurih beraroma wangi, ditaburi wijen renyah di atasnya. Disajikan bersama sup kaldu bening beraroma daun bawang yang menyegarkan — perpaduan manis, gurih, dan hangat dalam satu piring.",
    image: menu26.src,
    fav: false,
    price: 78000,
  },
  {
    name: "Sup Iga",
    description:
      "Kuah bening hangat yang gurih alami dari kaldu iga sapi yang dimasak perlahan hingga empuk dan mudah lepas dari tulangnya, dilengkapi irisan wortel, tomat, dan daun bawang segar. Sajian hangat yang cocok untuk menghangatkan tubuh sekaligus memanjakan lidah.",
    image: menu30.src,
    fav: false,
    price: 78000,
  },
  {
    name: "Kentang Goreng",
    description:
      "Kentang goreng renyah keemasan di luar dan lembut di dalam, digoreng hingga garing sempurna. Disajikan bersama saus sambal pedas ekstra untuk camilan yang selalu jadi favorit segala usia.",
    image: menu36.src,
    fav: false,
    price: 23000,
  },
  {
    name: "Cah Kangkung",
    description:
      "Kangkung segar yang ditumis cepat dengan bawang putih harum dan cabai merah, menghasilkan tekstur renyah dengan rasa gurih berpadu sedikit pedas. Sajian sayur sederhana yang selalu jadi pelengkap sempurna.",
    image: menu39.src,
    fav: false,
    price: 22000,
  },
  {
    name: "Udang Crispy",
    description:
      "Udang pilihan yang dibalut tepung renyah lalu digoreng garing sempurna, menghasilkan lapisan luar yang kriuk namun dagingnya tetap kenyal dan juicy di dalam. Nikmat disantap hangat bersama saus sambal tomat sebagai camilan yang bikin ketagihan.",
    image: menu42.src,
    fav: false,
    price: 42000,
  },
  {
    name: "Nasi Goreng Ayam",
    description:
      "Nasi goreng gurih dengan suwiran ayam empuk yang dimasak bersama bumbu meresap sempurna, menambah cita rasa gurih di setiap suapan. Disajikan bersama kerupuk renyah serta irisan tomat dan mentimun segar — pilihan klasik yang selalu memuaskan.",
    image: menu16.src,
    fav: false,
    price: 43000,
  },
  {
    name: "Ayam Taliwang Utuh",
    description:
      "Ayam kampung utuh khas Lombok yang dibakar dengan balutan bumbu merah pedas beraroma kuat, menghasilkan cita rasa gurih pedas yang membakar lidah dengan cara yang memuaskan. Disajikan bersama lalapan segar untuk menyeimbangkan sensasi pedasnya yang khas.",
    image: menu48.src,
    fav: false,
    price: 50000,
  },
  {
    name: "Tomyum Seafood",
    description:
      "Kuah pedas asam kaya rempah ala Thailand yang mengepul hangat, berisi udang, cumi, bakso ikan kenyal, jamur, dan tomat segar. Cocok untuk penggemar sensasi rasa pedas asam menggigit yang menghangatkan tubuh sekaligus memanjakan lidah.",
    image: menu49.src,
    fav: true,
    price: 53000,
  },
  {
    name: "Mendoan",
    description:
      "Tempe mendoan khas dengan balutan tepung tipis yang digoreng setengah matang, menghasilkan tekstur luar renyah namun tempe di dalamnya tetap lembut dan gurih. Paling nikmat disantap hangat bersama sambal kecap pedas dengan potongan bawang dan cabai rawit.",
    image: menu50.src,
    fav: false,
    price: 24000,
  },
  {
    name: "Gurame Asam Manis",
    description:
      "Ikan gurame goreng garing yang disiram saus asam manis kaya rasa dengan potongan paprika dan bawang bombay, memberi keseimbangan rasa manis, asam, dan gurih di setiap suapan. Kulitnya renyah, dagingnya lembut — sajian favorit untuk momen makan bersama.",
    image: menu51.src,
    fav: false,
    price: 168000,
  },
  {
    name: "Gurame Goreng",
    description:
      "Ikan gurame utuh segar yang digoreng hingga garing sempurna dari kepala sampai ekor, menghasilkan kulit renyah dan daging lembut di dalamnya. Disajikan bersama irisan mentimun dan tomat segar — sajian andalan untuk momen makan bersama keluarga.",
    image: menu52.src,
    fav: false,
    price: 136000,
  },
  {
    name: "Frapucino Oreo",
    description:
      "Minuman coklat dingin nan creamy dengan tekstur lembut menyegarkan, disempurnakan dengan satu scoop es krim vanila lembut dan siraman saus coklat manis di atasnya. Manjakan diri dengan kesegaran dan kelezatan dalam satu gelas.",
    image: menu32.src,
    fav: false,
    price: 30000,
  },
  {
    name: "Wedang Sereh Lemon",
    description:
      "Minuman hangat berwarna kuning keemasan dengan aroma sereh segar yang menenangkan, dipadukan irisan lemon yang memberi sentuhan asam segar. Cocok dinikmati untuk menghangatkan badan sekaligus menyegarkan pikiran.",
    image: menu38.src,
    fav: false,
    price: 20000,
  },
  {
    name: "Wedang Uwuh",
    description:
      "Minuman rempah tradisional berwarna merah pekat yang disajikan hangat, memancarkan aroma rempah khas Jawa yang harum dan menghangatkan tubuh. Nikmat diminum di malam hari atau saat cuaca sejuk.",
    image: menu44.src,
    fav: false,
    price: 22000,
  },
  {
    name: "Kopi Susu Panas",
    description:
      "Kopi susu hangat dengan lapisan foam lembut nan creamy di atasnya, disajikan bersama sachet gula aren pendamping agar rasa manisnya bisa disesuaikan selera. Aroma kopi yang kuat berpadu susu lembut, sempurna untuk memulai hari.",
    image: menu45.src,
    fav: false,
    price: 23000,
  },
  {
    name: "Es Kopi Susu",
    description:
      "Kopi susu dingin segar dengan lapisan foam creamy yang lembut di atasnya, disajikan dengan es batu dan sedotan siap seruput. Rasa kopi yang kuat berpadu manis susu, pas untuk menemani cuaca panas.",
    image: menu47.src,
    fav: false,
    price: 25000,
  },
];

export const galleryItems = [
  {
    title: "Deretan Gazebo",
    subtitle: "Private Garden Pods",
    category: "Interior",
    image: viewImages.gazeboRow,
  },
  {
    title: "Gazebo Rimba",
    subtitle: "Open-Air Seating",
    category: "Interior",
    image: viewImages.gazeboSingle,
  },
  {
    title: "Resepsi Taman",
    subtitle: "Garden Wedding Setup",
    category: "Acara",
    image: viewImages.weddingSetup,
  },
  {
    title: "Gathering Bersama",
    subtitle: "Family & Community Events",
    category: "Acara",
    image: viewImages.indoorDining,
  },
  {
    title: "Jalan Setapak Taman",
    subtitle: "Garden Pathway",
    category: "Suasana",
    image: viewImages.gardenPath,
  },
  {
    title: "Panorama Resto",
    subtitle: "Coffee Shop & Pavilion",
    category: "Suasana",
    image: viewImages.panoramicView,
  },
  {
    title: "Tampak Depan",
    subtitle: "Restaurant Entrance",
    category: "Fasilitas",
    image: viewImages.frontSign,
  },
  {
    title: "Kebersamaan Pengunjung",
    subtitle: "Group Gathering",
    category: "Acara",
    image: viewImages.familyPhoto,
  },
  {
    title: "Momen dari Atas",
    subtitle: "Aerial Group Photo",
    category: "Acara",
    image: viewImages.aerialGroup,
  },
  {
    title: "Pemandangan Udara",
    subtitle: "Full Venue Aerial View",
    category: "Fasilitas",
    image: viewImages.aerialView,
    className: "gallery-tall",
  },
  {
    title: "Paket Makan Bersama",
    subtitle: "Full Table Spread",
    category: "Hidangan",
    image: viewImages.paketSpread1,
    className: "gallery-tall",
  },
  {
    title: "Hidangan Rombongan",
    subtitle: "Shared Feast Selection",
    category: "Hidangan",
    image: viewImages.paketSpread2,
  },
];

// Setiap tingkatan harga Nasi Box punya isi paket sendiri (tidak sama satu dengan yang lain).
export const nasiBoxMenu = [
  {
    price: "Rp 27.000",
    packages: [
      {
        label: "Paket A",
        items: ["Nasi", "Ayam Goreng", "Capcay Sayur Goreng", "Bakmi Goreng", "Sambal", "Kerupuk", "Buah Potong", "Air Mineral"],
      },
      {
        label: "Paket B",
        items: ["Nasi", "Ayam Semur", "Oseng Tauge", "Bakmi Goreng", "Sambal", "Kerupuk", "Buah Potong", "Air Mineral"],
      },
      {
        label: "Paket C",
        items: ["Nasi", "Ayam Bakar", "Oseng Kacang Panjang", "Tempe Mendoan", "Sambal", "Kerupuk", "Buah Potong", "Air Mineral"],
      },
    ],
  },
  {
    price: "Rp 30.000",
    packages: [
      {
        label: "Paket A",
        items: ["Nasi", "Lele Goreng", "Oseng Kacang Panjang", "Tempe Bacem", "Sambal", "Kerupuk", "Buah Potong", "Air Mineral"],
      },
      {
        label: "Paket B",
        items: ["Nasi", "Nila Goreng", "Orek Tempe Lombok Ijo", "Tahu Goreng", "Sambal", "Kerupuk", "Buah Potong", "Air Mineral"],
      },
      {
        label: "Paket C",
        items: ["Nasi", "Ayam Crispy", "Oseng Sawi", "Tempe Mendoan", "Sambal", "Kerupuk", "Buah Potong", "Air Mineral"],
      },
    ],
  },
  {
    price: "Rp 35.000",
    packages: [
      {
        label: "Paket A",
        items: ["Nasi", "Ayam Woku", "Bakmi Goreng", "Bakwan Jagung", "Sambal", "Kerupuk", "Buah Potong", "Air Mineral"],
      },
      {
        label: "Paket B",
        items: ["Nasi", "Nila Bakar", "Tahu Balado", "Bakmi Goreng", "Sambal", "Kerupuk", "Buah Potong", "Air Mineral"],
      },
      {
        label: "Paket C",
        items: ["Nasi", "Bistik Ayam", "Oseng Kacang Panjang", "Bakwan Jagung", "Sambal", "Kerupuk", "Buah Potong", "Air Mineral"],
      },
    ],
  },
  {
    price: "Rp 40.000",
    packages: [
      {
        label: "Paket A",
        items: ["Nasi", "Rendang Sapi", "Telur Bali", "Bakmi Goreng", "Sambal", "Kerupuk", "Buah Potong", "Air Mineral"],
      },
      {
        label: "Paket B",
        items: ["Nasi", "Gurame Pedas Kemangi", "Telur Semur", "Oseng Sawi", "Sambal", "Kerupuk", "Buah Potong", "Air Mineral"],
      },
      {
        label: "Paket C",
        items: ["Nasi", "Gudeg Jogja", "Telur Bacem", "Krecek Tempe", "Tahu Areh", "Kerupuk", "Buah Potong", "Air Mineral"],
      },
    ],
  },
];

// Paket Ber 5: setiap paket (A/B/C/D) punya harga dan isi menu sendiri.
export const groupPackages5 = [
  {
    label: "A",
    price: "Rp 520.000",
    items: ["Nasi", "Gurame Goreng / Bakar", "Pepes Nila", "Capcay Ayam", "Mendoan", "Sambal Terasi", "Buah", "Teh"],
  },
  {
    label: "B",
    price: "Rp 475.000",
    items: ["Nasi", "Gurame Bakar", "Ayam Goreng Laos", "Ca Kangkung", "Mendoan", "Sambal Terasi", "Buah", "Teh"],
  },
  {
    label: "C",
    price: "Rp 430.000",
    items: ["Nasi", "Pepes Nila", "Capcay Ayam", "Mendoan", "Sambal Terasi", "Buah", "Teh"],
  },
  {
    label: "D",
    price: "Rp 375.000",
    items: ["Nasi", "Lele Goreng", "Ca Tauge", "Mendoan", "Sambal Terasi", "Buah", "Teh"],
  },
];

// Paket Ber 10: setiap paket (A/B/C) punya harga dan isi menu sendiri.
export const groupPackages10 = [
  {
    label: "A",
    price: "Rp 750.000",
    items: ["Nasi", "Sop Gurame", "Gurame Goreng / Bakar", "Ayam Taliwang", "Udang Goreng", "Capcay Ayam", "Ca Kangkung", "Mendoan", "Sambal Terasi", "Buah", "Teh"],
  },
  {
    label: "B",
    price: "Rp 650.000",
    items: ["Nasi", "Gurame Bakar", "Ayam Laos", "Cumi", "Ca Tauge", "Ca Kangkung", "Sambal", "Buah", "Teh"],
  },
  {
    label: "C",
    price: "Rp 680.000",
    items: ["Nasi", "Lele 5", "Pepes Nila 5", "Ca Tauge", "Mendoan", "Jamur", "Sambal", "Buah", "Teh"],
  },
];

// Setiap tingkatan harga punya isi paket sendiri (tidak sama satu dengan yang lain).
// Untuk Rp 80.000 - Rp 100.000, menu hanya berupa satu paket tunggal (tanpa A/B/C).

export const buffetMenu = [
  {
    price: "Rp 25.000",
    packages: [
      {
        label: "Paket A",
        items: ["Nasi", "Ayam Goreng", "Sup Sayur", "Sambal", "Kerupuk", "Buah Potong", "Teh", "Air Mineral"],
      },
      {
        label: "Paket B",
        items: ["Nasi", "Ayam Semur", "Oseng Sawi Putih", "Sambal", "Kerupuk", "Buah Potong", "Teh", "Air Mineral"],
      },
      {
        label: "Paket C",
        items: ["Nasi", "Telur Ceplok", "Oseng Kacang Panjang", "Sambal", "Kerupuk", "Buah Potong", "Teh", "Air Mineral"],
      },
    ],
  },
  {
    price: "Rp 30.000",
    packages: [
      {
        label: "Paket A",
        items: ["Nasi", "Mangut Lele", "Oseng Kacang Panjang", "Sambal", "Kerupuk", "Buah Potong", "Teh", "Air Mineral"],
      },
      {
        label: "Paket B",
        items: ["Nasi", "Ayam Woku", "Bakmi Goreng", "Sambal", "Kerupuk", "Buah Potong", "Teh", "Air Mineral"],
      },
      {
        label: "Paket C",
        items: ["Nasi", "Ayam Crispy", "Oseng Kacang Panjang", "Sambal", "Kerupuk", "Buah Potong", "Teh", "Air Mineral"],
      },
    ],
  },
  {
    price: "Rp 35.000",
    packages: [
      {
        label: "Paket A",
        items: ["Nasi", "Sup Gambas", "Ayam Goreng Laos", "Tempe Mendoan", "Sambal", "Kerupuk", "Buah Potong", "Teh", "Air Mineral"],
      },
      {
        label: "Paket B",
        items: ["Nasi", "Lodeh", "Lele Goreng Kremes", "Tahu Bacem", "Sambal", "Kerupuk", "Buah Potong", "Teh", "Air Mineral"],
      },
      {
        label: "Paket C",
        items: ["Nasi", "Sayur Asem", "Ayam Bakar", "Tempe Mendoan", "Sambal", "Kerupuk", "Buah Potong", "Teh", "Air Mineral"],
      },
    ],
  },
  {
    price: "Rp 40.000",
    packages: [
      {
        label: "Paket A",
        items: ["Nasi", "Nila Goreng / Bakar", "Capcay Sayur", "Tempe Mendoan", "Sambal", "Kerupuk", "Buah Potong", "Teh", "Air Mineral"],
      },
      {
        label: "Paket B",
        items: ["Nasi", "Nila Goreng / Bakar", "Oseng Kacang Panjang", "Tempe Mendoan", "Sambal", "Kerupuk", "Buah Potong", "Teh", "Air Mineral"],
      },
      {
        label: "Paket C",
        items: ["Nasi", "Nila Goreng / Bakar", "Sayur Asem", "Tempe Mendoan", "Sambal", "Kerupuk", "Buah Potong", "Teh", "Air Mineral"],
      },
    ],
  },
  {
    price: "Rp 45.000",
    packages: [
      {
        label: "Paket A",
        items: ["Nasi", "Sup Gambas", "Nila Goreng / Bakar", "Bakmi Goreng", "Sambal", "Kerupuk", "Buah Potong", "Teh", "Air Mineral"],
      },
      {
        label: "Paket B",
        items: ["Nasi", "Gudeg", "Telur Bacem", "Sambal Krecek Tempe", "Tahu Areh", "Kerupuk", "Buah Potong", "Teh", "Air Mineral"],
      },
      {
        label: "Paket C",
        items: ["Nasi", "Sup Bakso", "Nila Goreng / Bakar", "Oseng Kacang Panjang", "Sambal", "Kerupuk", "Buah Potong", "Teh", "Air Mineral"],
      },
    ],
  },
  {
    price: "Rp 50.000",
    packages: [
      {
        label: "Paket A",
        items: ["Nasi", "Mangut Nila", "Capcay Sayur", "Tempe Goreng", "Tahu Goreng", "Sambal", "Kerupuk", "Buah Potong", "Teh", "Air Mineral"],
      },
      {
        label: "Paket B",
        items: ["Nasi", "Nila Bakar", "Sup Sayur", "Telur Ceplok", "Tempe Mendoan", "Sambal", "Kerupuk", "Buah Potong", "Teh", "Air Mineral"],
      },
      {
        label: "Paket C",
        items: ["Nasi", "Ayam Goreng", "Sayur Asem", "Telur Semur", "Tempe Mendoan", "Sambal", "Kerupuk", "Buah Potong", "Teh", "Air Mineral"],
      },
    ],
  },
  {
    price: "Rp 60.000",
    packages: [
      {
        label: "Paket A",
        items: ["Nasi", "Rendang Sapi", "Sayur Asem", "Bakwan Jagung", "Sambal", "Kerupuk", "Buah Potong", "Teh", "Air Mineral"],
      },
      {
        label: "Paket B",
        items: ["Nasi", "Gurame Cabe Garam", "Lodeh", "Tempe Bacem", "Sambal", "Kerupuk", "Buah Potong", "Teh", "Air Mineral"],
      },
      {
        label: "Paket C",
        items: ["Nasi", "Sapi Lada Hitam", "Sup Sosis", "Bakwan Jagung", "Sambal", "Kerupuk", "Buah Potong", "Teh", "Air Mineral"],
      },
    ],
  },
  {
    price: "Rp 70.000",
    packages: [
      {
        label: "Paket A",
        items: ["Nasi", "Sapi Lada Hitam", "Sup Bakso", "Capcay Sayur", "Bakwan Jagung", "Sambal", "Kerupuk", "Buah Potong", "Teh", "Air Mineral"],
      },
      {
        label: "Paket B",
        items: ["Nasi", "Sapi Lombok Ijo", "Sup Sayur", "Oseng Kacang Panjang", "Sambal", "Kerupuk", "Buah Potong", "Teh", "Air Mineral"],
      },
      {
        label: "Paket C",
        items: ["Nasi", "Gurame Pedas Kemangi", "Sayur Asem", "Oseng Tauge", "Bakwan Jagung", "Sambal", "Kerupuk", "Buah Potong", "Teh", "Air Mineral"],
      },
    ],
  },
  {
    price: "Rp 80.000",
    items: ["Nasi", "Gurame Asam Manis", "Ayam Goreng", "Oseng Kacang Panjang", "Tempe Mendoan", "Sambal", "Kerupuk", "Buah Potong", "Teh", "Air Mineral", "Es Degan"],
  },
  {
    price: "Rp 90.000",
    items: ["Nasi", "Sapi Lada Hitam", "Ayam Crispy", "Lodeh Ndeso", "Bakwan Jagung", "Sambal", "Kerupuk", "Buah Potong", "Teh", "Air Mineral", "Es Degan"],
  },
  {
    price: "Rp 100.000",
    items: ["Nasi", "Rendang Sapi", "Ayam Goreng Laos", "Capcay Sayur", "Sayur Asem", "Tahu Goreng", "Sambal", "Kerupuk", "Buah Potong", "Teh", "Air Mineral", "Es Degan"],
  },
];

export const specialMenu = [
  {
    name: "Pepes Jamur",
    price: "Rp 20.000",
    items: ["Nasi", "Pepes Jamur", "Timun", "Buah Potong", "Teh", "Air Mineral"],
  },
  {
    name: "Sate Jamur",
    price: "Rp 25.000",
    items: ["Nasi", "Sate Jamur 4 Tusuk", "Sambal Tjap Tjip Tjup", "Kerupuk", "Buah Potong", "Teh", "Air Mineral"],
  },
  {
    name: "Sate Ayam Tjap Tjip Tjup",
    price: "Rp 38.000",
    items: ["Nasi", "Sate Ayam 4 Tusuk", "Sambal Tjap Tjip Tjup", "Kerupuk", "Buah Potong", "Teh", "Air Mineral"],
  },
];