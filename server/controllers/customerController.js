// server/controllers/customerController.js
const Customer = require("../models/customerModel");
const Address = require("../models/addressModel");

const getAllCustomers = async (req, res, next) => {
  try {
    const customers = await Customer.findAll();
    res.json(customers);
  } catch (err) {
    next(err);
  }
};

const getCustomerById = async (req, res, next) => {
  try {
    const id = parseInt(req.params.id);
    const customer = await Customer.findById(id);
    if (!customer) return res.status(404).json({ message: "Customer not found" });
    res.json(customer);
  } catch (err) {
    next(err);
  }
};

const createCustomer = async (req, res, next) => {
  try {
    const { first_name, last_name, phone_number } = req.body;
    if (!first_name || !last_name || !phone_number) {
      return res.status(400).json({ message: "first_name, last_name and phone_number are required" });
    }

    const created = await Customer.create({ first_name, last_name, phone_number });
    res.status(201).json(created);
  } catch (err) {
    // handle unique constraint on phone_number
    if (err && err.message && err.message.includes("UNIQUE constraint failed")) {
      return res.status(409).json({ message: "Phone number must be unique" });
    }
    next(err);
  }
};

const updateCustomer = async (req, res, next) => {
  try {
    const id = parseInt(req.params.id);
    const existing = await Customer.findById(id);
    if (!existing) return res.status(404).json({ message: "Customer not found" });

    const { first_name, last_name, phone_number } = req.body;
    if (!first_name || !last_name || !phone_number) {
      return res.status(400).json({ message: "first_name, last_name and phone_number are required" });
    }

    const changes = await Customer.update(id, { first_name, last_name, phone_number });
    res.json({ updated: changes });
  } catch (err) {
    if (err && err.message && err.message.includes("UNIQUE constraint failed")) {
      return res.status(409).json({ message: "Phone number must be unique" });
    }
    next(err);
  }
};

const deleteCustomer = async (req, res, next) => {
  try {
    const id = parseInt(req.params.id);
    const existing = await Customer.findById(id);
    if (!existing) return res.status(404).json({ message: "Customer not found" });

    const changes = await Customer.remove(id);
    res.json({ deleted: changes });
  } catch (err) {
    next(err);
  }
};

// Addresses related to a customer (nested endpoints)

// GET /api/customers/:id/addresses
const getCustomerAddresses = async (req, res, next) => {
  try {
    const customerId = parseInt(req.params.id);
    // ensure customer exists
    const c = await Customer.findById(customerId);
    if (!c) return res.status(404).json({ message: "Customer not found" });

    const addresses = await Address.findByCustomerId(customerId);
    res.json(addresses);
  } catch (err) {
    next(err);
  }
};

// POST /api/customers/:id/addresses
const addAddressForCustomer = async (req, res, next) => {
  try {
    const customerId = parseInt(req.params.id);
    const { address_details, city, state, pin_code } = req.body;

    if (!address_details || !city || !state || !pin_code) {
      return res.status(400).json({ message: "address_details, city, state, pin_code are required" });
    }

    // ensure customer exists
    const c = await Customer.findById(customerId);
    if (!c) return res.status(404).json({ message: "Customer not found" });

    const created = await Address.create(customerId, { address_details, city, state, pin_code });
    res.status(201).json(created);
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getAllCustomers,
  getCustomerById,
  createCustomer,
  updateCustomer,
  deleteCustomer,
  getCustomerAddresses,
  addAddressForCustomer,
};
