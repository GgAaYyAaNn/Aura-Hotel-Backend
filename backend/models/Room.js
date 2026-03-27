import mongoose from 'mongoose';

const roomSchema = mongoose.Schema(
  {
    name: { type: String, required: true },
    location: { type: String, required: true },
    image: { type: String, required: true },
    images: [{ type: String }],
    description: { type: String, required: true },
    pricePerNight: { type: Number, required: true },
    rating: { type: Number, required: true, default: 4.5 },
    reviews: { type: Number, required: true, default: 0 },
    type: { type: String, required: true, default: 'Room' },
    address: { type: String },
    facilities: [{ type: String }],
    category: { type: String, required: true, default: 'Luxury' },
  },
  {
    timestamps: true,
  }
);

const Room = mongoose.model('Room', roomSchema);

export default Room;
