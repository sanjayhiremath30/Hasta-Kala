const User = require('../models/User');

// Get user profile
exports.getUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (user) {
      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        phone: user.phone,
        address: user.address,
        shopName: user.shopName
      });
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update user profile
exports.updateUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (user) {
      user.name = req.body.name || user.name;
      user.email = req.body.email || user.email;
      user.phone = req.body.phone || user.phone;
      user.address = req.body.address || user.address;
      
      if (req.body.password) {
        user.password = req.body.password;
      }

      if (user.role === 'admin') {
        user.shopName = req.body.shopName || user.shopName;
        user.shopBio = req.body.shopBio || user.shopBio;
        user.shopLocation = req.body.shopLocation || user.shopLocation;
        user.websiteLink = req.body.websiteLink || user.websiteLink;
        user.socialMediaLinks = req.body.socialMediaLinks || user.socialMediaLinks;
      }
      
      user.profilePhoto = req.body.profilePhoto || user.profilePhoto;

      const updatedUser = await user.save();
      res.json({
        _id: updatedUser._id,
        name: updatedUser.name,
        email: updatedUser.email,
        role: updatedUser.role,
        phone: updatedUser.phone,
        shopName: updatedUser.shopName,
        shopBio: updatedUser.shopBio,
        shopLocation: updatedUser.shopLocation,
        websiteLink: updatedUser.websiteLink,
        socialMediaLinks: updatedUser.socialMediaLinks,
        profilePhoto: updatedUser.profilePhoto,
        token: req.headers.authorization.split(' ')[1]
      });
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all users (Admin)
exports.getUsers = async (req, res) => {
  try {
    const users = await User.find({});
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
