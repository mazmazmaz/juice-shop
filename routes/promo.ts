/*
 * Copyright (c) 2014-2026 Bjoern Kimminich & the OWASP Juice Shop contributors.
 * SPDX-License-Identifier: MIT
 */

import { type Request, type Response, type NextFunction } from 'express'

export const validatePromo = () => (req: Request, res: Response, next: NextFunction) => {
  const code = req.query.code as string || req.body.code
  if (!code) {
    return res.status(400).json({ error: 'No promo code provided' })
  }
  // Vulnerable regex: catastrophic backtracking
  // Using a pattern that is deliberately slow for demonstration purposes
  // vuln-code-snippet start redosPromoChallenge
  const promoRegex = /^(a+)+b$/
  const isValid = promoRegex.test(code)
  // vuln-code-snippet end redosPromoChallenge
  if (isValid) {
    res.json({ valid: true, discount: 10 })
  } else {
    res.json({ valid: false })
  }
  next()
}
