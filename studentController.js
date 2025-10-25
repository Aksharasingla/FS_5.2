const Student = require('../models/Student');

exports.getAllStudents = async (req, res) => {
  try {
    const students = await Student.find();
    res.render('index', { students });
  } catch (err) {
    res.status(500).send(err.message);
  }
};

exports.createStudent = async (req, res) => {
  try {
    const { name, age, course } = req.body;
    await Student.create({ name, age, course });
    res.redirect('/');
  } catch (err) {
    res.status(500).send(err.message);
  }
};

exports.updateStudent = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, age, course } = req.body;
    await Student.findByIdAndUpdate(id, { name, age, course });
    res.redirect('/');
  } catch (err) {
    res.status(500).send(err.message);
  }
};

exports.deleteStudent = async (req, res) => {
  try {
    const { id } = req.params;
    await Student.findByIdAndDelete(id);
    res.redirect('/');
  } catch (err) {
    res.status(500).send(err.message);
  }
};