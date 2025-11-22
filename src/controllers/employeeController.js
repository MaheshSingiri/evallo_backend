// backend/src/controllers/employeeController.js
const Employee = require('../models/employee');
const Log = require('../models/log');

exports.listEmployees = async (req, res) => {
  const orgId = req.user.orgId;
  const employees = await Employee.findAll({ where: { organisation_id: orgId }});
  res.json(employees);
};

exports.createEmployee = async (req, res) => {
  const { first_name, last_name, email, phone } = req.body;
  const orgId = req.user.orgId;

  const emp = await Employee.create({
    first_name, last_name, email, phone, organisation_id: orgId
  });

  await Log.create({
    organisation_id: orgId,
    user_id: req.user.userId,
    action: "employee_created",
    meta: { employeeId: emp.id }
  });

  res.status(201).json(emp);
};

// Add this delete handler:
exports.deleteEmployee = async (req, res) => {
  try {
    const orgId = req.user.orgId;
    const id = parseInt(req.params.id, 10);

    const employee = await Employee.findOne({ where: { id, organisation_id: orgId }});
    if (!employee) return res.status(404).json({ message: "Employee not found" });

    await Employee.destroy({ where: { id, organisation_id: orgId }});

    await Log.create({
      organisation_id: orgId,
      user_id: req.user.userId,
      action: "employee_deleted",
      meta: { employeeId: id }
    });

    return res.json({ message: "Deleted" });
  } catch (err) {
    console.error('deleteEmployee error', err);
    return res.status(500).json({ message: "Server error" });
  }
};
