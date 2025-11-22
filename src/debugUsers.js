// backend/src/debugUsers.js
require('dotenv').config();
const sequelize = require('./db');
const User = require('./models/user');

async function run() {
  await sequelize.authenticate();
  console.log('DB connected');
  const users = await User.findAll({ attributes: ['id','email','password_hash','organisation_id'] });
  console.log('users:', JSON.stringify(users, null, 2));
  process.exit(0);
}
run().catch(err => { console.error(err); process.exit(1); });
