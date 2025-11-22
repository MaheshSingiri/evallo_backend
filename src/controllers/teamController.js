const Team = require('../models/team');
const Employee = require('../models/employee');
const EmployeeTeam = require('../models/employeeTeam');
const Log = require('../models/log');

exports.listTeams = async (req, res) => {
  const orgId = req.user.orgId;
  const teams = await Team.findAll({ where: { organisation_id: orgId }});
  res.json(teams);
};

exports.createTeam = async (req, res) => {
  const { name, description } = req.body;
  const orgId = req.user.orgId;

  const team = await Team.create({
    name, description, organisation_id: orgId
  });

  await Log.create({
    organisation_id: orgId,
    user_id: req.user.userId,
    action: "team_created",
    meta: { teamId: team.id }
  });

  res.status(201).json(team);
};

exports.assignEmployee = async (req, res) => {
  const { teamId } = req.params;
  const { employeeId } = req.body;
  const orgId = req.user.orgId;

  const team = await Team.findOne({ where: { id: teamId, organisation_id: orgId }});
  const emp = await Employee.findOne({ where: { id: employeeId, organisation_id: orgId }});

  if (!team || !emp) return res.status(404).json({ message: "Not found" });

  const assigned = await EmployeeTeam.create({ team_id: teamId, employee_id: employeeId });

  await Log.create({
    organisation_id: orgId,
    user_id: req.user.userId,
    action: "employee_assigned",
    meta: { employeeId, teamId }
  });

  res.status(201).json(assigned);
};
