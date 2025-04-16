/**
 * Mongoose-modell för galleri
 *
 * @author Fatima Alkashaf
 */

'use strict'

const mongoose = require('mongoose')

// Definiera schema för galleribilder
const GalleryItemSchema = new mongoose.Schema({
  id: {
    type: String,
    required: true,
    unique: true
  },
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  beforeImage: {
    type: String,
    required: true
  },
  afterImage: {
    type: String,
    required: true
  },
  serviceType: {
    type: String,
    required: true
  }
})

module.exports = mongoose.model('GalleryItem', GalleryItemSchema)
