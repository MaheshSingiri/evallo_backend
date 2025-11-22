const { DataTypes } = require('sequelize');
const sequelize = require('../db');

const Log = sequelize.define('Log', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  organisation_id: DataTypes.INTEGER,
  user_id: DataTypes.INTEGER,
  action: DataTypes.STRING,
  meta: DataTypes.JSONB
}, { tableName: 'logs', timestamps: true });

module.exports = Log;
