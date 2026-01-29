const Vehicle = require('../models/Vehicle');

// CREATE vehicle
exports.createVehicle = async (req, res) => {
  try {
    const vehicle = await Vehicle.create(req.body);
    res.status(201).json(vehicle);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// GET all vehicles
exports.getVehicles = async (req, res) => {
  const vehicles = await Vehicle.find().populate('customer');
  res.json(vehicles);
};

// GET vehicles by customer
exports.getVehiclesByCustomer = async (req, res) => {
  const vehicles = await Vehicle.find({
    customer: req.params.customerId
  });
  res.json(vehicles);
};

// DELETE vehicle
exports.deleteVehicle = async (req, res) => {
  await Vehicle.findByIdAndDelete(req.params.id);
  res.json({ message: 'Vehicle deleted' });
};
