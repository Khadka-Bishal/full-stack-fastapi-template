
import sys
from playwright.sync_api import sync_playwright

def main():
    url = sys.argv[1]
    out = sys.argv[2]
    with sync_playwright() as p:
        b = p.chromium.launch()
        page = b.new_page(viewport={"width": 1280, "height": 800})
        try:
            page.goto(url, wait_until="networkidle", timeout=15000)
            page.wait_for_timeout(1000)
        except Exception as e:
            print(f"Warning during navigation: {e}")
        page.screenshot(path=out)
        b.close()

if __name__ == "__main__":
    main()
