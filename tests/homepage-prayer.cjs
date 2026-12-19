const assert = require("node:assert/strict")
const fs = require("node:fs")
const ts = require("typescript")
const vm = require("node:vm")
const React = require("react")
const { renderToStaticMarkup } = require("react-dom/server")

const source = fs.readFileSync("src/app/(website)/_components/landing/support/LandingSupportOptions.tsx", "utf8")
const context = {
  exports: {},
  require(name) {
    if (name === "@/components/media/WaveformAudioPlayer") {
      return { default: props => React.createElement("audio", { src: props.src, preload: "none" }) }
    }
    return require(name)
  },
}
vm.runInNewContext(ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX },
}).outputText, context)
const Prayer = context.exports.default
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
const fallback = render({ ...content, hero_audio: "/prayer.mp3", hero_is_visible: false })
assert.ok(fallback.includes("حمایت مالی"))
assert.ok(!fallback.includes("/prayer.mp3"))
const layout = fs.readFileSync("src/app/layout.tsx", "utf8")
assert.ok(!layout.includes("SplashScreen"))
assert.ok(!layout.includes("splash-screen"))
console.log("Prayer excerpt rendering, optional audio, fallback cards and splash removal: passed")
