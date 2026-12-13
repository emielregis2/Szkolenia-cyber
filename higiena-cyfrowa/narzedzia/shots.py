import sys, asyncio
from playwright.async_api import async_playwright
src, out = sys.argv[1], sys.argv[2]
async def snap(pg, path):
    await pg.set_viewport_size({"width":1100,"height":900}); await pg.wait_for_timeout(100)
    h = await pg.evaluate("document.documentElement.scrollHeight")
    await pg.set_viewport_size({"width":1100,"height":max(900,h)}); await pg.wait_for_timeout(150)
    await pg.screenshot(path=path)
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
        pg = await b.new_page(viewport={"width":1100,"height":900}, device_scale_factor=2)
        await pg.goto("file://"+src+"/index.html"); await pg.wait_for_timeout(500)
        n = await pg.evaluate("Content.screens.length")
        k = 0
        for i in range(n):
            kind = await pg.evaluate(f"Content.screens[{i}].kind")
            if kind == "test":
                nq = await pg.evaluate("Content.test.questions.length")
                for q in range(nq):
                    c = await pg.evaluate(f"Content.test.questions[{q}].correct")
                    await pg.click(f".test-opt[data-index='{c}']"); await pg.wait_for_timeout(150)
                    await snap(pg, f"{out}/{k:02d}.png"); k += 1
                    await pg.click("#testNext"); await pg.wait_for_timeout(200)
                continue
            await pg.evaluate("window.scrollTo(0,0)")
            await snap(pg, f"{out}/{k:02d}.png"); k += 1
            if kind == "result": break
            await pg.click("#nextBtn"); await pg.wait_for_timeout(250)
        await b.close()
        print(k)
asyncio.run(main())
