require('dotenv').config();
const express = require('express');
const cors = require('cors');           
const sequelize = require('./db');


require('./models/organisation');
require('./models/user');
require('./models/employee');
require('./models/team');
require('./models/employeeTeam');
require('./models/log');

const authRoutes = require('./routes/auth');
const employeeRoutes = require('./routes/employees');
const teamRoutes = require('./routes/teams');
const logsRoutes = require('./routes/logs');

const app = express();


app.use(cors({ origin: 'http://localhost:3000', methods: ['GET','POST','PUT','DELETE','OPTIONS'] }));

app.use(express.json());


app.use('/api/auth', authRoutes);
app.use('/api/employees', employeeRoutes);
app.use('/api/teams', teamRoutes);
app.use('/api/logs', logsRoutes);

const PORT = process.env.PORT || 5000;

async function start() {
  await sequelize.sync({ alter: true }); 
  console.log("SQLite DB synced");
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}

start();
