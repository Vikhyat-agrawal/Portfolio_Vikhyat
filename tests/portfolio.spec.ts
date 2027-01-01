import { test, expect } from "@playwright/test"
import { mkdirSync } from "node:fs"
import content from "../data/portfolio.json"

const routes = ["/", "/about", "/projects", "/experience", "/credentials", "/contact", "/resume",
  ...content.projects.map(project => "/projects/" + project.slug)]

test("navigation, theme persistence and keyboard access", async ({ page }, testInfo) => {
  await page.goto("/")
  await page.keyboard.press("Tab")
  await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused()
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark")
  await page.getByRole("button", { name: "Switch to light theme" }).click()
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light")
  await page.reload()
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light")
  await page.getByRole("button", { name: "Switch to dark theme" }).click()
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark")
  if (testInfo.project.name === "mobile") {
    const toggle = page.getByRole("button", { name: "Open navigation" })
    await toggle.click()
    await expect(page.getByRole("navigation", { name: "Main navigation" })).toBeVisible()
    await page.keyboard.press("Escape")
    await expect(page.getByRole("navigation", { name: "Main navigation" })).toBeHidden()
    await toggle.click()
  }
  await page.getByRole("navigation", { name: "Main navigation" }).getByRole("link", { name: "Projects", exact: true }).click()
  await expect(page).toHaveURL(/\/projects$/)
  await expect(page.getByRole("heading", { name: "Selected engineering work" })).toBeVisible()
  if (testInfo.project.name === "mobile") await page.getByRole("button", { name: "Open navigation" }).click()
  await expect(page.getByRole("navigation", { name: "Main navigation" }).getByRole("link", { name: "Projects" })).toHaveAttribute("aria-current", "page")
})

test("all routes render without WebGL or client exceptions", async ({ page }) => {
  const errors: string[] = []
  page.on("pageerror", error => errors.push(error.message))
  page.on("console", message => {
    if (message.type() === "error" && /hydration|did not match|server rendered|#418/i.test(message.text())) errors.push(message.text())
  })
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext
    Object.defineProperty(HTMLCanvasElement.prototype, "getContext", {
      value: function (this: HTMLCanvasElement, type: string, ...args: unknown[]) {
        if (/webgl|experimental-webgl/i.test(type)) return null
        return Reflect.apply(original, this, [type, ...args])
      },
    })
  })
  for (const route of routes) {
    const response = await page.goto(route)
    expect(response?.status(), route).toBe(200)
    await expect(page.locator("main h1"), route).toHaveCount(1)
    await expect(page.locator('link[rel="canonical"]'), route).toHaveCount(1)
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
    expect(overflow, route).toBeLessThanOrEqual(1)
  }
  expect(errors).toEqual([])
})

test("project links and images are available", async ({ page, request }) => {
  await page.goto("/projects")
  for (const project of content.projects) {
    await expect(page.getByRole("link", { name: project.title, exact: true }).first()).toHaveAttribute("href", "/projects/" + project.slug)
    await page.getByRole("link", { name: project.title, exact: true }).first().click()
    await expect(page.getByRole("heading", { level: 1, name: project.title })).toBeVisible()
    await page.goBack()
    const response = await request.get("/projects/" + project.slug)
    expect(response.status()).toBe(200)
    if ("image" in project && project.image) {
      const image = await request.get(project.image)
      expect(image.status(), project.image).toBe(200)
      expect(image.headers()["content-type"]).toMatch(/^image\//)
    }
  }
  const missing = await request.get("/projects/not-a-project")
  expect(missing.status()).toBe(404)
})

test("every main navigation destination opens", async ({ page }, testInfo) => {
  await page.goto("/")
  for (const [label, route] of [["About", "/about"], ["Projects", "/projects"], ["Experience", "/experience"],
    ["Credentials", "/credentials"], ["Contact", "/contact"], ["Home", "/"]]) {
    if (testInfo.project.name === "mobile") await page.getByRole("button", { name: "Open navigation" }).click()
    await page.getByRole("navigation", { name: "Main navigation" }).getByRole("link", { name: label, exact: true }).click()
    await expect(page).toHaveURL(new RegExp(route + "$"))
  }
})

test("résumé and contact links work without sending mail", async ({ page, request }) => {
  const pdf = await request.get("/resume.pdf")
  expect(pdf.status()).toBe(200)
  expect((await pdf.body()).subarray(0, 4).toString()).toBe("%PDF")
  await page.goto("/")
  const downloadPromise = page.waitForEvent("download")
  await page.getByRole("link", { name: "Download Résumé" }).click()
  const download = await downloadPromise
  expect(download.suggestedFilename()).toBe("resume.pdf")
  await page.goto("/contact")
  await expect(page.getByRole("link", { name: content.email })).toHaveAttribute("href", "mailto:" + content.email)
  for (const url of [content.github, content.linkedin, content.leetcode]) {
    await expect(page.locator('a[href="' + url + '"]').first()).toBeVisible()
  }
})

test("contact call to action opens the message form", async ({ page }) => {
  await page.goto("/")
  await page.getByRole("link", { name: "Contact Vikhyat" }).click()
  await expect(page).toHaveURL(/\/contact#message$/)
  await expect(page.getByRole("heading", { name: "Send a message" })).toBeVisible()
  await expect(page.getByLabel("Name", { exact: true })).toBeVisible()
  await expect(page.getByLabel("Email", { exact: true })).toBeVisible()
  await expect(page.getByLabel("Message", { exact: true })).toBeVisible()
})

test("capture responsive pages for review", async ({ page }, testInfo) => {
  mkdirSync("test-results/screenshots", { recursive: true })
  await page.goto("/")
  await page.locator("img").evaluateAll(images => images.forEach(image => { (image as HTMLImageElement).loading = "eager" }))
  await page.waitForLoadState("networkidle")
  await expect.poll(() => page.locator("img").evaluateAll(images => images.every(image => {
    const img = image as HTMLImageElement
    return img.complete && img.naturalWidth > 0
  }))).toBe(true)
  await page.screenshot({ path: "test-results/screenshots/home-" + testInfo.project.name + ".png", fullPage: true })
  await page.getByRole("button", { name: "Switch to light theme" }).click()
  await page.screenshot({ path: "test-results/screenshots/light-" + testInfo.project.name + ".png", fullPage: true })
  await page.goto("/projects/drivewise")
  await page.screenshot({ path: "test-results/screenshots/case-" + testInfo.project.name + ".png", fullPage: true })
})
