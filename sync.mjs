import {createHash} from "node:crypto"
import {readFileSync,writeFileSync,existsSync,readdirSync,unlinkSync} from "node:fs"
import assert from "node:assert/strict"

const root = "skills/allobrio-integration/"
async function get(path) {
  const response = await fetch("https://allobrio.com/"+path,{redirect:"error", signal:AbortSignal.timeout(20000)})
  if(!response.ok) throw Error(path+" "+response.status)
  return response.text()
}
const manifest = JSON.parse(await get(root+"manifest.json"))
assert.ok(manifest["SKILL.md"] && manifest["references/openapi.json"])
const hash = data => createHash("sha256").update(data).digest("hex")
const files = new Map()
for(const [file,digest] of Object.entries(manifest)){
  assert.match(file,/^(SKILL\.md|references\/(openapi\.json|[a-z0-9-]+\.md))$/)
  const local = existsSync(root+file) ? readFileSync(root+file,"utf8") : ""
  const data = hash(local) === digest ? local : await get(root+file)
  assert.equal(hash(data),digest,file)
  files.set(file,data)
}
const spec = JSON.parse(files.get("references/openapi.json"))
assert.deepEqual(spec,JSON.parse(await get("developers/openapi.json")))
const skill = files.get("SKILL.md")
assert.match(skill,/^---\nname: allobrio-integration\n/)
let count = 0
for(const [path, methods] of Object.entries(spec.paths)){
  for(const [method, op] of Object.entries(methods)){
    if(!op["x-scope"]) continue
    const name=method.toUpperCase()+" "+path
    assert.ok(skill.includes("| `"+name+"` | `"+op["x-scope"]+"` |"),name)
    assert.ok(files.get("references/"+path.split("/")[1]+".md").includes("## "+name+"\n"))
    count++
  }
}
assert.ok(count>0)
for(const [file,data] of files) writeFileSync(root+file,data)
for(const file of readdirSync(root+"references")){
  if(/^[a-z0-9-]+\.md$/.test(file) && !files.has("references/"+file)) unlinkSync(root+"references/"+file)
}
console.log(count+" operations verified")
