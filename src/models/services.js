/**
 * Mongoose-modell för tjänster
 *
 * @author Fatima Alkashaf
 */

'use strict'

const mongoose = require('mongoose')

// Definiera schema för tjänster
const ServiceSchema = new mongoose.Schema({
  id: {
    type: String,
    required: true,
    unique: true
  },
  title: {
    type: String,
    required: true
  },
  icon: {
    type: String,
    default: '🔹'
  },
  description: {
    type: String,
    required: true
  },
  category: {
    type: String,
    enum: ['handwash', 'reconditioning', 'addon'],
    required: true
  },
  prices: [{
    vehicle: String,
    price: String
  }],
  included: [String],
  recommendation: String,
  tips: String,
  note: String
})

module.exports = mongoose.model('Service', ServiceSchema)
