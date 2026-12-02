const express = require("express");
const cors = require("cors");
require("../01_database_connection/db");

const app = express();
app.use(cors());
app.use(express.json());
app.use("/api", require("../05_routes_api/flightRoutes"));

app.listen(3000, () => console.log("Server running"));