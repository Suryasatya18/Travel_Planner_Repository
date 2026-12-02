const PDFDocument = require("pdfkit");
const fs = require("fs");

module.exports = booking => {
  const doc = new PDFDocument();
  doc.pipe(fs.createWriteStream(`ticket_${booking.pnr}.pdf`));
  doc.text("Flight Ticket");
  doc.text(`Passenger: ${booking.passengerName}`);
  doc.text(`Flight: ${booking.flight_id}`);
  doc.text(`Route: ${booking.route}`);
  doc.text(`Paid: ₹${booking.pricePaid}`);
  doc.text(`PNR: ${booking.pnr}`);
  doc.end();
};