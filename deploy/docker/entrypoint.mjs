import { spawn } from 'node:child_process'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { networkInterfaces } from 'node:os'
import { join } from 'node:path'

function readHttpsUrl(name, value, { allowPath = false } = {}) {
  if (value === undefined || value.trim() === '') throw new Error(`${name} is required`)
  const url = new URL(value)
  if (url.protocol !== 'https:' || url.username !== '' || url.password !== '' || url.search !== '' || url.hash !== '') {
    throw new Error(`${name} must be an HTTPS URL without credentials, query, or fragment`)
  }
  if (!allowPath && url.pathname !== '/') throw new Error(`${name} must be an HTTPS origin without a path`)
  if (allowPath && !url.pathname.endsWith('/')) url.pathname += '/'
  return url
}

const uouoworkOrigin = readHttpsUrl('UOUOWORK_ORIGIN', process.env.UOUOWORK_ORIGIN)
const publicUrl = readHttpsUrl('DSH_PUBLIC_URL', process.env.DSH_PUBLIC_URL, { allowPath: true })
const port = process.env.DSH_PORT ?? '3080'
const containerHost = Object.values(networkInterfaces())
  .flatMap((addresses) => addresses ?? [])
  .find((address) => !address.internal && (address.family === 'IPv4' || address.family === 4))?.address
if (containerHost === undefined) throw new Error('Could not find a non-loopback IPv4 address for the DSH container')
if (!/^[1-9]\d{0,4}$/.test(port) || Number(port) > 65535) throw new Error('DSH_PORT must be between 1 and 65535')

const dshHome = process.env.DSH_HOME ?? '/var/lib/dsh'
await mkdir(dshHome, { recursive: true })
const templatePath = new URL('../templates/uouowork-web.patch.yml', import.meta.url)
const template = await readFile(templatePath, 'utf8')
const placeholder = 'https://uouo.example.com'
if (!template.includes(placeholder)) throw new Error('Uouo.work patch template is missing its origin placeholder')
const patchPath = join(dshHome, 'uouowork-web.patch.yml')
await writeFile(patchPath, template.replace(placeholder, uouoworkOrigin.origin), { mode: 0o600 })

const child = spawn('dsh', [
  '--profile', 'web',
  '--patch', patchPath,
  '--no-open',
  '--host', containerHost,
  '--port', port,
  '--public-url', publicUrl.href,
  '--trusted-host', publicUrl.host,
], {
  cwd: process.env.DSH_WORKSPACE ?? '/workspace',
  env: { ...process.env, DSH_HOME: dshHome, HOME: dshHome },
  stdio: 'inherit',
})

for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, () => child.kill(signal))
}

child.on('error', (error) => {
  process.stderr.write(`dsh container failed to start: ${error.message}\n`)
  process.exitCode = 1
})
child.on('exit', (code, signal) => {
  process.exitCode = code ?? (signal === null ? 1 : 128)
})
