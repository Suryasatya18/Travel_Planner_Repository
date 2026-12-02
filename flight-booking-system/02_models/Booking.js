const mongoose = require("mongoose");
const bookingSchema = new mongoose.Schema({
  passengerName: String,
  flight_id: String,
  airline: String,
  route: String,
  pricePaid: Number,
  bookingTime: Date,
  pnr: String
});
module.exports = mongoose.model("Booking", bookingSchema);