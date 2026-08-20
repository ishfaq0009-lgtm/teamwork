import mongoose from "mongoose";

const categorySchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },

  slug: {
    type: String,
    required: true
  },

  description: {
    type: String
  },

  parentCategory: {
    type: String
  },

  status: {
    type: String,
    default: "active"
  },

  imageUrl: {
    type: String
  },

  sortOrder: {
    type: Number,
    default: 0
  }
});

const categorymodel = mongoose.model("category", categorySchema);

export default categorymodel;