import { rmSync, mkdirSync, existsSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const docsDir = join(root, 'docs')

if (existsSync(docsDir)) {
  rmSync(docsDir, { recursive: true, force: true })
}
mkdirSync(docsDir, { recursive: true })
