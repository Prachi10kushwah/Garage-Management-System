const Customer = require('../models/Customer');

// Create
exports.createCustomer = async (req, res) => {
  const customer = await Customer.create(req.body);
  res.status(201).json(customer);
};

// Get all
exports.getCustomers = async (req, res) => {
  const customers = await Customer.find();
  res.json(customers);
};

// Delete
exports.deleteCustomer = async (req, res) => {
  await Customer.findByIdAndDelete(req.params.id);
  res.json({ message: 'Customer deleted' });
};
