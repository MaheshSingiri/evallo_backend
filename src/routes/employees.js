const express = require('express');
const router = express.Router();
const controller = require('../controllers/employeeController');
const { authMiddleware } = require('../middlewares/authMiddleware');

router.use(authMiddleware);
router.get('/', controller.listEmployees);
router.post('/', controller.createEmployee);
router.delete('/:id', controller.deleteEmployee);   // <-- add this

module.exports = router;
