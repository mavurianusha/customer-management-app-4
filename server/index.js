// server.js
const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// In-memory "database"
let customers = [
  { id: 1, name: "Alice Johnson", email: "alice@example.com", company: "ABC Corp" },
  { id: 2, name: "Bob Smith", email: "bob@example.com", company: "XYZ Ltd" },
];

// Routes

// Get all customers
app.get("/api/customers", (req, res) => {
  res.json(customers);
});

// Get customer by ID
app.get("/api/customers/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const customer = customers.find((c) => c.id === id);
  if (customer) {
    res.json(customer);
  } else {
    res.status(404).json({ message: "Customer not found" });
  }
});

// Add new customer
app.post("/api/customers", (req, res) => {
  const { name, email, company } = req.body;
  const newCustomer = {
    id: customers.length > 0 ? customers[customers.length - 1].id + 1 : 1,
    name,
    email,
    company,
  };
  customers.push(newCustomer);
  res.status(201).json(newCustomer);
});

// Update customer
app.put("/api/customers/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const { name, email, company } = req.body;
  const index = customers.findIndex((c) => c.id === id);

  if (index !== -1) {
    customers[index] = { id, name, email, company };
    res.json(customers[index]);
  } else {
    res.status(404).json({ message: "Customer not found" });
  }
});

// Delete customer
app.delete("/api/customers/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = customers.findIndex((c) => c.id === id);

  if (index !== -1) {
    const deleted = customers.splice(index, 1);
    res.json(deleted[0]);
  } else {
    res.status(404).json({ message: "Customer not found" });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
