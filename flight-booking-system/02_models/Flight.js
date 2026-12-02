const mongoose = require("mongoose");
const flightSchema = new mongoose.Schema({
  flight_id: String,
  airline: String,
  departure_city: String,
  arrival_city: String,
  base_price: Number,
  current_price: Number,
  attempts: { type: Number, default: 0 },
  lastAttempt: Date
});
module.exports = mongoose.model("Flight", flightSchema);