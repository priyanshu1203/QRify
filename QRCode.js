import mongoose from "mongoose";

const qrSchema = new mongoose.Schema({

  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },

  text: String,

  type: String,

  shortId: String,

  createdAt: {
    type: Date,
    default: Date.now
  }

});

const QRCode = mongoose.model("QRCode", qrSchema);

export default QRCode;