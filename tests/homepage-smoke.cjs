const assert = require("node:assert/strict")

async function json(path) {
  const response = await fetch(`http://127.0.0.1:8000/v1${path}`, { signal: AbortSignal.timeout(15000) })
  assert.equal(response.status, 200, path)
  return response.json()
}

async function main() {
  const [landing, homepage, slider, courses] = await Promise.all([
    json("/pages/landing/"), json("/pages/homepage-sections/"), json("/pages/home-slider/"), json("/courses/list/?type=online"),
  ])
  assert.ok(landing.introduction_text.length > 100 && landing.introduction_text.length < 500)
  assert.ok(landing.hero_description.includes("بارالها"))
  assert.ok(Object.hasOwn(landing, "hero_audio"))
  assert.ok(landing.hero_audio)
  const dailyConversations = homepage.sections.find(section => section.key === "daily_conversations")?.courses ?? []
  assert.equal(dailyConversations.length, 4)
  assert.ok(dailyConversations.some(course => course.title.includes("مدرسه معنوی")))
  assert.ok(landing.special_courses.some(course => course.title.includes("مدرسه معنوی")))
  const [evening, about] = await Promise.all([
    json("/courses/detail/2/"), json("/pages/about-us/"),
  ])
  assert.equal(evening.has_presenting, true)
  if (!evening.has_access) assert.ok(!evening.presenting_url)
  assert.ok(about.about_video && !about.about_video.includes(".svg"))
  const coursePage = await fetch("http://127.0.0.1:3000/courses/2", { signal: AbortSignal.timeout(30000) })
  const courseHtml = await coursePage.text()
  assert.ok(courseHtml.includes("ورود به جلسه آنلاین"))
  assert.equal(slider.items.filter(item => item.is_active).length, 3)
  assert.ok(courses.results.length >= 4)
  const links = new Set(["/", "/sessions", "/support", "/gratitude-wall", ...slider.items.map(item => item.primary_button_url)])
  for (const search of ["تحول در ارتباط با خدا", "شکرگزاری", "مدرسه معنوی"]) {
    const products = await json(`/shop/products/?search=${encodeURIComponent(search)}&type=physical`)
    const book = products.results.find(item => item.type === "physical" && item.title.includes(search))
    assert.ok(book, search)
    links.add(`/marketplace/${book.id}/${book.slug}`)
  }
  for (const path of links) {
    const response = await fetch(`http://127.0.0.1:3000${path}`, { signal: AbortSignal.timeout(30000) })
    assert.equal(response.status, 200, path)
    const html = await response.text()
    if (path === "/") {
      assert.ok(!html.includes("برنامه و زمان جلسات آنلاین"))
      assert.ok(html.includes("گفت‌وگوهای روزانه"))
      assert.ok(!html.includes("کمپین‌های حمایتی جاری"))
      assert.ok(html.includes("همراهی با طریق شکرگزاری"))
    }
  }
  console.log(`Homepage API, introduction, 3 slides, 4 courses, 3 books and ${links.size} navigation URLs: passed`)
}

main().catch(error => { console.error(error); process.exitCode = 1 })
