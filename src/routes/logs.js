const express = require('express');
const router = express.Router();
const Log = require('../models/log');
const { authMiddleware } = require('../middlewares/authMiddleware');

router.use(authMiddleware);

router.get('/', async (req, res) => {
  const logs = await Log.findAll({ where: { organisation_id: req.user.orgId }});
  res.json(logs);
});

module.exports = router;
