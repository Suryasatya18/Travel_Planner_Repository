require("../01_database_connection/db");
const Flight = require("../02_models/Flight");

const flights = [];
for (let i = 1; i <= 10; i++) {
  flights.push({
    flight_id: "FL" + i,
    airline: "IndiGo",
    departure_city: "Hyderabad",
    arrival_city: "Delhi",
    base_price: 2500,
    current_price: 2500
  });
}
Flight.insertMany(flights).then(() => {
  console.log("Flights seeded");
  process.exit();
});