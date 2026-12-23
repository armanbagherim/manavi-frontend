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
const content = {
  hero_heading: "Prayer",
  hero_subtitle: "Description",
  hero_description: "<script>unsafe</script>",
  hero_is_visible: true,
  hero_audio: null,
}
const render = value => renderToStaticMarkup(React.createElement(SupportOptions, { content: value }))
const textOnly = render(content)
assert.ok(textOnly.includes("همراهی با طریق شکرگزاری"))
assert.ok(textOnly.includes("Prayer"))
assert.ok(textOnly.includes("Description"))
assert.ok(!textOnly.includes("<script>"))
assert.ok(!textOnly.includes("<audio"))
assert.ok(render({ ...content, hero_audio: "/prayer.mp3" }).includes('src="/prayer.mp3"'))
assert.ok(textOnly.includes("whitespace-pre-line"))
assert.ok(textOnly.includes("md:grid-cols-2"))
assert.ok(!textOnly.includes("کمپین‌های حمایتی"))
const hidden = render({ ...content, hero_audio: "/prayer.mp3", hero_is_visible: false })
assert.equal(hidden, "")
const page = fs.readFileSync("src/app/(website)/page.tsx", "utf8")
assert.ok(page.indexOf("<LandingSupportOptions") < page.indexOf("<LandingIntro"))
const layout = fs.readFileSync("src/app/layout.tsx", "utf8")
assert.ok(!layout.includes("SplashScreen"))
assert.ok(!layout.includes("splash-screen"))
console.log("Support prayer card layout, editable text/audio, placement and splash removal: passed")
