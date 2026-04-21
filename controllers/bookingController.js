import Booking from '../models/Booking.js';

// @desc    Create new booking
// @route   POST /api/bookings
// @access  Private
const addBookingItems = async (req, res) => {
  const { room, checkIn, checkOut, totalGuests, totalAmount } = req.body;

  if (!room || !checkIn || !checkOut || !totalAmount) {
    return res.status(400).json({ message: 'Missing booking details' });
  }

  const booking = new Booking({
    user: req.user._id,
    room,
    checkIn,
    checkOut,
    totalGuests,
    totalAmount,
  });

  const createdBooking = await booking.save();
  res.status(201).json(createdBooking);
};

// @desc    Get logged in user bookings
// @route   GET /api/bookings/mybookings
// @access  Private
const getMyBookings = async (req, res) => {
  const bookings = await Booking.find({ user: req.user._id }).populate('room', 'name image');
  res.json(bookings);
};

// @desc    Get all bookings
// @route   GET /api/bookings
// @access  Private/Admin
const getBookings = async (req, res) => {
  const bookings = await Booking.find({}).populate('user', 'id name email').populate('room', 'name');
  res.json(bookings);
};

// @desc    Update booking status
// @route   PUT /api/bookings/:id/status
// @access  Private/Admin
const updateBookingStatus = async (req, res) => {
  const booking = await Booking.findById(req.params.id);

  if (booking) {
    booking.status = req.body.status || booking.status;
    const updatedBooking = await booking.save();
    res.json(updatedBooking);
  } else {
    res.status(404).json({ message: 'Booking not found' });
  }
};

export { addBookingItems, getMyBookings, getBookings, updateBookingStatus };
