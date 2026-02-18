const Payment = require('../models/Payment');

exports.createPayment = async (req, res) => {
  try {
    const { member, gym, amount, month, year } = req.body;

    const payment = new Payment({
      member,
      gym,
      amount,
      month,
      year,
    });

    await payment.save();
    await payment.populate(['member', 'gym']);

    res.status(201).json(payment);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getPayments = async (req, res) => {
  try {
    const payments = await Payment.find().populate(['member', 'gym']);
    res.json(payments);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getPayment = async (req, res) => {
  try {
    const payment = await Payment.findById(req.params.id).populate(['member', 'gym']);
    if (!payment) {
      return res.status(404).json({ message: 'Payment not found' });
    }
    res.json(payment);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.updatePayment = async (req, res) => {
  try {
    const { amount, month, year, status } = req.body;

    let payment = await Payment.findById(req.params.id);
    if (!payment) {
      return res.status(404).json({ message: 'Payment not found' });
    }

    payment.amount = amount || payment.amount;
    payment.month = month || payment.month;
    payment.year = year || payment.year;
    payment.status = status || payment.status;

    await payment.save();
    await payment.populate(['member', 'gym']);

    res.json(payment);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.deletePayment = async (req, res) => {
  try {
    const payment = await Payment.findByIdAndDelete(req.params.id);
    if (!payment) {
      return res.status(404).json({ message: 'Payment not found' });
    }
    res.json({ message: 'Payment deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.searchPayments = async (req, res) => {
  try {
    const { search } = req.query;
    const payments = await Payment.find({
      $or: [
        { month: { $regex: search, $options: 'i' } },
        { status: { $regex: search, $options: 'i' } },
      ],
    }).populate(['member', 'gym']);

    res.json(payments);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};
