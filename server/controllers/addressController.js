// server/controllers/addressController.js
const Address = require("../models/addressModel");

const updateAddress = async (req, res, next) => {
  try {
    const id = parseInt(req.params.id);
    const existing = await Address.findById(id);
    if (!existing) return res.status(404).json({ message: "Address not found" });

    const { address_details, city, state, pin_code } = req.body;
    if (!address_details || !city || !state || !pin_code) {
      return res.status(400).json({ message: "address_details, city, state, pin_code are required" });
    }

    const changes = await Address.update(id, { address_details, city, state, pin_code });
    res.json({ updated: changes });
  } catch (err) {
    next(err);
  }
};

const deleteAddress = async (req, res, next) => {
  try {
    const id = parseInt(req.params.id);
    const existing = await Address.findById(id);
    if (!existing) return res.status(404).json({ message: "Address not found" });

    const changes = await Address.remove(id);
    res.json({ deleted: changes });
  } catch (err) {
    next(err);
  }
};

module.exports = { updateAddress, deleteAddress };
