import mongoose from "mongoose";
import Student from "../models/studentModel.js";

function isInvalidObjectId(id) {
  return !mongoose.Types.ObjectId.isValid(id);
}

export async function getStudents(req, res) {
  try {
    const students = await Student.find().sort({ createdAt: -1 });
    res.status(200).json(students);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

export async function getStudentById(req, res) {
  try {
    if (isInvalidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid student id" });
    }

    const student = await Student.findById(req.params.id);

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.status(200).json(student);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

export async function createStudent(req, res) {
  try {
    const student = await Student.create(req.body);
    res.status(201).json(student);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}

export async function updateStudent(req, res) {
  try {
    if (isInvalidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid student id" });
    }

    const student = await Student.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.status(200).json(student);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}

export async function deleteStudent(req, res) {
  try {
    if (isInvalidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid student id" });
    }

    const student = await Student.findByIdAndDelete(req.params.id);

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.status(200).json({ message: "Student deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}
