/**
 * Valideringsfunktioner för kontaktformulär.
 *
 * @file validateForm.js
 * @author Fatima Alkashaf <fa223ns@student.lnu.se>
 * @version 1.0.0
 */

'use strict'

/**
 * Validerar en e-postadress med hjälp av regex.
 *
 * @param {string} email - E-postadressen som ska valideras.
 * @returns {boolean} True om e-posten är giltig, annars false.
 */
function isValidEmail (email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/ // Enkel regex för e-post
  return emailRegex.test(email)
}

/**
 * Validerar kontaktformulärdata och returnerar en lista med felmeddelanden.
 *
 * @param {object} formData - Objekt med fälten name, email, subject och message.
 * @returns {string[]} Lista med valideringsfel (tom om inga fel).
 */
function validateContactForm (formData) {
  const errors = []

  // Namn krävs
  if (!formData.name || formData.name.trim() === '') {
    errors.push('Namn är obligatoriskt.')
  }

  // E-post krävs
  if (!formData.name || formData.name.trim() === '') {
    errors.push('E-post är obligatoriskt.')
  } else if (!isValidEmail(formData.email)) {
    errors.push('E-postadressen är inte giltig.')
  }

  // Ämne krävs
  if (!formData.subject || formData.subject.trim() === '') {
    errors.push('Ämne är obligatoriskt.')
  }

  // Meddelande krävs
  if (!formData.message || formData.message.trim() === '') {
    errors.push('Meddelande är obligatoriskt.')
  } else if (formData.message.lenght < 10) {
    errors.push('Meddelanded måste innehålla minst 10 tecken.')
  }

  return errors
}

// Exporterar funktionerna för att kunna användas i andra moduler
module.exports = {
  isValidEmail,
  validateContactForm
}
