const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  oauthId: { type: String, required: true, unique: true },
  provider: { type: String, required: true },
  displayName: String,
  email: String,
  avatar: String
}, { timestamps: true });

module.exports = mongoose.model('User', UserSchema);
