import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

// ================== SETUP ==================
const app = express();
app.use(express.json());
app.use(cors());

mongoose
  .connect("mongodb://localhost:27017/todoapp")
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log(err));

const JWT_SECRET = "mysecretkey";

// ================== USER SCHEMA ==================
const userSchema = new mongoose.Schema({
  email: { type: String, unique: true },
  password: String,
});

const UserModel = mongoose.model("User", userSchema);

// ================== TASK SCHEMA ==================
const taskSchema = new mongoose.Schema({
  title: String,
  description: String,
  priority: String,
  status: { type: String, default: "Pending" },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
});

const TaskModel = mongoose.model("Task", taskSchema);

// ================== AUTH MIDDLEWARE ==================
const authMiddleware = (req, res, next) => {
  const token = req.headers.authorization;
  if (!token) return res.status(401).json({ message: "No token provided" });

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.userId = decoded.id;
    next();
  } catch (err) {
    res.status(401).json({ message: "Invalid token" });
  }
};

// ================== REGISTER ==================
app.post("/register", async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password)
    return res.status(400).json({ message: "Give proper details" });

  const existingUser = await UserModel.findOne({ email });
  if (existingUser)
    return res.status(400).json({ message: "User already exists" });

  const hashedPassword = await bcrypt.hash(password, 10);
  const user = new UserModel({ email, password: hashedPassword });
  await user.save();

  res.json({ message: "User registered successfully" });
});

// ================== LOGIN ==================
app.post("/login", async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password)
    return res.status(400).json({ message: "Give proper details" });

  const user = await UserModel.findOne({ email });
  if (!user) return res.status(400).json({ message: "Invalid credentials" });

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch)
    return res.status(400).json({ message: "Invalid credentials" });

  const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: "1d" });
  res.json({ token });
});

// ================== CREATE TASK ==================
app.post("/tasks", authMiddleware, async (req, res) => {
  const task = new TaskModel({ ...req.body, userId: req.userId });
  await task.save();
  res.status(201).json(task);
});

// ================== GET TASKS ==================
app.get("/tasks", authMiddleware, async (req, res) => {
  const tasks = await TaskModel.find({ userId: req.userId });
  res.json(tasks);
});

// ================== COMPLETE TASK ==================
app.put("/tasks/:id", authMiddleware, async (req, res) => {
  const task = await TaskModel.findOneAndUpdate(
    { _id: req.params.id, userId: req.userId },
    { status: "Completed" },
    { new: true }
  );

  if (!task) return res.status(404).json({ message: "Task not found" });
  res.json(task);
});

// ================== DELETE TASK ==================
app.delete("/tasks/:id", authMiddleware, async (req, res) => {
  const task = await TaskModel.findOneAndDelete({
    _id: req.params.id,
    userId: req.userId,
  });

  if (!task) return res.status(404).json({ message: "Task not found" });
  res.json({ message: "Task deleted" });
});

/* ================= DASHBOARD ================= */
app.get("/dashboard", authMiddleware, async (req, res) => {
  const userId = req.userId;

  const totalTasks = await TaskModel.countDocuments({ userId });
  const completedTasks = await TaskModel.countDocuments({
    userId,
    status: "Completed",
  });

  const pendingTasks = totalTasks - completedTasks;

  const high = await TaskModel.countDocuments({ userId, priority: "High" });
  const medium = await TaskModel.countDocuments({ userId, priority: "Medium" });
  const low = await TaskModel.countDocuments({ userId, priority: "Low" });

  res.json({
    totalTasks,
    completedTasks,
    pendingTasks,
    priority: {
      high,
      medium,
      low,
    },
  });
});

// ================== START SERVER ==================
app.listen(3333, () => {
  console.log("Server running on port 3333");
});
