const Transaction = require("../models/Transaction");

exports.fakePayment = async (req, res) => {
  const transaction = await Transaction.create({
    orderId: req.body.orderId,
    paymentId: "PAY_" + Date.now(),
    status: "SUCCESS",
  });

  res.json({ msg: "Payment Successful", transaction });
};