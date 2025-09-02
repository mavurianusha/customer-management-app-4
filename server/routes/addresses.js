// server/routes/addresses.js
const express = require("express");
const router = express.Router();
const addressController = require("../controllers/addressController");

// Update address: PUT /api/addresses/:id
router.put("/:id", addressController.updateAddress);

// Delete address: DELETE /api/addresses/:id
router.delete("/:id", addressController.deleteAddress);

module.exports = router;
