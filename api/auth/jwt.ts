import crypto from 'node:crypto'
import jwt from 'jsonwebtoken'

const defaultSecret = crypto.randomBytes(32).toString('hex')

function getSecret(): string {
  return process.env.JWT_SECRET?.trim() || defaultSecret
}

export type AccessTokenPayload = {
  sub: string
  email: string
}

export function signAccessToken(payload: AccessTokenPayload): string {
  return jwt.sign(payload, getSecret(), { expiresIn: '2h' })
}

export function verifyAccessToken(token: string): AccessTokenPayload {
  return jwt.verify(token, getSecret()) as AccessTokenPayload
}

