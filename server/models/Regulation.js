const mongoose = require('mongoose');

const RegulationSchema = new mongoose.Schema({
  businessType: {
    type: String,
    required: true
  },
  conditions: {
    type: [String],
    default: []
  },
  requirements: {
    type: [String],
    default: []
  }
});

module.exports = mongoose.model('Regulation', RegulationSchema);
