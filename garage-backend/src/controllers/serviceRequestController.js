const ServiceRequest = require('../models/ServiceRequest');

// CREATE service request
exports.createServiceRequest = async (req, res) => {
  try {
    const service = await ServiceRequest.create(req.body);
    res.status(201).json(service);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// GET all service requests
exports.getServiceRequests = async (req, res) => {
  const services = await ServiceRequest.find()
    .populate('customer')
    .populate('vehicle')
    .populate('assignedMechanic', 'username email');

  res.json(services);
};

// GET service requests by customer
exports.getServicesByCustomer = async (req, res) => {
  const services = await ServiceRequest.find({
    customer: req.params.customerId
  }).populate('vehicle');

  res.json(services);
};

// UPDATE service status
exports.updateServiceStatus = async (req, res) => {
  const service = await ServiceRequest.findById(req.params.id);

  if (!service) {
    return res.status(404).json({ message: 'Service request not found' });
  }

  service.status = req.body.status || service.status;
  service.actualCost = req.body.actualCost || service.actualCost;

  const updatedService = await service.save();
  res.json(updatedService);
};
