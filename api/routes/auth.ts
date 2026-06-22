import crypto from 'node:crypto'
import { Router, type Request, type Response, type NextFunction } from 'express'
import bcrypt from 'bcryptjs'
import { signAccessToken, verifyAccessToken } from '../auth/jwt.js'
import {
  createUser,
  findUserByEmail,
  findUserById,
  findUserByRefreshToken,
  setUserRefreshToken,
} from '../storage/users.js'

const router = Router()

function getBearerToken(req: Request): string | undefined {
  const header = req.headers.authorization
  if (!header) return undefined
  const [type, token] = header.split(' ')
  if (type?.toLowerCase() !== 'bearer' || !token) return undefined
  return token
}

async function requireAuth(req: Request, res: Response, next: NextFunction): Promise<void> {
  const token = getBearerToken(req)
  if (!token) {
    res.status(401).json({ success: false, error: 'UNAUTHORIZED' })
    return
  }

  try {
    const payload = verifyAccessToken(token)
    ;(req as Request & { userId?: string }).userId = payload.sub
    next()
  } catch {
    res.status(401).json({ success: false, error: 'UNAUTHORIZED' })
  }
}

router.post('/register', async (req: Request, res: Response): Promise<void> => {
  const email = String(req.body?.email ?? '').trim().toLowerCase()
  const password = String(req.body?.password ?? '')
  const displayName = String(req.body?.displayName ?? '').trim()

  if (!email || !password || !displayName) {
    res.status(400).json({ success: false, error: 'INVALID_INPUT' })
    return
  }

  const exists = await findUserByEmail(email)
  if (exists) {
    res.status(409).json({ success: false, error: 'EMAIL_EXISTS' })
    return
  }

  const passwordHash = await bcrypt.hash(password, 10)
  const user = await createUser({ email, passwordHash, displayName })

  const refreshToken = crypto.randomBytes(32).toString('hex')
  await setUserRefreshToken(user.id, refreshToken)

  res.status(200).json({
    success: true,
    user: {
      id: user.id,
      email: user.email,
      displayName: user.displayName,
      createdAt: user.createdAt,
    },
    tokens: {
      accessToken: signAccessToken({ sub: user.id, email: user.email }),
      refreshToken,
    },
  })
})

router.post('/login', async (req: Request, res: Response): Promise<void> => {
  const email = String(req.body?.email ?? '').trim().toLowerCase()
  const password = String(req.body?.password ?? '')

  if (!email || !password) {
    res.status(400).json({ success: false, error: 'INVALID_INPUT' })
    return
  }

  const user = await findUserByEmail(email)
  if (!user) {
    res.status(401).json({ success: false, error: 'INVALID_CREDENTIALS' })
    return
  }

  const ok = await bcrypt.compare(password, user.passwordHash)
  if (!ok) {
    res.status(401).json({ success: false, error: 'INVALID_CREDENTIALS' })
    return
  }

  const refreshToken = crypto.randomBytes(32).toString('hex')
  await setUserRefreshToken(user.id, refreshToken)

  res.status(200).json({
    success: true,
    user: {
      id: user.id,
      email: user.email,
      displayName: user.displayName,
      createdAt: user.createdAt,
    },
    tokens: {
      accessToken: signAccessToken({ sub: user.id, email: user.email }),
      refreshToken,
    },
  })
})

router.post('/refresh', async (req: Request, res: Response): Promise<void> => {
  const refreshToken = String(req.body?.refreshToken ?? '').trim()
  if (!refreshToken) {
    res.status(400).json({ success: false, error: 'INVALID_INPUT' })
    return
  }

  const user = await findUserByRefreshToken(refreshToken)
  if (!user) {
    res.status(401).json({ success: false, error: 'INVALID_REFRESH_TOKEN' })
    return
  }

  res.status(200).json({
    success: true,
    tokens: {
      accessToken: signAccessToken({ sub: user.id, email: user.email }),
      refreshToken,
    },
  })
})

router.post('/logout', async (req: Request, res: Response): Promise<void> => {
  const userId = String(req.body?.userId ?? '').trim()
  if (userId) {
    await setUserRefreshToken(userId, undefined)
  }
  res.status(200).json({ success: true })
})

router.get('/me', requireAuth, async (req: Request, res: Response): Promise<void> => {
  const userId = (req as Request & { userId?: string }).userId
  if (!userId) {
    res.status(401).json({ success: false, error: 'UNAUTHORIZED' })
    return
  }

  const user = await findUserById(userId)
  if (!user) {
    res.status(401).json({ success: false, error: 'UNAUTHORIZED' })
    return
  }

  res.status(200).json({
    success: true,
    user: {
      id: user.id,
      email: user.email,
      displayName: user.displayName,
      createdAt: user.createdAt,
    },
  })
})

export default router
