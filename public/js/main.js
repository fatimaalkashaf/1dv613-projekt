/**
 * Hanterar klientsidevalidering för kontaktformuläret och smooth scroll för ankarlänkar.
 *
 * @file main.js
 * @author Fatima Alkashaf <fa223ns@student.lnu.se>
 * @version 1.0.0
 */

'use strict'

document.addEventListener('DOMContentLoaded', function () {
  // Kontaktformulär validering
  const contactForm = document.getElementById('contactForm')
  if (contactForm) {
    // Tar bort framgångsmeddelandet när användaren börjar fylla i formuläret igen
    const successMessage = document.querySelector('.success-message')
    if (successMessage) {
      const formInputs = contactForm.querySelectorAll('input, textarea')
      formInputs.forEach(input => {
        input.addEventListener('focus', function () {
          successMessage.style.display = 'none'
        })
      })
    }

    contactForm.addEventListener('submit', function (event) {
      // Döljer framgångsmeddelande vid ny submit
      const successMessage = document.querySelector('.success.message')
      if (successMessage) {
        successMessage.style.display = 'none'
      }

      // Hämtar alla fält
      const nameField = document.getElementById('name')
      const emailField = document.getElementById('email')
      const subjectField = document.getElementById('subject')
      const messageField = document.getElementById('message')
      const captchaField = document.getElementById('captcha')
      const gdprConsent = document.querySelector('input[name="gdprConsent"]')

      let isValid = true
      const errors = []

      // Validerar namn
      if (!nameField.value.trim()) {
        highlightField(nameField, 'Namn måste fyllas i')
        errors.push('Namn måste fyllas i')
        isValid = false
      } else {
        resetField(nameField)
      }

      // Validerar e-post
      if (!emailField.value.trim()) {
        highlightField(emailField, 'E-post måste fyllas i')
        errors.push('E-post måste fyllas i')
        isValid = false
      } else if (!isValidEmail(emailField.value)) {
        highlightField(emailField, 'Ogiltig e-postadress')
        errors.push('Ogiltig e-postadress')
        isValid = false
      } else {
        resetField(emailField)
      }

      // Validerar ämne
      if (!subjectField.value.trim()) {
        highlightField(subjectField, 'Ämne måste fyllas i')
        errors.push('Ämne måste fyllas i')
        isValid = false
      } else {
        resetField(subjectField)
      }

      // Validerar meddelande
      if (!messageField.value.trim()) {
        highlightField(messageField, 'Meddelande måste fyllas i')
        errors.push('Meddelande måste fyllas i')
        isValid = false
      } else if (messageField.value.trim().length < 10) {
        highlightField(messageField, 'Meddelandet måste vara minst 10 tecken')
        errors.push('Meddelandet måste vara minst 10 tecken')
        isValid = false
      } else {
        resetField(messageField)
      }

      // Validerar captcha
      if (!captchaField.value.trim()) {
        highlightField(captchaField, 'CAPTCHA måste fyllas i')
        errors.push('CAPTCHA måste fyllas i')
        isValid = false
      } else {
        resetField(captchaField)
      }

      // Validerar GDPR-godkännande
      if (gdprConsent && !gdprConsent.checked) {
        gdprConsent.parentElement.classList.add('text-red-600')
        errors.push('Du måste godkänna integritetspolicyn')
        isValid = false
      } else if (gdprConsent) {
        gdprConsent.parentElement.classList.remove('text-red-600')
      }

      // Stoppar formuläret från att skickas om något är ogiltigt.
      if (!isValid) {
        event.preventDefault()
        displayErrors(errors)
      }
    })
  }

  /**
   * Visar en lista med valideringsfel ovanför formuläret.
   *
   * @param {string[]} errors - Lista med felmeddelanden som ska visas för användaren.
   */
  function displayErrors (errors) {
    // Tar bort tidigare felmeddelanden
    const existingErrorContainer = document.querySelector('.form-errors')
    if (existingErrorContainer) {
      existingErrorContainer.remove()
    }

    // Skapar ny behållare för felmeddelanden
    const errorContainer = document.createElement('div')
    errorContainer.className = 'form-errors bg-red-100 text-red-700 p-4 rounded-md mb-4'

    // Skapar lista med fel
    const errorList = document.createElement('ul')
    errorList.className = 'list-disc list-inside'

    errors.forEach(error => {
      const errorItem = document.createElement('li')
      errorItem.textContent = error
      errorList.appendChild(errorItem)
    })

    errorContainer.appendChild(errorList)

    // Lägger till felmeddelanden före formuläret
    const form = document.getElementById('contactForm')
    form.parentNode.insertBefore(errorContainer, form)

    // Scrollar till toppen av formuläret
    errorContainer.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  // Rensar URL-parametrar efter att sidan har laddats
  if (window.location.search.includes('success=true')) {
    const newUrl = window.location.pathname + window.location.hash
    window.history.replaceState({}, document.title, newUrl)
  }

  // Smooth scroll till sektioner på sidan
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault()

      const targetId = this.getAttribute('href')
      if (targetId === '#') return

      const targetElement = document.querySelector(targetId)
      if (targetElement) {
        window.scrollTo({
          top: targetElement.offsetTop - 100,
          behavior: 'smooth'
        })
      }
    })
  })

  /**
   * Validerar e-postadressen med ett enkelt regex.
   *
   * @param {string} email - E-postadressen att validera
   * @returns {boolean} - true om giltig, annars false
   */
  function isValidEmail (email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return re.test(email)
  }

  /**
   * Markerar ett fält som ogiltigt och visar felmeddelande.
   *
   * @param {HTMLElement} field - Fältet som ska markeras
   * @param {string} message - Meddelande att visa
   */
  function highlightField (field, message) {
    field.classList.add('border-red-500')
    field.classList.add('bg-red-50')

    let errorElement = field.nextElementSibling
    if (!errorElement || !errorElement.classList.contains('error-message')) {
      errorElement = document.createElement('p')
      errorElement.className = 'error-message text-red-600 text-sm mt-1'
      field.parentNode.insertBefore(errorElement, field.nextElementSibling)
    }

    errorElement.textContent = message
  }

  /**
   * Tar bort visuell felmarkering och tillhörande felmeddelande från ett formulärfält.
   *
   * @param {HTMLElement} field - Fältet som ska återställas
   */
  function resetField (field) {
    field.classList.remove('border-red-500')
    field.classList.remove('bg-red-50')

    const errorElement = field.nextElementSibling
    if (errorElement && errorElement.classList.contains('error-message')) {
      errorElement.remove()
    }
  }
})
