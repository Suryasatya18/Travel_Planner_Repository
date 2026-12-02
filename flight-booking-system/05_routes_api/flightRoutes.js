const express = require("express");
const router = express.Router();
const Flight = require("../02_models/Flight");
const Booking = require("../02_models/Booking");
const wallet = require("../04_business_logic/wallet");
const generatePDF = require("../04_business_logic/generatePDF");

router.get("/flights", async (req, res) => {
  res.json(await Flight.find().limit(10));
});

router.post("/book/:id", async (req, res) => {
  const flight = await Flight.findById(req.params.id);
  if (!wallet.deduct(flight.current_price)) {
    return res.status(400).json({ message: "Insufficient balance" });
  }
  const booking = await Booking.create({
    passengerName: req.body.name,
    flight_id: flight.flight_id,
    airline: flight.airline,
    route: `${flight.departure_city} → ${flight.arrival_city}`,
    pricePaid: flight.current_price,
    bookingTime: new Date(),
    pnr: "PNR" + Math.floor(Math.random() * 100000)
  });
  generatePDF(booking);
  res.json(booking);
});

router.get("/history", async (req, res) => {
  res.json(await Booking.find());
});

module.exports = router;