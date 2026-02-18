const Trainer = require('../models/Trainer');

exports.createTrainer = async (req, res) => {
  try {
    const { firstName, lastName, email, phone, specialization, gym, fee } = req.body;

    const trainer = new Trainer({
      firstName,
      lastName,
      email,
      phone,
      specialization,
      gym,
      fee,
    });

    await trainer.save();
    await trainer.populate('gym');

    res.status(201).json(trainer);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getTrainers = async (req, res) => {
  try {
    const trainers = await Trainer.find().populate('gym');
    res.json(trainers);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getTrainer = async (req, res) => {
  try {
    const trainer = await Trainer.findById(req.params.id).populate('gym');
    if (!trainer) {
      return res.status(404).json({ message: 'Trainer not found' });
    }
    res.json(trainer);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.updateTrainer = async (req, res) => {
  try {
    const { firstName, lastName, email, phone, specialization, fee, status } = req.body;

    let trainer = await Trainer.findById(req.params.id);
    if (!trainer) {
      return res.status(404).json({ message: 'Trainer not found' });
    }

    trainer.firstName = firstName || trainer.firstName;
    trainer.lastName = lastName || trainer.lastName;
    trainer.email = email || trainer.email;
    trainer.phone = phone || trainer.phone;
    trainer.specialization = specialization || trainer.specialization;
    trainer.fee = fee || trainer.fee;
    trainer.status = status || trainer.status;

    await trainer.save();
    await trainer.populate('gym');

    res.json(trainer);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.deleteTrainer = async (req, res) => {
  try {
    const trainer = await Trainer.findByIdAndDelete(req.params.id);
    if (!trainer) {
      return res.status(404).json({ message: 'Trainer not found' });
    }
    res.json({ message: 'Trainer deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.searchTrainers = async (req, res) => {
  try {
    const { search } = req.query;
    const trainers = await Trainer.find({
      $or: [
        { firstName: { $regex: search, $options: 'i' } },
        { lastName: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
        { specialization: { $regex: search, $options: 'i' } },
      ],
    }).populate('gym');

    res.json(trainers);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};
