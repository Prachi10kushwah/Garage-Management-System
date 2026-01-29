const express = require('express');
const router = express.Router();

const auth = require('../middleware/authMiddleware');
const role = require('../middleware/roleMiddleware');
const {
  createCustomer,
  getCustomers,
  deleteCustomer
} = require('../controllers/customerController');

router.use(auth);

// admin only
router.post('/', role('admin'), createCustomer);
router.get('/', role('admin'), getCustomers);
router.delete('/:id', role('admin'), deleteCustomer);

module.exports = router;
