const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const Organisation = require('../models/organisation');
const User = require('../models/user');
const Log = require('../models/log');
const sequelize = require('../db');

exports.register = async (req, res) => {
  const { orgName, adminName, email, password } = req.body;

  if (!orgName || !email || !password)
    return res.status(400).json({ message: "Missing fields" });

  const t = await sequelize.transaction();

  try {
    const organisation = await Organisation.create({ name: orgName }, { transaction: t });

    const password_hash = await bcrypt.hash(password, 10);

    const user = await User.create({
      organisation_id: organisation.id,
      email,
      name: adminName,
      password_hash
    }, { transaction: t });

    await Log.create({
      organisation_id: organisation.id,
      user_id: user.id,
      action: "organisation_created",
      meta: { orgName }
    }, { transaction: t });

    await t.commit();

    const token = jwt.sign(
      { userId: user.id, orgId: organisation.id },
      process.env.JWT_SECRET,
      { expiresIn: "8h" }
    );

    return res.status(201).json({ token, user });
  } catch (err) {
    await t.rollback();
    return res.status(500).json({ message: "Error creating organisation" });
  }
};

exports.login = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ where: { email } });
  if (!user) return res.status(401).json({ message: "Invalid credentials" });

  const match = await bcrypt.compare(password, user.password_hash);
  if (!match) return res.status(401).json({ message: "Invalid credentials" });

  const token = jwt.sign(
    { userId: user.id, orgId: user.organisation_id },
    process.env.JWT_SECRET,
    { expiresIn: "8h" }
  );

  await Log.create({
    organisation_id: user.organisation_id,
    user_id: user.id,
    action: "user_logged_in"
  });

  res.json({ token, user });
};
