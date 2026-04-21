import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Room from './models/Room.js';

dotenv.config();

const rooms = [
  {
    name: "Ocean View Suite",
    location: "Maldives",
    pricePerNight: 450,
    rating: 4.8,
    reviews: 124,
    type: "Suite",
    image: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800&q=80",
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80",
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80"
    ],
    description: "Experience unparalleled luxury in our Ocean View Suite. Wake up to the gentle sound of waves and breathtaking panoramic views of the crystal-clear waters. Includes premium amenities and 24/7 butler service.",
    category: "Luxury"
  },
  {
    name: "Deluxe Double Room",
    location: "Bali, Indonesia",
    pricePerNight: 320,
    rating: 4.6,
    reviews: 203,
    type: "Room",
    image: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=800&q=80",
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80",
      "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=800&q=80"
    ],
    description: "Our Deluxe Double Room offers a perfect blend of comfort and modern elegance. Featuring two plush double beds, a private balcony, and spa-inspired bathrooms for the ultimate relaxation.",
    category: "Boutique"
  },
  {
    name: "Presidential Villa",
    location: "Bora Bora",
    pricePerNight: 1200,
    rating: 4.9,
    reviews: 89,
    type: "Villa",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
      "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?w=800&q=80",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800&q=80"
    ],
    description: "The Presidential Villa is the pinnacle of exclusive travel. Enjoy an expansive private residence complete with its own infinity pool, private cinema, dedicated chef, and unmatched seclusion.",
    category: "Villa"
  }
];

const seedRooms = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected for seeding rooms...');

    await Room.deleteMany();
    await Room.insertMany(rooms);

    console.log('Rooms seeded successfully!');
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

seedRooms();
