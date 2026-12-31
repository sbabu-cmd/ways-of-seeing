import { chromium } from "playwright-core";
import axe from "axe-core";
import assert from "node:assert/strict";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { readFileSync } from "node:fs";
const browser = await chromium.launch(
  process.env.CHROME_BIN
    ? { executablePath: process.env.CHROME_BIN }
    : { channel: "chrome" },
);
try {
  for (const [width, height] of [
    [320, 640],
    [390, 844],
    [1440, 930],
  ]) {
    const page = await browser.newPage({
      viewport: { width, height },
      isMobile: width < 600,
      hasTouch: width < 600,
    });
    page.setDefaultTimeout(5000);
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.goto(pathToFileURL(resolve("outputs/index.html")).href);
    await page.evaluate(
      "(()=>{" + readFileSync("tests/gallery.js", "utf8") + "})()",
    );
    await page.reload();
    await page.mouse.move(100,150)
    assert.ok(await page.locator("#pupil").getAttribute("transform"))
    await page.locator("#lumnus>summary").click()
    await page.locator("#wipe").press("ArrowRight")
    assert.equal(await page.locator("#wipe").inputValue(),"51")
    await page.selectOption("#sampleState",{label:"Disabled"})
    assert.ok(await page.locator("#variant").isDisabled())
    await page.locator("#cornell>summary").click()
    await page.locator("#tree summary").first().click()
    await page.getByText("Field safety checklist",{exact:true}).click()
    assert.match(await page.locator("#result").textContent(),/Found it/)
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true)
    await page.getByRole("button",{name:"Research",exact:true}).click()
    assert.equal(await page.locator("#lumnus").isVisible(),false)
    await page.evaluate(()=>{filterProjects("All");scrollTo(0,0)})
    await page.reload();
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.addScriptTag({ content: axe.source });
    const key = (k) => page.keyboard.press(k);
    const focus = () => page.evaluate(() => document.activeElement.id);
    async function audit() {
      const problems = await page.evaluate(async () =>
        (await axe.run()).violations.map((v) => [
          v.id,
          v.nodes.map((n) => n.target),
        ]),
      );
      assert.deepEqual(problems, []);
    }
    assert.match(
      await page.locator("main").ariaSnapshot(),
      /button "Turn the kaleidoscope"/,
    );
    await audit();
    await key("Tab");
    assert.equal(await focus(), "aboutButton");
    await key("Enter");
    assert.equal(await focus(),"experience");
    await page.evaluate(()=>scrollTo(0,0));
    await page.locator("main canvas").focus();
    await page.mouse.move(30, 300);
    await page.locator("main canvas").hover();
    assert.equal(await page.evaluate(() => t), 0);
    await key("Enter");
    assert.notEqual(await page.evaluate(() => t), 0);
    await key("ArrowLeft");
    assert.equal(await page.evaluate(() => stage.getAnimations().length), 0);
    await key("Tab");
    await key("Enter");
    await page.locator("#project").waitFor();
    await audit();
    await page.locator("#tabs button").nth(2).focus();
    await key("Enter");
    await page.locator("#more").focus();await key("Enter");
    assert.equal(await focus(), "parksHeading");
    await page.waitForSelector("#land.mapped");
    await key("Tab");
    assert.equal(await focus(), "browse");
    await key("Enter");
    assert.equal(await focus(), "park");
    assert.match(
      await page.locator("#note").ariaSnapshot(),
      /combobox "Choose a park"/,
    );
    const photos = await page.evaluate(async () => {
      const urls = [];
      for (const option of park.options) {
        park.selectedIndex = option.index;
        park.dispatchEvent(new Event("change"));
        const image = new Image();
        image.src = getComputedStyle(note, "::before").backgroundImage.slice(
          5,
          -2,
        );
        await image.decode();
        urls.push(image.src);
      }
      return urls;
    });
    assert.equal(new Set(photos).size, 19);
    await page.selectOption("#park", { label: "Yosemite" });
    assert.match(
      await page.locator("#entries").innerText(),
      /Curry Village Pizza Deck/,
    );
    await audit();
    await key("Escape");
    assert.equal(await focus(), "browse");
    assert.deepEqual(errors, []);
    console.log("PASS", width, height);
    await page.close();
  }
} finally {
  await browser.close();
}
