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
    name: "Ayam Kampung Goreng",
    description:
      "Unggas bumbu kuning yang digoreng garing, disajikan bersama lalapan segar.",
    image: menu2.src,
    fav: true,
    price: null, // Tidak ada nama persis di menu. Kandidat: "Ayam Negeri Goreng" (45K) atau "Ayam Taliwang Personal" (50K)
  },
  {
    name: "Mangut Lele",
    description:
      "Ikan lele goreng yang dimasak dalam kuah santan pedas gurih khas Jawa.",
    image: menu3.src,
    fav: true,
    price: 52000, // "Mangut Lele" - cocok persis di foto & menu
  },
  {
    name: "Nasi Goreng Kampung",
    description:
      "Nasi yang ditumis dengan bumbu halus (bawang dan cabai) serta campuran telur, disajikan bersama taburan bawang goreng, kerupuk, dan lalapan segar.",
    image: menu8.src,
    fav: false,
    price: null, // Tidak ditemukan di menu
  },
  {
    name: "Mie Goreng Jawa",
    description:
      "Mie kuning tumis dengan campuran sayuran, potongan tahu, dan bumbu manis gurih khas Jawa.",
    image: menu14.src,
    fav: false,
    price: null, // Tidak ditemukan di menu
  },
  {
    name: "Capcay Kuah",
    description:
      "Tumisan aneka sayuran seperti wortel, kubis, dan sawi putih dengan kuah gurih beraroma bawang.",
    image: menu15.src,
    fav: false,
    price: 36000, // "Capcay Ayam" - terlihat ada isian ayam di foto
  },
  {
    name: "Nasi Goreng",
    description:
      "Nasi yang ditumis dengan bumbu gurih, campuran telur, dan irisan sayuran.",
    image: menu16.src,
    fav: false,
    price: null, // Ambigu, ada beberapa varian Nasi Goreng di menu dengan harga berbeda
  },
  {
    name: "Capcay Kuah Seafood",
    description:
      "Tumisan sayuran campur dan udang yang disajikan panas-panas dengan kuah kental kaya rasa.",
    image: menu18.src,
    fav: false,
    price: 48000, // "Capcay Seafood" - cocok persis (ada udang)
  },
  {
    name: "Ayam Bakar",
    description:
      "Nasi yang ditumis dengan bumbu halus (bawang dan cabai) serta campuran telur, disajikan bersama taburan bawang goreng, kerupuk, dan lalapan segar.",
    image: menu19.src,
    fav: false,
    price: 48000, // "Ayam Negeri Bakar" - cocok kuat dengan foto ayam bakar utuh
  },
  {
    name: "Soto Daging / Empal Gentong",
    description:
      "Daging sapi dalam kuah santan kaya rempah, disajikan bersama emping renyah, sambal, dan kecap.",
    image: menu20.src,
    fav: false,
    price: 75000, // "Soto Tangkar" - penyajian sambal, kecap, emping khas
  },
  {
    name: "Mie Goreng Sayur",
    description:
      "Mie kuning yang ditumis simpel bersama sawi hijau dan kubis.",
    image: menu22.src,
    fav: false,
    price: null, // Tidak ditemukan di menu
  },
  {
    name: "Spaghetti Carbonara",
    description:
      "Pasta spaghetti dengan saus krim gurih, disajikan dengan taburan keju parut dan lada hitam.",
    image: menu25.src,
    fav: false,
    price: 57000, // "Carbonara" - cocok persis
  },
  {
    name: "Iga Bakar Madu",
    description:
      "Iga sapi panggang berbalut saus madu manis gurih dengan taburan wijen, disajikan bersama sup kaldu bening beraroma daun bawang.",
    image: menu26.src,
    fav: false,
    price: 78000, // "Iga Bakar" - cocok kuat, sup bening di foto sesuai deskripsi menu
  },
  {
    name: "Purple Sweet Latte",
    description:
      "Minuman susu berwarna ungu lembut dengan latte art di atasnya, cocok dinikmati hangat maupun dingin.",
    image: menu28.src,
    fav: false,
    price: 28000, // "Taro Latte" - warna & tekstur latte art cocok
  },
  {
    name: "Bubur Ayam",
    description:
      "Bubur nasi lembut dengan suwiran ayam, irisan daun bawang, dan taburan bawang goreng renyah.",
    image: menu30.src,
    fav: false,
    price: null, // Tidak ditemukan di menu
  },
  {
    name: "Kentang Goreng",
    description:
      "Kentang goreng renyah keemasan, disajikan bersama saus sambal pedas ekstra.",
    image: menu36.src,
    fav: false,
    price: 23000, // "Kentang Goreng" - cocok persis
  },
  {
    name: "Cah Kangkung",
    description:
      "Kangkung segar yang ditumis dengan bawang putih dan cabai merah, gurih dengan sedikit rasa pedas.",
    image: menu39.src,
    fav: false,
    price: 22000, // "Ca Kangkung" - cocok persis
  },
  {
    name: "Ikan Asam Manis",
    description:
      "Potongan ikan goreng renyah berbalut saus asam manis, disajikan dengan irisan mentimun, tomat, dan perasan lemon segar.",
    image: menu40.src,
    fav: false,
    price: 168000, // "Gurame Asam Manis" - fillet besar dengan saus asam manis & lemon
  },
  {
    name: "Ayam Crispy",
    description:
      "Potongan ayam goreng tepung yang renyah di luar dan juicy di dalam, cocok disantap bersama saus sambal tomat.",
    image: menu42.src,
    fav: false,
    price: null, // Tidak ditemukan di menu, bentuk pada foto kurang jelas
  },
  {
    name: "Nasi Goreng Kambing",
    description:
      "Nasi goreng dengan campuran daging, disajikan bersama kerupuk, tomat, dan mentimun segar.",
    image: menu43.src,
    fav: false,
    price: null, // Tidak ditemukan di menu (tidak ada varian kambing)
  },
  {
    name: "Sayap Ayam Bakar",
    description:
      "Sayap ayam panggang berbalut saus barbeku manis pedas, disajikan bersama lalapan segar.",
    image: menu48.src,
    fav: false,
    price: null, // Tidak ada nama "Sayap" spesifik di menu
  },
  {
    name: "Sup Pedas Seafood",
    description:
      "Kuah pedas kaya rempah dengan bakso ikan, jamur, dan tomat segar, cocok untuk penggemar rasa hangat menggigit.",
    image: menu49.src,
    fav: false,
    price: 53000, // "Tomyum Seafood" - cocok kuat, kuah pedas + isian seafood
  },
  {
    name: "Tahu Goreng Sambal Kecap",
    description:
      "Tahu goreng berbalut tepung renyah, disajikan bersama sambal kecap pedas dengan potongan bawang dan cabai rawit.",
    image: menu50.src,
    fav: false,
    price: null, // Tidak ditemukan di menu
  },
  {
    name: "Ikan Fillet Asam Manis",
    description:
      "Fillet ikan goreng disiram saus asam manis dengan potongan paprika dan bawang bombay, ditaburi wijen.",
    image: menu51.src,
    fav: false,
    price: null, // Foto menunjukkan ikan utuh (bukan fillet), tidak ada kandidat pasti berbeda dari menu40
  },
  {
    name: "Gurame Goreng Crispy",
    description:
      "Ikan gurame utuh yang digoreng garing renyah, disajikan bersama irisan mentimun dan tomat segar.",
    image: menu52.src,
    fav: false,
    price: 136000, // "Gurame Goreng" - cocok persis, gurame utuh digoreng garing
  },
  {
    name: "Frapucino Oreo",
    description:
      "Minuman coklat dingin creamy bertekstur lembut, disajikan dengan satu scoop es krim vanila dan siraman saus coklat di atasnya.",
    image: menu32.src,
    fav: false,
    price: 30000, // "Frapucino Oreo"
  },
  {
    name: "Wedang Sereh Lemon",
    description:
      "Minuman hangat berwarna kuning keemasan beraroma sereh segar, disajikan panas dengan irisan lemon di dalamnya.",
    image: menu38.src,
    fav: false,
    price: 20000, // "Wedang Sereh Lemon"
  },
  {
    name: "Wedang Uwuh",
    description:
      "Minuman rempah tradisional berwarna merah pekat yang disajikan hangat, dengan aroma rempah yang khas dan menghangatkan.",
    image: menu44.src,
    fav: false,
    price: 22000, // "Wedang Uwuh"
  },
  {
    name: "Kopi Susu Panas",
    description:
      "Kopi susu hangat dengan lapisan foam lembut di atasnya, disajikan bersama sachet gula aren pendamping.",
    image: menu45.src,
    fav: false,
    price: 23000, // "Kopi Susu Panas"
  },
  {
    name: "Es Kopi Susu",
    description:
      "Kopi susu dingin dengan lapisan foam creamy di atasnya, disajikan segar dengan sedotan.",
    image: menu47.src,
    fav: false,
    price: 25000, // "Es Kopi Susu"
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

export const packagePrices = [
  "Rp 27.000",
  "Rp 30.000",
  "Rp 35.000",
  "Rp 40.000",
];
export const buffetPrices = [
  "Rp 25.000",
  "Rp 40.000",
  "Rp 55.000",
  "Rp 75.000",
  "Rp 100.000",
];
export const packageSets = [
  {
    label: "Paket A",
    items: ["Nasi", "Ayam Goreng", "Capcay Sayur", "Sambal", "Kerupuk"],
  },
  {
    label: "Paket B",
    items: ["Nasi", "Ayam Bakar", "Tumis Buncis", "Sambal", "Buah Potong"],
  },
  {
    label: "Paket C",
    items: ["Nasi", "Ikan Goreng", "Mie Goreng", "Sambal", "Air Mineral"],
  },
];
