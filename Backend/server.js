
import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import connectDB from "./config/DB.js";
import Banner from "./models/Banner.js";
import Category from "./models/Category.js";
import Banner2 from "./models/Banner2.js";
import Services_card from "./models/Services.js";
import Banner3 from "./models/Banner3.js";
import WhyChooseWaterjet from "./models/WhyChooseWaterjet.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

connectDB();

// Server Check
app.get("/", (req, res) => {
  res.send("Server is running successfully!");
});

// 1. Banner API
app.post("/add-banner", async (req, res) => {
  try {
    const data = new Banner(req.body);
    await data.save();

    res.send({
      message: "Banner Posted Successfully",
      data,
    });
  } catch (error) {
    res.status(500).send({ error: error.message });
  }
});

// 2. Category API
app.post("/add-category", async (req, res) => {
  try {
    const data = new Category(req.body);
    await data.save();

    res.send({
      message: "Category Posted Successfully",
      data,
    });
  } catch (error) {
    res.status(500).send({ error: error.message });
  }
});

// 3. Banner2 API
app.post("/add-banner2", async (req, res) => {
  try {
    const data = new Banner2(req.body);
    await data.save();

    res.send({
      message: "Banner2 Posted Successfully",
      data,
    });
  } catch (error) {
    res.status(500).send({ error: error.message });
  }
});

// 4. Services Card API
app.post("/add-services-card", async (req, res) => {
  try {
    const data = new Services_card(req.body);
    await data.save();

    res.send({
      message: "Services Card Posted Successfully",
      data,
    });
  } catch (error) {
    res.status(500).send({ error: error.message });
  }
});

// 5. Banner3 API
app.post("/add-banner3", async (req, res) => {
  try {
    const data = new Banner3(req.body);
    await data.save();

    res.send({
      message: "Banner3 Posted Successfully",
      data,
    });
  } catch (error) {
    res.status(500).send({ error: error.message });
  }
});

// 6. Why Choose Waterjet API
app.post("/add-why-choose-waterjet", async (req, res) => {
  try {
    const data = new WhyChooseWaterjet(req.body);
    await data.save();

    res.send({
      message: "Why Choose Waterjet Posted Successfully",
      data,
    });
  } catch (error) {
    res.status(500).send({ error: error.message });
  }
});

// Server Port
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
