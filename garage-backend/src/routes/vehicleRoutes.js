const express = require('express');
const router = express.Router();

const auth = require('../middleware/authMiddleware');
const role = require('../middleware/roleMiddleware');

const {
  createVehicle,
  getVehicles,
  getVehiclesByCustomer,
  deleteVehicle
} = require('../controllers/vehicleController');

router.use(auth);

// admin only
router.post('/', role('admin'), createVehicle);
router.delete('/:id', role('admin'), deleteVehicle);

// admin + mechanic
router.get('/', role('admin', 'mechanic'), getVehicles);
router.get('/customer/:customerId', role('admin', 'mechanic'), getVehiclesByCustomer);

module.exports = router;
