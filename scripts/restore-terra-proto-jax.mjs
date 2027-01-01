import fs from 'node:fs'
import path from 'node:path'

const rootDir = path.join(import.meta.dirname, '..')
const sourceDir = path.join(rootDir, 'vendor', 'terra-proto-jax')
const protoDir = path.join(
	rootDir,
	'node_modules',
	'@terra-money',
	'terra.proto',
)
const targetDir = path.join(protoDir, 'jax')
const files = ['tx.js', 'tx.d.ts', 'tx.js.map']

/**
 * feather.js 1.2.1 still imports `@terra-money/terra.proto/jax/tx`, but
 * terra.proto 4 dropped the jax modules. Restore them after install.
 */
function restoreTerraProtoJax() {
	if (!fs.existsSync(protoDir)) {
		return
	}

	fs.mkdirSync(targetDir, { recursive: true })

	for (const file of files) {
		fs.copyFileSync(path.join(sourceDir, file), path.join(targetDir, file))
	}
}

restoreTerraProtoJax()
