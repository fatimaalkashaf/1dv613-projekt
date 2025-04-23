/**
 * Testfil för formulärvalideringslogik.
 * Innehåller enhetstester för isValidEmail och validateContactForm funktionerna.
 *
 * @file validateForm.test.js
 * @author Fatima Alkashaf <fa223ns@student.lnu.se>
 * @version 1.0.0
 */

'use stict'

const validateForm = require('../../src/utils/validateForm.js')

describe('Formulärvalidering', () => {
  let validFormData

  // Skapar ett giltigt formulär som grund för tester
  beforeEach(() => {
    validFormData = {
      name: 'Test Person',
      email: 'test@example.com',
      subject: 'Test ämne',
      message: 'Detta är ett testmeddelande som är tillräckligt långt.',
      gdprConsent: true
    }
  })

  // Testar att e-postadresser valideras korrekt av isValidEmail
  describe('isValidEmail', () => {
    test('validerar olika e-postformat korrekt', () => {
      const validEmails = [
        'test@example.com',
        'name.surname@domain.co',
        'user123@server-name.extension',
        'user-name@example.se',
        'user+tag@example.com'
      ]

      // Alla giltiga e-postadresser ska ge true
      validEmails.forEach(email => {
        expect(validateForm.isValidEmail(email)).toBe(true)
      })

      const invalidEmails = [
        '',
        'plaintext',
        'missing@tld',
        '@nodomain.com',
        'user@',
        'user@domain@extra.com',
        'user name@domain.com',
        'user@domain com'
      ]

      // Alla ogiltiga e-postadresser ska ge false
      invalidEmails.forEach(email => {
        expect(validateForm.isValidEmail(email)).toBe(false)
      })
    })
  })

  describe('validateContactForm', () => {
    /**
     * Hjälpfunktion för att förenkla testning av specifika valideringsfel.
     *
     * @param {string} field - Fält som ska testas
     * @param {*} value - Värde som sätts för fältet
     * @param {string} expectedError - Det felmeddelande som förväntas
     */
    const testValidationError = (field, value, expectedError) => {
      const testData = { ...validFormData, [field]: value }
      const errors = validateForm.validateContactForm(testData)
      expect(errors).toContain(expectedError)
    }

    // Validerar att korrekt data inte ger några fel
    test('returnerar inga fel för giltig formulärdata', () => {
      const errors = validateForm.validateContactForm(validFormData)
      expect(errors).toHaveLength(0)
    })

    // Validerar att tomma och ogiltiga fält ger rätt felmeddelanden
    test('validerar obligatoriska textfält', () => {
      testValidationError('name', '', 'Namn är obligatoriskt.')
      testValidationError('name', '   ', 'Namn är obligatoriskt.')

      testValidationError('email', '', 'E-post är obligatoriskt.')

      testValidationError('email', 'not-an-email', 'E-postadressen är inte giltig.')

      testValidationError('subject', '', 'Ämne är obligatoriskt.')
      testValidationError('subject', '  ', 'Ämne är obligatoriskt.')

      testValidationError('message', '', 'Meddelande är obligatoriskt.')

      testValidationError('message', 'För kort', 'Meddelandet måste innehålla minst 10 tecken.')
    })

    // Validerar att användaren måste godkänna GDPR
    test('validerar GDPR-godkännande', () => {
      testValidationError('gdprConsent', false, 'Du måste godkänna vår integritetspolicy.')

      const formDataWithoutGdpr = { ...validateForm }
      delete formDataWithoutGdpr.gdprConsent

      const errors = validateForm.validateContactForm(formDataWithoutGdpr)
      expect(errors).toContain('Du måste godkänna vår integritetspolicy.')
    })

    // Testar att flera fel returneras korrekt om flera fält är ogiltiga
    test('returnerar flera fel när flera fält är ogiltiga', () => {
      const invalidFormData = {
        name: '',
        email: 'invalid',
        subject: '',
        message: 'kort',
        gdprConsent: false
      }

      const errors = validateForm.validateContactForm(invalidFormData)
      expect(errors.length).toBe(5)
    })
  })
})
