import { createInterface } from 'node:readline'

const lines = []
for await (const line of createInterface({ input: process.stdin })) {
  if (!/^Co-authored-by:/i.test(line)) {
    lines.push(line)
  }
}

while (lines.length > 0 && lines[lines.length - 1] === '') {
  lines.pop()
}

process.stdout.write(`${lines.join('\n')}\n`)
