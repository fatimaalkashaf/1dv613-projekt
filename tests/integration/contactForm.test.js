/**
 * Integrationstester för kontaktformulär.
 * Testar kontaktformulärets GET- och POST-hantering, inklusive CAPTCHA och e-postfunktionalitet.
 *
 * @file contactForm.test.js
 * @author Fatima Alkashaf <fa223ns@student.lnu.se>
 * @version 1.0.0
 */

'use strict'

const request = require('supertest')
const app = require('../../src/app.js')
const nodemailer = require('nodemailer')

// Mockar CAPTCHA-modulen
jest.mock('../../src/middleware/captcha', () => ({
  setCaptchaQuestion: jest.fn((req, res, next) => {
    req.session = req.session || {}
    req.session.captchaAnswer = '9'
    req.session.captchaQuestion = '4 + 5 = ?'
    res.locals.captchaQuestion = '4 + 5 = ?'
    next()
  }),
  verifyCaptcha: jest.fn((req, res, next) => {
    if (req.body.captcha === '9' ||
            (process.env.NODE_ENV === 'development' && req.body.captcha === 'test_captcha_answer')) {
      next()
    } else {
      req.captchaError = 'CAPTCHA-verifiering misslyckades. Försök igen.'
      next()
    }
  }),
  generateMathCaptcha: jest.fn(() => ({ question: '4 + 5 = ?', answer: '9' }))
}))

describe('Kontaktformulär integrationstest', () => {
  let validFormData
  let mockSendMail

  // Återställs inför varje test
  beforeEach(() => {
    jest.clearAllMocks()

    validFormData = {
      name: 'Test Person',
      email: 'test@example.com',
      subject: 'Integrationstest',
      message: 'Detta är ett testmeddelande för integrationstestning av kontaktformuläret.',
      captcha: '9',
      gdprConsent: 'on'
    }

    // Mockar nodemailers sendMail-metod
    mockSendMail = jest.fn().mockResolvedValue({ messageId: 'test-id' })
    nodemailer.createTransport.mockReturnValue({
      sendMail: mockSendMail
    })
  })

  /**
   * Testar att formuläret renderas korrekt och att validerad data skickar e-post.
   */
  test('visar kontaktformulär på startsidan och hanterar formulärinskickning', async () => {
    const getResponse = await request(app).get('/')
    expect(getResponse.status).toBe(200)
    expect(getResponse.text).toContain('För frågor (ej bokningar), vänligen kontakta oss')
    expect(getResponse.text).toContain('<form action="/kontakt" method="POST"')
    expect(getResponse.text).toContain('name="captcha"')

    const postResponse = await request(app)
      .post('/kontakt')
      .type('form')
      .send(validFormData)

    expect(postResponse.status).toBe(302)
    expect(postResponse.headers.location).toBe('/?success=true#kontakt')
    expect(mockSendMail).toHaveBeenCalledTimes(1)
    expect(mockSendMail.mock.calls[0][0]).toMatchObject({
      subject: expect.stringContaining('Integrationstest'),
      text: expect.stringContaining('Test Person'),
      html: expect.stringContaining('Test Person')
    })
  })

  /**
   * Testar valideringsfel för CAPTCHA och övrig formulärdata.
   */
  test('validerar formulärinput och visar lämpliga felmeddelanden', async () => {
    const captchaResponse = await request(app)
      .post('/kontakt')
      .type('form')
      .send({ ...validFormData, captcha: 'fel_svar' })

    expect(captchaResponse.status).toBe(400)
    expect(captchaResponse.text).toContain('CAPTCHA-verifiering misslyckades')
    expect(mockSendMail).not.toHaveBeenCalled()

    // Ogiltig/inkomplett data
    const invalidResponse = await request(app)
      .post('/kontakt')
      .type('form')
      .send({
        name: '',
        email: 'invalid-email',
        subject: '',
        message: 'För kort',
        captcha: '9',
        gdprConsent: 'on'
      })

    expect(invalidResponse.status).toBe(400)
    expect(invalidResponse.text).toContain('Namn är obligatoriskt')
    expect(invalidResponse.text).toContain('E-postadressen är inte giltig')
    expect(invalidResponse.text).toContain('Ämne är obligatoriskt')
    expect(mockSendMail).not.toHaveBeenCalled()
  })

  /**
   * Testar hantering av e-postfel, inklusive generell och autentiseringsrelaterad.
   */
  test('hanterar e-postfel korrekt', async () => {
    mockSendMail.mockRejectedValueOnce(new Error('E-postfel'))
    const errorResponse = await request(app)
      .post('/kontakt')
      .type('form')
      .send(validFormData)

    expect(errorResponse.status).toBe(500)
    expect(errorResponse.text).toContain('Ett tekniskt fel inträffade')

    // Autentiseringsfel
    const authError = new Error('Auth failed')
    authError.code = 'EAUTH'
    mockSendMail.mockRejectedValueOnce(authError)

    const authErrorResponse = await request(app)
      .post('/kontakt')
      .type('form')
      .send(validFormData)

    expect(authErrorResponse.status).toBe(500)
    expect(authErrorResponse.text).toContain('E-postservern kunde inte autentisera sig')
  })

  /**
   * Testar att test_captcha_answer accepteras i utvecklingsmiljö.
   */
  test('accepterar test_captcha_answer i utvecklingsläge', async () => {
    const originalNodeEnv = process.env.NODE_ENV
    process.env.NODE_ENV = 'development'

    const response = await request(app)
      .post('/kontakt')
      .type('form')
      .send({ ...validFormData, captcha: 'test_captcha_answer' })

    process.env.NODE_ENV = originalNodeEnv

    expect(response.status).toBe(302)
    expect(mockSendMail).toHaveBeenCalledTimes(1)
  })
})
