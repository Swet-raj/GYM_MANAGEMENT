const Member = require('../models/Member');

exports.createMember = async (req, res) => {
  try {
    const { firstName, lastName, email, phone, address, dob, gym, membershipType } = req.body;

    const member = new Member({
      firstName,
      lastName,
      email,
      phone,
      address,
      dob,
      gym,
      membershipType,
    });

    await member.save();
    await member.populate('gym');

    res.status(201).json(member);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getMembers = async (req, res) => {
  try {
    const members = await Member.find().populate('gym');
    res.json(members);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getMember = async (req, res) => {
  try {
    const member = await Member.findById(req.params.id).populate('gym');
    if (!member) {
      return res.status(404).json({ message: 'Member not found' });
    }
    res.json(member);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.updateMember = async (req, res) => {
  try {
    const { firstName, lastName, email, phone, address, dob, membershipType, status } = req.body;

    let member = await Member.findById(req.params.id);
    if (!member) {
      return res.status(404).json({ message: 'Member not found' });
    }

    member.firstName = firstName || member.firstName;
    member.lastName = lastName || member.lastName;
    member.email = email || member.email;
    member.phone = phone || member.phone;
    member.address = address || member.address;
    member.dob = dob || member.dob;
    member.membershipType = membershipType || member.membershipType;
    member.status = status || member.status;

    await member.save();
    await member.populate('gym');

    res.json(member);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.deleteMember = async (req, res) => {
  try {
    const member = await Member.findByIdAndDelete(req.params.id);
    if (!member) {
      return res.status(404).json({ message: 'Member not found' });
    }
    res.json({ message: 'Member deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.searchMembers = async (req, res) => {
  try {
    const { search } = req.query;
    const members = await Member.find({
      $or: [
        { firstName: { $regex: search, $options: 'i' } },
        { lastName: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
      ],
    }).populate('gym');

    res.json(members);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};
