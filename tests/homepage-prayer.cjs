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

const Prayer = loadComponent("src/app/(website)/_components/landing/support/LandingPrayerExcerpt.tsx")
const SupportOptions = loadComponent("src/app/(website)/_components/landing/support/LandingSupportOptions.tsx")
const content = {
  hero_heading: "Prayer",
  hero_subtitle: "Description",
  hero_description: "<script>unsafe</script>",
  hero_is_visible: true,
  hero_audio: null,
}
const render = value => renderToStaticMarkup(React.createElement(Prayer, { content: value }))
const textOnly = render(content)
assert.ok(textOnly.includes("Prayer"))
assert.ok(textOnly.includes("Description"))
assert.ok(!textOnly.includes("<script>"))
assert.ok(!textOnly.includes("<audio"))
assert.ok(render({ ...content, hero_audio: "/prayer.mp3" }).includes('src="/prayer.mp3"'))
assert.ok(textOnly.includes("whitespace-pre-line"))
const support = renderToStaticMarkup(React.createElement(SupportOptions))
assert.ok(support.includes("کمپین‌های حمایتی"))
assert.ok(support.includes("حمایت مالی"))
const hidden = render({ ...content, hero_audio: "/prayer.mp3", hero_is_visible: false })
assert.ok(!hidden.includes("Prayer"))
assert.ok(!hidden.includes("/prayer.mp3"))
const page = fs.readFileSync("src/app/(website)/page.tsx", "utf8")
assert.ok(page.indexOf("<LandingPrayerExcerpt") < page.indexOf("<LandingIntro"))
const layout = fs.readFileSync("src/app/layout.tsx", "utf8")
assert.ok(!layout.includes("SplashScreen"))
assert.ok(!layout.includes("splash-screen"))
console.log("Prayer card placement/rendering, optional audio, separate support cards and splash removal: passed")
