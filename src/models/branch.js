const mongoose = require("mongoose");

const branchSchema = new mongoose.Schema({
  name: { type: String, required: true },
  location: {
    lat: { type: Number },
    lng: { type: Number },
  },
  address: { type: String, required: true },
  deliveryPartners: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "DeliveryPartner",
    },
  ],
});

module.exports = mongoose.model("Branch", branchSchema);
