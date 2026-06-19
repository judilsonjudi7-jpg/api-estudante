const Class = require('../models/Class');

exports.getClasses = async (req, res) => {
  try {
    const classes = await Class.find({ user: req.userId }).sort('-createdAt');
    res.json(classes);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.createClass = async (req, res) => {
  try {
    const newClass = await Class.create({ ...req.body, user: req.userId });
    res.status(201).json(newClass);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateClass = async (req, res) => {
  try {
    const class_ = await Class.findOneAndUpdate(
      { _id: req.params.id, user: req.userId },
      req.body,
      { new: true }
    );
    if (!class_) return res.status(404).json({ error: 'Turma não encontrada' });
    res.json(class_);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.deleteClass = async (req, res) => {
  try {
    const class_ = await Class.findOneAndDelete({ _id: req.params.id, user: req.userId });
    if (!class_) return res.status(404).json({ error: 'Turma não encontrada' });
    res.json({ message: 'Turma removida' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};