import mongoose from "mongoose";

export const connectToMongoDB = async () => {
  try {
    const connectionInstance = await mongoose.connect(process.env.MONGODB_URI);
    console.log("MongoDB connected:", connectionInstance.connection.host);
  } catch (err) {
    console.error("MongoDB connection error:", err);
    process.exit(1);
  }
};

const complaintSchema = new mongoose.Schema({
  phoneNumber: {
    type: String,
    required: true,
    unique: true,
  },
  latitude: {
    type: Number,
    required: true,
  },
  longitude: {
    type: Number,
    required: true,
  },
  imageUrl: {
    type: String,
    required: true,
  },
  timestamp: {
    type: Date,
    default: Date.now,
  },
  status: {
    type: String,
    enum: ["reported", "acknowledged", "resolved"],
    default: "reported",
  },
});

const Complaint = mongoose.model("Complaint", complaintSchema);

export const newComplaint = async (data) => {
  try {
    const complaint = await Complaint.create(data);
    return complaint;
  } catch (err) {
    console.error("Error creating complaint:", err);
  }
};
