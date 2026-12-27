import test from "node:test"
import assert from "node:assert/strict"
import { collectCatalogPage } from "../src/lib/course-catalog.ts"

const course = (id, slug) => ({ id, slug })
const upstream = [
  [course(3, "کارگاههای-شکرگزاری"), course(1, "گفت-و-گوهای-صبحگاهی-577"), course(2, "گفت-و-گوهای-عصرگاهی")],
  [course(12, "دوره-مدرسه-معنوی-912411"), course(15, "دوره-شکرگزاری-و-قدرت-ایمان-84442"), course(6, "other-6")],
  [course(11, "other-11"), course(5, "other-5"), course(16, "other-16")],
  [course(4, "other-4"), course(1, "different-course-with-reused-id")],
]
const fetchPage = async page => ({count: 11, next: page < upstream.length ? String(page + 1) : null, previous: null, results: upstream[page-1]})

test("catalog spans empty filtered page, preserves extras and reused IDs, and repaginates", async () => {
  const first = await collectCatalogPage(fetchPage, 1)
  const second = await collectCatalogPage(fetchPage, 2)
  assert.equal(first.count, 6)
  assert.equal(second.count, 6)
  assert.deepEqual(first.results.map(c=>c.id), [1,6,11])
  assert.deepEqual(second.results.map(c=>c.id), [5,16,4])
  assert.equal(first.next, "2")
  assert.equal(second.next, null)
  assert.equal(second.previous, "1")
})

test("catalog with only relocated results is empty and has no next page", async () => {
  const result = await collectCatalogPage(async () => ({count:1,next:null,previous:null,results:[course(15, "دوره-شکرگزاری-و-قدرت-ایمان-84442")]}))
  assert.equal(result.count, 0)
  assert.deepEqual(result.results, [])
  assert.equal(result.next, null)
})
