import { readdirSync, readFileSync } from 'node:fs'
import assert from 'node:assert/strict'

const records = JSON.parse(readFileSync('data/pubmed.json', 'utf8'))
const seen = new Set()
let count = 0
for (const name of readdirSync('content/blog').filter(file => file.endsWith('.md'))) {
  const text = readFileSync('content/blog/' + name, 'utf8')
  for (const [, label, id] of text.matchAll(/\[([^\]\n]+)\]\(https:\/\/pubmed\.ncbi\.nlm\.nih\.gov\/(\d+)\/?\)/g)) {
    const record = records[id]
    assert.ok(record?.title && record.labels.includes(label), name + ' needs source review for PMID ' + id + ' (' + label + ')')
    seen.add(id)
    count++
  }
  assert.equal((text.match(/pubmed\.ncbi\.nlm\.nih\.gov\//g) || []).length, (text.match(/\]\(https:\/\/pubmed\.ncbi\.nlm\.nih\.gov\/\d+\/?\)/g) || []).length, name + ' contains an unrecognised PubMed link')
}
console.log(count + ' PubMed links checked against ' + seen.size + ' article records')
