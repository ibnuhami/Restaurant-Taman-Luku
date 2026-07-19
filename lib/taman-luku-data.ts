export const images = {
  heroFood: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1600&q=85',
  dining: 'https://images.unsplash.com/photo-1516211697506-8360dbcfe9a4?auto=format&fit=crop&w=1800&q=85',
  interior: 'https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?auto=format&fit=crop&w=1400&q=85',
  chef: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=1200&q=85',
  kitchen: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1800&q=85',
  bar: 'https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?auto=format&fit=crop&w=1400&q=85',
  garden: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1400&q=85',
  plate1: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1000&q=85',
  plate2: 'https://images.unsplash.com/photo-1565299507177-b0ac66763828?auto=format&fit=crop&w=1000&q=85',
  plate3: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=1000&q=85',
  plate4: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1000&q=85',
  event: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1400&q=85',
}

export const dishes = [
  { name: 'Daging Asap Kemangi', description: 'Tenderloin panggang, jus rempah gelap, minyak kemangi, dan garam laut.', price: 'Rp 185K', image: images.heroFood },
  { name: 'Ikan Bakar Daun Jeruk', description: 'Ikan laut harian dengan beurre blanc serai, sayur panggang, dan sambal hijau.', price: 'Rp 165K', image: images.plate2 },
  { name: 'Sayur Panggang Taman', description: 'Sayur musiman, krim kacang mete, minyak cabai kering, dan daun mikro.', price: 'Rp 125K', image: images.plate3 },
]

export const galleryItems = [
  { title: 'Suasana Malam', subtitle: 'Intimate Garden Seating', category: 'Suasana', image: images.garden, className: 'gallery-tall' },
  { title: 'Scallop Mutiara', subtitle: 'Signature Dish', category: 'Hidangan', image: images.plate1 },
  { title: 'Mixology Bar', subtitle: 'Crafted Beverages', category: 'Interior', image: images.bar },
  { title: 'Private Dining', subtitle: 'Exclusive Events', category: 'Acara', image: images.event },
  { title: 'Art of Plating', subtitle: 'Culinary Excellence', category: 'Hidangan', image: images.chef, className: 'gallery-tall' },
  { title: 'Wagyu Rimba', subtitle: 'Premium Selection', category: 'Hidangan', image: images.plate4 },
  { title: 'Ruang Rimba', subtitle: 'A Quiet Evening', category: 'Interior', image: images.interior },
  { title: 'Meja Perayaan', subtitle: 'Moments Together', category: 'Acara', image: images.dining },
]

export const packagePrices = ['Rp 27.000', 'Rp 30.000', 'Rp 35.000', 'Rp 40.000']
export const buffetPrices = ['Rp 25.000', 'Rp 40.000', 'Rp 55.000', 'Rp 75.000', 'Rp 100.000']
export const packageSets = [
  { label: 'Paket A', items: ['Nasi', 'Ayam Goreng', 'Capcay Sayur', 'Sambal', 'Kerupuk'] },
  { label: 'Paket B', items: ['Nasi', 'Ayam Bakar', 'Tumis Buncis', 'Sambal', 'Buah Potong'] },
  { label: 'Paket C', items: ['Nasi', 'Ikan Goreng', 'Mie Goreng', 'Sambal', 'Air Mineral'] },
]

export const alaCarte = [
  ['Mie Goreng Taman', 'Rp 52.000'], ['Gurame Bakar', 'Rp 95.000'], ['Iga Bakar Madu', 'Rp 125.000'], ['Sop Buntut Rempah', 'Rp 110.000'], ['Salad Daun Ginseng', 'Rp 45.000'], ['Ayam Bakar Hutan', 'Rp 78.000'], ['Cokelat Kemilau', 'Rp 55.000'], ['Wagyu Rimba', 'Rp 145.000'], ['Scallop Mutiara', 'Rp 85.000'],
]
