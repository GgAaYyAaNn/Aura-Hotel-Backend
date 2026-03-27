import Room from '../models/Room.js';

const MOCK_ROOMS = [
  {
    _id: "640f1a2b3c4d5e6f7a8b9c01",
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
    _id: "640f1a2b3c4d5e6f7a8b9c02",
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
    _id: "640f1a2b3c4d5e6f7a8b9c03",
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

let cache = {
  rooms: null,
  timestamp: 0
};
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

// @desc    Get all rooms
// @route   GET /api/rooms
// @access  Public
const getRooms = async (req, res) => {
  const { location, category, minPrice, maxPrice, rating } = req.query;
  let query = {};

  if (location) {
    query.$or = [
      { name: { $regex: location, $options: 'i' } },
      { location: { $regex: location, $options: 'i' } },
    ];
  }

  if (category && category !== 'All') {
    query.category = category;
  }

  if (minPrice || maxPrice) {
    query.pricePerNight = {};
    if (minPrice) query.pricePerNight.$gte = Number(minPrice);
    if (maxPrice) query.pricePerNight.$lte = Number(maxPrice);
  }

  if (rating) {
    query.rating = { $gte: Number(rating) };
  }

  const isFiltered = location || (category && category !== 'All') || minPrice || maxPrice || rating;

  // Use cache if not filtered and valid
  if (!isFiltered && cache.rooms && (Date.now() - cache.timestamp < CACHE_DURATION)) {
    return res.json(cache.rooms);
  }

  try {
    const rooms = await Room.find(query)
      .select('name location pricePerNight image category rating reviews')
      .lean();

    if (rooms && rooms.length > 0) {
      if (!isFiltered) {
        cache.rooms = rooms;
        cache.timestamp = Date.now();
      }
      res.json(rooms);
    } else {
      res.json(MOCK_ROOMS);
    }
  } catch (error) {
    res.json(MOCK_ROOMS);
  }
};

// @desc    Get room by ID
// @route   GET /api/rooms/:id
// @access  Public
const getRoomById = async (req, res) => {
  // Try to find in cache first
  if (cache.rooms) {
    const cachedRoom = cache.rooms.find(r => r._id.toString() === req.params.id);
    if (cachedRoom) return res.json(cachedRoom);
  }

  try {
    let room = await Room.findById(req.params.id).lean();

    if (!room) {
      room = MOCK_ROOMS.find(r => r._id === req.params.id);
    }

    if (room) {
      res.json(room);
    } else {
      res.status(404).json({ message: 'Room not found' });
    }
  } catch (error) {
    const room = MOCK_ROOMS.find(r => r._id === req.params.id);
    if (room) {
      res.json(room);
    } else {
      res.status(404).json({ message: 'Room not found or invalid ID format' });
    }
  }
};

// @desc    Create a room
// @route   POST /api/rooms
// @access  Private/Admin
const createRoom = async (req, res) => {
  const { name, location, image, pricePerNight, category, description } = req.body;

  const room = new Room({
    name,
    location,
    image,
    pricePerNight,
    category,
    description,
  });

  const createdRoom = await room.save();
  res.status(201).json(createdRoom);
};

// @desc    Update a room
// @route   PUT /api/rooms/:id
// @access  Private/Admin
const updateRoom = async (req, res) => {
  const room = await Room.findById(req.params.id);

  if (room) {
    room.name = req.body.name || room.name;
    room.location = req.body.location || room.location;
    room.image = req.body.image || room.image;
    room.pricePerNight = req.body.pricePerNight || room.pricePerNight;
    room.category = req.body.category || room.category;
    room.description = req.body.description || room.description;

    const updatedRoom = await room.save();
    res.json(updatedRoom);
  } else {
    res.status(404).json({ message: 'Room not found' });
  }
};

// @desc    Delete a room
// @route   DELETE /api/rooms/:id
// @access  Private/Admin
const deleteRoom = async (req, res) => {
  const room = await Room.findById(req.params.id);

  if (room) {
    await room.deleteOne();
    res.json({ message: 'Room removed' });
  } else {
    res.status(404).json({ message: 'Room not found' });
  }
};

const prewarmCache = async () => {
  try {
    const rooms = await Room.find({})
      .select('name location pricePerNight image category rating reviews images description')
      .lean();
    if (rooms && rooms.length > 0) {
      cache.rooms = rooms;
      cache.timestamp = Date.now();
      console.log('🚀 Cache pre-warmed with room data');
    }
  } catch (err) {
    console.error('Failed to pre-warm cache:', err.message);
  }
};

export { getRooms, getRoomById, createRoom, updateRoom, deleteRoom, prewarmCache };
