import mongoose from "mongoose";

const inventorySchema = new mongoose.Schema(
  {
    inventoryType: {
      type: String,
      required: true,
      enum: ["in", "out"], // lowercase
    },
    bloodGroup: {
      type: String,
      required: true,
    },
    quantity: {
      type: Number,
      required: true,
    },
    donor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "users",
    },
    donorEmail: {
      type: String, // store email directly
    },
    hospital: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "users",
    },
    hospitalEmail: {
      type: String, // store email directly
    },
  },
  { timestamps: true }
);

export default mongoose.model("inventory", inventorySchema);
