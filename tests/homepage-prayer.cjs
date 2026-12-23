const assert = require("node:assert/strict")
const fs = require("node:fs")
const ts = require("typescript")
const vm = require("node:vm")
const React = require("react")
const { renderToStaticMarkup } = require("react-dom/server")

function loadComponent(path) {
  const context = {
    exports: {},
    require(name) {
      if (name === "@/components/media/WaveformAudioPlayer") {
        return { default: props => React.createElement("audio", { src: props.src, preload: "none" }) }
      }
      return require(name)
    },
  }
  const source = fs.readFileSync(path, "utf8")
  vm.runInNewContext(ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX },
  }).outputText, context)
  return context.exports.default
}

const SupportOptions = loadComponent("src/app/(website)/_components/landing/support/LandingSupportOptions.tsx")
const Prayer = loadComponent("src/app/(website)/_components/landing/support/LandingPrayerExcerpt.tsx")
const supportContent = {
  support_heading: "Support",
  support_description: "Independent text",
  support_is_visible: true,
  support_audio: null,
}
const prayerContent = {
  hero_heading: "Prayer",
  hero_subtitle: "Description",
  hero_description: "<script>unsafe</script>",
  hero_is_visible: true,
  hero_audio: null,
}
const renderSupport = value => renderToStaticMarkup(React.createElement(SupportOptions, { content: value }))
const renderPrayer = value => renderToStaticMarkup(React.createElement(Prayer, { content: value }))
const support = renderSupport(supportContent)
const prayer = renderPrayer(prayerContent)
assert.ok(support.includes("همراهی با طریق شکرگزاری"))
assert.ok(support.includes("Support"))
assert.ok(support.includes("Independent text"))
assert.ok(prayer.includes("Prayer"))
assert.ok(prayer.includes("Description"))
assert.ok(!prayer.includes("<script>"))
assert.ok(!prayer.includes("<audio"))
assert.ok(renderPrayer({ ...prayerContent, hero_audio: "/prayer.mp3" }).includes('src="/prayer.mp3"'))
assert.ok(support.includes("md:grid-cols-2"))
assert.ok(!support.includes("Prayer"))
const hidden = renderSupport({ ...supportContent, support_is_visible: false })
assert.equal(hidden, "")
const page = fs.readFileSync("src/app/(website)/page.tsx", "utf8")
assert.ok(page.indexOf("<LandingPrayerExcerpt") < page.indexOf("<LandingIntro"))
assert.ok(page.indexOf("<LandingIntro") < page.indexOf("<LandingSupportOptions"))
const layout = fs.readFileSync("src/app/layout.tsx", "utf8")
assert.ok(!layout.includes("SplashScreen"))
assert.ok(!layout.includes("splash-screen"))
console.log("Independent prayer and support cards, editable support content, placement: passed")
