const assert = require("node:assert/strict")
const fs = require("node:fs")
const ts = require("typescript")
const vm = require("node:vm")
const source = fs.readFileSync("src/app/(website)/_components/landing/marketplace/featured-books.ts", "utf8")
const context = { exports: {} }
vm.runInNewContext(ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText, context)
const { selectFeaturedBooks } = context.exports
const book = (id, title, type = "physical") => ({ id, title, type })
const result = selectFeaturedBooks([
  book(3, "کتاب مدرسه معنوی"),
  book(5, "کتاب دیگر"),
  book(2, "کتاب شكر گزاري"),
  book(1, "کتاب تحول در ارتباط با خدا"),
  book(4, "شکرگزاری", "digital"),
])
assert.deepEqual(Array.from(result, x => x.id), [1, 2, 3])
assert.equal(selectFeaturedBooks([]).length, 0)
assert.equal(selectFeaturedBooks([book(4, "شکرگزاری", "digital")]).length, 0)
console.log("Featured book order, Persian title matching, missing and digital books: passed")
