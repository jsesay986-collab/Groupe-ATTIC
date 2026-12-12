import { readFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

function findPlaceholders(value, path = 'record') {
  if (typeof value === 'string') return /\[[^\]]+\]/.test(value) ? [path] : []
  if (Array.isArray(value)) return value.flatMap((item, index) => findPlaceholders(item, `${path}[${index}]`))
  if (value && typeof value === 'object') {
    return Object.entries(value).flatMap(([key, item]) => findPlaceholders(item, `${path}.${key}`))
  }
  return []
}

export function validateContentRecords({ packages, subsidiaries, legalDocuments }) {
  const errors = []
  for (const item of packages) {
    if (!item.published) continue
    const placeholders = findPlaceholders(item, item.id)
    if (placeholders.length > 0) errors.push(`${item.id} is published with placeholders: ${placeholders.join(', ')}`)
    if (item.id === 'package-4' && !/^#[0-9a-f]{6}$/i.test(item.colour)) {
      errors.push(`${item.id} must specify its green colour as a six-digit hex value`)
    }
  }
  for (const item of subsidiaries) {
    if (!item.active) continue
    const placeholders = findPlaceholders(item, item.id)
    if (placeholders.length > 0) errors.push(`${item.id} is active with placeholders: ${placeholders.join(', ')}`)
  }
  for (const item of legalDocuments) {
    if (item.status !== 'approved') continue
    const placeholders = findPlaceholders(item, item.id)
    if (placeholders.length > 0) errors.push(`${item.id} is approved with placeholders: ${placeholders.join(', ')}`)
  }
  return errors
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const contentDirectory = new URL('../content/', import.meta.url)
  const [packages, subsidiaries, legalDocuments] = await Promise.all([
    readFile(new URL('packages.json', contentDirectory), 'utf8').then(JSON.parse),
    readFile(new URL('subsidiaries.json', contentDirectory), 'utf8').then(JSON.parse),
    readFile(new URL('legal-documents.json', contentDirectory), 'utf8').then(JSON.parse),
  ])
  const errors = validateContentRecords({ packages, subsidiaries, legalDocuments })
  if (errors.length > 0) {
    console.error(errors.join('\n'))
    process.exitCode = 1
  } else {
    console.log('Content status check passed.')
  }
}
