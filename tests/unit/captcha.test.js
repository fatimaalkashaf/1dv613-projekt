/**
 * Testfil för CAPTCHA-funktionalitet.
 * Innehåller enhetstester för generering, inställning och verifiering av CAPTCHA-frågor.
 *
 * @file captcha.test.js
 * @author Fatima Alkashaf <fa223ns@student.lnu.se>
 * @version 1.0.0
 */

'use strict'

const captchaModule = require('../../src/middleware/captcha.js')

describe('CAPTCHA-hantering', () => {
  let req, res, next

  // Återställer req, res och next inför varje test
  beforeEach(() => {
    req = { session: {} }
    res = { locals: {} }
    next = jest.fn()
  })

  /**
   * Testar att funktionen returnerar en korrekt formatterad fråga och ett svar inom tillåtna gränser.
   */
  describe('generateMathCaptcha', () => {
    test('genererar korrekt formaterade mattematikfrågor', () => {
      const { question, answer } = captchaModule.generateMathCaptcha()

      // Frågan ska följa formatet "X + Y = ?"
      expect(question).toMatch(/^\d+ \+ \d+ = \?$/)

      const [num1, , num2] = question.split(' ')
      expect(answer).toBe((parseInt(num1) + parseInt(num2)).toString())

      // Både talen ska vara mellan 1 och 10
      expect(parseInt(num1)).toBeGreaterThanOrEqual(1)
      expect(parseInt(num1)).toBeLessThanOrEqual(10)
      expect(parseInt(num2)).toBeGreaterThanOrEqual(1)
      expect(parseInt(num2)).toBeLessThanOrEqual(10)
    })

    /**
     * Testar att frågan förändras mellan flera anrop
     */
    test('genererar olika frågor för varje anrop', () => {
      const questions = new Set()

      for (let i = 0; i < 20; i++) {
        questions.add(captchaModule.generateMathCaptcha().question)
      }

      expect(questions.size).toBeGreaterThan(10)
    })
  })

  /**
   * Testar att CAPTCHA-fråga och svar sparas i både session och res.locals.
   */
  describe('setCaptchaQuestion', () => {
    test('sparar captcha i session och locals', () => {
      captchaModule.setCaptchaQuestion(req, res, next)

      expect(req.session.captchaQuestion).toBeDefined()
      expect(req.session.captchaAnswer).toBeDefined()
      expect(res.locals.captchaQuestion).toBe(req.session.captchaQuestion)
      expect(next).toHaveBeenCalled()
    })

    /**
     * Testar fallback om session saknas samt loggning i utvecklingsläge.
     */
    test('skapar session-objekt vid behov och loggar i utvecklingsläge', () => {
      const reqWithoutSession = {}
      captchaModule.setCaptchaQuestion(reqWithoutSession, res, next)
      expect(reqWithoutSession.session).toBeDefined()

      const originalNodeEnv = process.env.NODE_ENV
      const originalConsoleLog = console.log

      process.env.NODE_ENV = 'development'
      console.log = jest.fn()

      captchaModule.setCaptchaQuestion(req, res, next)
      expect(console.log).toHaveBeenCalledWith(
        expect.stringMatching(/CAPTCHA: Fråga: ".+", Svar: ".+"/)
      )

      // Återställer miljö
      process.env.NODE_ENV = originalNodeEnv
      console.log = originalConsoleLog
    })
  })

  describe('verifyCaptcha', () => {
    // Sätter ett förväntat CAPTCHA-värde inför varje test
    beforeEach(() => {
      req.session.captchaAnswer = '9'
      req.session.captchaQuestion = '4 + 5 = ?'
    })

    /**
     * Testar olika fall för användarens CAPTCHA-svar.
     */
    test('hanterar korrekt och felaktigt captcha-svar', () => {
      req.body = { captcha: '9' }
      captchaModule.verifyCaptcha(req, res, next)
      expect(req.captchaError).toBeUndefined()

      req.body = { captcha: '8' }
      captchaModule.verifyCaptcha(req, res, next)
      expect(req.captchaError).toBe('CAPTCHA-verifiering misslyckades. Försök igen.')

      req.body = { captcha: '' }
      captchaModule.verifyCaptcha(req, res, next)
      expect(req.captchaError).toBe('CAPTCHA-svar krävs.')

      req.body = {}
      captchaModule.verifyCaptcha(req, res, next)
      expect(req.captchaError).toBe('CAPTCHA-svar krävs.')
    })

    /**
     * Testar att en ny CAPTCHA genereras efter varje verifiering.
     */
    test('genererar ny captcha efter validering', () => {
      req.body = { captcha: '9' }
      captchaModule.verifyCaptcha(req, res, next)

      expect(req.session.captchaAnswer).not.toBe('9')
      expect(req.session.captchaQuestion).not.toBe('4 + 5 = ?')
      expect(req.session.captchaQuestion).toMatch(/^\d+ \+ \d+ = \?$/)
    })

    /**
     * Testar att test_captcha_answer fungerar i utvecklingsläge men inte i produktion.
     */
    test('hanterar test_captcha_answer i olika miljöer', () => {
      const originalNodeEnv = process.env.NODE_ENV

      // Ska passera i utvecklingsläge
      process.env.NODE_ENV = 'development'
      req.body = { captcha: 'test_captcha_answer' }
      captchaModule.verifyCaptcha(req, res, next)
      expect(req.captchaError).toBeUndefined()

      // Ska inte passera i produktion
      process.env.NODE_ENV = 'production'
      req.captchaError = undefined
      req.body = { captcha: 'test_captcha_answer' }
      captchaModule.verifyCaptcha(req, res, next)
      expect(req.captchaError).toBe('CAPTCHA-verifiering misslyckades. Försök igen.')

      process.env.NODE_ENV = originalNodeEnv
    })
  })
})
