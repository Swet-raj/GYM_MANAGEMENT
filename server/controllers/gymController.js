const Gym = require('../models/Gym');

exports.createGym = async (req, res) => {
  try {
    const { name, location, phone, email, address, manager } = req.body;

    const gym = new Gym({ name, location, phone, email, address, manager });
    await gym.save();

    res.status(201).json(gym);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getGyms = async (req, res) => {
  try {
    const gyms = await Gym.find();
    res.json(gyms);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getGym = async (req, res) => {
  try {
    const gym = await Gym.findById(req.params.id);
    if (!gym) {
      return res.status(404).json({ message: 'Gym not found' });
    }
    res.json(gym);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.updateGym = async (req, res) => {
  try {
    const { name, location, phone, email, address, manager } = req.body;

    let gym = await Gym.findById(req.params.id);
    if (!gym) {
      return res.status(404).json({ message: 'Gym not found' });
    }

    gym.name = name || gym.name;
    gym.location = location || gym.location;
    gym.phone = phone || gym.phone;
    gym.email = email || gym.email;
    gym.address = address || gym.address;
    gym.manager = manager || gym.manager;

    await gym.save();
    res.json(gym);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.deleteGym = async (req, res) => {
  try {
    const gym = await Gym.findByIdAndDelete(req.params.id);
    if (!gym) {
      return res.status(404).json({ message: 'Gym not found' });
    }
    res.json({ message: 'Gym deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};
