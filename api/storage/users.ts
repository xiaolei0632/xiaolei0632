import crypto from 'node:crypto'
import { readJson, writeJson } from './jsonFile.js'

export type StoredUser = {
  id: string
  email: string
  passwordHash: string
  displayName: string
  refreshToken?: string
  createdAt: string
}

type UsersDb = {
  users: StoredUser[]
}

const USERS_FILE = 'users.json'

async function readDb(): Promise<UsersDb> {
  return readJson<UsersDb>(USERS_FILE, { users: [] })
}

async function writeDb(db: UsersDb): Promise<void> {
  await writeJson(USERS_FILE, db)
}

export async function findUserByEmail(email: string): Promise<StoredUser | undefined> {
  const db = await readDb()
  return db.users.find((u) => u.email.toLowerCase() === email.toLowerCase())
}

export async function findUserById(id: string): Promise<StoredUser | undefined> {
  const db = await readDb()
  return db.users.find((u) => u.id === id)
}

export async function findUserByRefreshToken(refreshToken: string): Promise<StoredUser | undefined> {
  const db = await readDb()
  return db.users.find((u) => u.refreshToken === refreshToken)
}

export async function createUser(input: {
  email: string
  passwordHash: string
  displayName: string
}): Promise<StoredUser> {
  const db = await readDb()

  const user: StoredUser = {
    id: crypto.randomUUID(),
    email: input.email,
    passwordHash: input.passwordHash,
    displayName: input.displayName,
    createdAt: new Date().toISOString(),
  }

  db.users.unshift(user)
  await writeDb(db)
  return user
}

export async function setUserRefreshToken(userId: string, refreshToken?: string): Promise<void> {
  const db = await readDb()
  const user = db.users.find((u) => u.id === userId)
  if (!user) return
  user.refreshToken = refreshToken
  await writeDb(db)
}
