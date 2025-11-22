
require('dotenv').config();
const sequelize = require('./db');
const Organisation = require('./models/organisation');
const User = require('./models/user');
const bcrypt = require('bcrypt');

async function seed() {
  try {
    await sequelize.sync({ force: true });

    const org = await Organisation.create({ name: 'TestOrg' });
    const pw = await bcrypt.hash('password', 10);

    await User.create({
      organisation_id: org.id,
      email: 'admin@test.com',
      name: 'Admin',
      password_hash: pw
    });

    console.log("Seed complete: admin@test.com / password");
    process.exit();
  } catch (err) {
    console.error("Seed error", err);
    process.exit(1);
  }
}

seed();
