import express from 'express';
import {
  addBookingItems,
  getMyBookings,
  getBookings,
  updateBookingStatus,
} from '../controllers/bookingController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/').get(protect, admin, getBookings).post(protect, addBookingItems);
router.route('/mybookings').get(protect, getMyBookings);
router.route('/:id/status').put(protect, admin, updateBookingStatus);

export default router;
