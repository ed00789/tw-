const mongoose = require('mongoose');

const SavedSearchSchema = new mongoose.Schema({
  url: { type: String, required: true },
  label: { type: String, default: '' }
}, { _id: false });

const UserSchema = new mongoose.Schema(
  {
    email: { type: String, required: true, unique: true },
    passwordHash: { type: String, required: true },
    role: { type: String, default: 'user' },
    savedSearches: { type: [SavedSearchSchema], default: [] }
  },
  { timestamps: true }
);

module.exports = mongoose.model('User', UserSchema);
