const express = require('express');
const router = express.Router();
const controller = require('../controllers/teamController');
const { authMiddleware } = require('../middlewares/authMiddleware');

router.use(authMiddleware);
router.get('/', controller.listTeams);
router.post('/', controller.createTeam);
router.post('/:teamId/assign', controller.assignEmployee);

module.exports = router;
