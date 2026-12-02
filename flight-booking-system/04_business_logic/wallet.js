let walletBalance = 50000;
module.exports = {
  deduct(amount) {
    if (walletBalance < amount) return false;
    walletBalance -= amount;
    return true;
  }
};