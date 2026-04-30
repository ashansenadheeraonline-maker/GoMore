export interface Owner {
  id: string;
  name: string;
  rating: number;
  joinDate: string;
  verified: boolean;
  avatar: string;
}

export interface Vehicle {
  id: string;
  name: string;
  type: 'Car' | 'Van' | 'Tuk Tuk' | 'Bike';
  transmission: 'Automatic' | 'Manual';
  seats: number;
  pricePerDay: number;
  location: string;
  rating: number;
  reviews: number;
  images: string[];
  owner: Owner;
  features: string[];
  description: string;
}

export const DUMMY_VEHICLES: Vehicle[] = [
  {
    id: 'v1',
    name: 'Toyota Prius 2018',
    type: 'Car',
    transmission: 'Automatic',
    seats: 5,
    pricePerDay: 45,
    location: 'Colombo',
    rating: 4.8,
    reviews: 124,
    images: [
      'https://images.unsplash.com/photo-1590362891991-f776e747a588?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&q=80&w=1000',
    ],
    owner: {
      id: 'o1',
      name: 'Kamal Perera',
      rating: 4.9,
      joinDate: 'Jan 2023',
      verified: true,
      avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&q=80&w=200',
    },
    features: ['Air Conditioning', 'Hybrid', 'Bluetooth', 'Reverse Camera'],
    description: 'A very comfortable and fuel-efficient hybrid car, perfect for city driving in Colombo or longer trips down the coast. Well maintained and regularly serviced.',
  },
  {
    id: 'v2',
    name: 'Bajaj RE Tuk Tuk',
    type: 'Tuk Tuk',
    transmission: 'Manual',
    seats: 3,
    pricePerDay: 15,
    location: 'Galle',
    rating: 4.9,
    reviews: 89,
    images: [
      'https://images.unsplash.com/photo-1536411396596-afced9fa3bba?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1616869910543-98845e2eb2bd?auto=format&fit=crop&q=80&w=1000',
    ],
    owner: {
      id: 'o2',
      name: 'Sunil Silva',
      rating: 5.0,
      joinDate: 'Mar 2022',
      verified: true,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
    },
    features: ['Open Air', 'Luggage Rack', 'Rain Covers'],
    description: 'Experience Sri Lanka the authentic way! My tuk tuk is in excellent condition and comes with a bluetooth speaker and rain covers. I can also provide a quick driving lesson if needed.',
  },
  {
    id: 'v3',
    name: 'Nissan Caravan',
    type: 'Van',
    transmission: 'Automatic',
    seats: 12,
    pricePerDay: 80,
    location: 'Kandy',
    rating: 4.6,
    reviews: 45,
    images: [
      'https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&q=80&w=1000',
    ],
    owner: {
      id: 'o3',
      name: 'Ajith Fernando',
      rating: 4.7,
      joinDate: 'Nov 2023',
      verified: true,
      avatar: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?auto=format&fit=crop&q=80&w=200',
    },
    features: ['Air Conditioning', 'Lots of Luggage Space', 'Diesel', 'Comfortable Seating'],
    description: 'Spacious and comfortable van ideal for large family trips or group tours. Very reliable for hill country driving.',
  },
  {
    id: 'v4',
    name: 'Honda CRF 250L',
    type: 'Bike',
    transmission: 'Manual',
    seats: 2,
    pricePerDay: 25,
    location: 'Ella',
    rating: 4.9,
    reviews: 210,
    images: [
      'https://images.unsplash.com/photo-1558981033-0f0309284409?auto=format&fit=crop&q=80&w=1000',
    ],
    owner: {
      id: 'o4',
      name: 'Nuwan Bandara',
      rating: 4.9,
      joinDate: 'May 2021',
      verified: true,
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200',
    },
    features: ['Off-road Capable', 'Helmet Included', 'Phone Mount'],
    description: 'The perfect companion for exploring the winding roads and tea estates of Ella. Well maintained dirt bike with excellent suspension.',
  },
  {
    id: 'v5',
    name: 'Honda Vezel RS',
    type: 'Car',
    transmission: 'Automatic',
    seats: 5,
    pricePerDay: 55,
    location: 'Negombo',
    rating: 4.7,
    reviews: 67,
    images: [
      'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80&w=1000',
    ],
    owner: {
      id: 'o5',
      name: 'Malangi Perera',
      rating: 4.8,
      joinDate: 'Feb 2024',
      verified: true,
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200',
    },
    features: ['Air Conditioning', 'Hybrid', 'Cruise Control', 'Leather Seats'],
    description: 'Premium compact SUV available right by the airport. Great for touring the entire island in comfort.',
  },
  {
    id: 'v6',
    name: 'Suzuki Alto',
    type: 'Car',
    transmission: 'Manual',
    seats: 4,
    pricePerDay: 20,
    location: 'Colombo',
    rating: 4.5,
    reviews: 156,
    images: [
      'https://images.unsplash.com/photo-1615887023516-9dcafcbbedc6?auto=format&fit=crop&q=80&w=1000',
    ],
    owner: {
      id: 'o6',
      name: 'Saman Kumara',
      rating: 4.6,
      joinDate: 'Oct 2022',
      verified: false,
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
    },
    features: ['Air Conditioning', 'Economical', 'Easy Parking'],
    description: 'Very affordable and extremely fuel efficient. Easy to park in tight Colombo spaces.',
  }
];
