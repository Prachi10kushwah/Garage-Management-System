const express = require('express');
const router = express.Router();

const auth = require('../middleware/authMiddleware');
const role = require('../middleware/roleMiddleware');

const {
  createServiceRequest,
  getServiceRequests,
  getServicesByCustomer,
  updateServiceStatus
} = require('../controllers/serviceRequestController');

router.use(auth);

// admin only
router.post('/', role('admin'), createServiceRequest);

// admin + mechanic
router.get('/', role('admin', 'mechanic'), getServiceRequests);
router.get('/customer/:customerId', role('admin', 'mechanic'), getServicesByCustomer);

// mechanic only
router.put('/:id', role('mechanic'), updateServiceStatus);

module.exports = router;
