import express from "express";
import categorymodel from "../models/category.models.js";

const route = express.Router();

route.post("/categorydata", async (req, res) => {
  try {
    const data = req.body;

    const categorydata = await categorymodel.create(data);

    res.json({
      success: true,
      msg: "Category data saved successfully",
      data: categorydata
    });
  } catch (error) {
    console.log("Category POST Error:", error);

    res.status(500).json({
      success: false,
      msg: "Category data could not be saved",
      error: error.message
    });
  }
});

route.get("/createcategorydata", async (req, res) => {
  try {
    const categorydata = await categorymodel.find();

    res.json({
      success: true,
      msg: "Category data is working",
      data: categorydata
    });
  } catch (error) {
    console.log("Category GET Error:", error);

    res.status(500).json({
      success: false,
      msg: "Could not find categories",
      error: error.message
    });
  }
});

export default route;