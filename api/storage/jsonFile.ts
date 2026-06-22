import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const dataDir = path.join(__dirname, '..', '.data')

export async function readJson<T>(fileName: string, fallback: T): Promise<T> {
  try {
    const content = await fs.readFile(path.join(dataDir, fileName), 'utf-8')
    return JSON.parse(content) as T
  } catch {
    return fallback
  }
}

export async function writeJson<T>(fileName: string, value: T): Promise<void> {
  await fs.mkdir(dataDir, { recursive: true })
  await fs.writeFile(path.join(dataDir, fileName), JSON.stringify(value, null, 2), 'utf-8')
}

