const fs = require('fs')
const { spawnSync } = require('child_process')

if (fs.existsSync('.git')) {
  console.log('Installing husky hooks...')
  const res = spawnSync('npx', ['husky', 'install'], { stdio: 'inherit' })
  process.exit(res.status)
} else {
  console.log('.git not found — skipping husky install')
}
