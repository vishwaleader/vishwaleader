const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const ARTIFACT_DIR = 'C:\\Users\\nanotron\\.gemini\\antigravity\\brain\\b81dbb72-c1b1-40df-a541-b6fdef38fd0b';
const SCRATCHPAD_PATH = path.join(ARTIFACT_DIR, 'scratchpad.md');

function updateScratchpad(status, steps, observations) {
  const content = `# Antigravity Playwright Browser Scratchpad

**Target**: Google Search ("opendev-labs")  
**Browser Engine**: Playwright Chromium (Visible Desktop Ghost Mode)  
**Status**: ${status}  
**Last Updated**: ${new Date().toLocaleTimeString()}  

---

### Executed Actions
${steps.map((s, idx) => `${idx + 1}. **${s.action}**: ${s.detail}`).join('\n')}

---

### Live Observations & Extracted State
${observations.map(o => `- ${o}`).join('\n')}
`;
  fs.writeFileSync(SCRATCHPAD_PATH, content, 'utf8');
}

(async () => {
  const steps = [];
  const observations = [];

  steps.push({ action: 'Launch Visible Browser', detail: 'Spawning Chromium in desktop foreground (1280x850)' });
  updateScratchpad('Launching Browser...', steps, observations);

  const browser = await chromium.launch({
    headless: false,
    args: [
      '--window-size=1280,850',
      '--window-position=120,60',
      '--start-maximized=false',
      '--no-default-browser-check'
    ]
  });

  const context = await browser.newContext({
    viewport: { width: 1240, height: 780 }
  });

  const page = await context.newPage();

  // Injected glowing ghost cursor with click ring animation
  await page.addInitScript(() => {
    window.addEventListener('DOMContentLoaded', () => {
      const cursor = document.createElement('div');
      cursor.id = 'ghost-cursor';
      cursor.style.position = 'fixed';
      cursor.style.width = '24px';
      cursor.style.height = '24px';
      cursor.style.borderRadius = '50%';
      cursor.style.backgroundColor = 'rgba(239, 68, 68, 0.85)';
      cursor.style.border = '2px solid #ffffff';
      cursor.style.boxShadow = '0 0 16px rgba(239, 68, 68, 1), 0 0 30px rgba(239, 68, 68, 0.6)';
      cursor.style.pointerEvents = 'none';
      cursor.style.zIndex = '2147483647';
      cursor.style.transition = 'transform 0.12s ease-out, background-color 0.15s';
      cursor.style.transform = 'translate(-50%, -50%)';
      cursor.style.top = '0px';
      cursor.style.left = '0px';
      cursor.style.display = 'block';
      document.body.appendChild(cursor);

      window.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
      });

      window.addEventListener('mousedown', (e) => {
        cursor.style.transform = 'translate(-50%, -50%) scale(0.65)';
        cursor.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
        
        // Ripple effect
        const ripple = document.createElement('div');
        ripple.style.position = 'fixed';
        ripple.style.left = e.clientX + 'px';
        ripple.style.top = e.clientY + 'px';
        ripple.style.width = '10px';
        ripple.style.height = '10px';
        ripple.style.borderRadius = '50%';
        ripple.style.border = '3px solid rgba(239, 68, 68, 0.9)';
        ripple.style.transform = 'translate(-50%, -50%)';
        ripple.style.pointerEvents = 'none';
        ripple.style.zIndex = '2147483646';
        ripple.style.transition = 'all 0.5s ease-out';
        document.body.appendChild(ripple);
        
        requestAnimationFrame(() => {
          ripple.style.width = '60px';
          ripple.style.height = '60px';
          ripple.style.opacity = '0';
        });
        setTimeout(() => ripple.remove(), 600);
      });

      window.addEventListener('mouseup', () => {
        cursor.style.transform = 'translate(-50%, -50%) scale(1)';
        cursor.style.backgroundColor = 'rgba(239, 68, 68, 0.85)';
      });
    });
  });

  // Step 1: Open Google
  steps.push({ action: 'Navigate to Google', detail: 'Opening https://www.google.com' });
  updateScratchpad('Navigating to Google...', steps, observations);

  await page.goto('https://www.google.com', { waitUntil: 'domcontentloaded', timeout: 30000 });
  await page.waitForTimeout(1200);

  const initialTitle = await page.title();
  observations.push(`Navigated to Google (Page title: "${initialTitle}")`);

  // Handle any Google consent dialog if it appears
  const consentButtons = await page.$$('button:has-text("Accept all"), button:has-text("I agree"), button:has-text("Accept"), div[role="none"] button');
  for (const btn of consentButtons) {
    if (await btn.isVisible()) {
      const box = await btn.boundingBox();
      if (box) {
        await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2, { steps: 15 });
        await page.waitForTimeout(400);
        await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
        await page.waitForTimeout(1000);
        break;
      }
    }
  }

  // Step 2: Locate Search Box
  steps.push({ action: 'Locate Search Bar', detail: 'Finding search input element and moving ghost cursor' });
  updateScratchpad('Locating search input...', steps, observations);

  const searchInput = await page.waitForSelector('textarea[name="q"], input[name="q"]', { state: 'visible', timeout: 10000 });
  const searchBox = await searchInput.boundingBox();

  if (searchBox) {
    // Smoothly glide mouse cursor to search box
    const targetX = searchBox.x + searchBox.width / 3;
    const targetY = searchBox.y + searchBox.height / 2;

    await page.mouse.move(targetX, targetY, { steps: 25 });
    await page.waitForTimeout(400);
    await page.mouse.click(targetX, targetY);
    await page.waitForTimeout(500);

    // Step 3: Type query like a ghost typing on keyboard
    const query = 'opendev-labs';
    steps.push({ action: 'Ghost Typing', detail: `Typing "${query}" with realistic keystroke cadence` });
    updateScratchpad(`Typing "${query}"...`, steps, observations);

    for (const char of query) {
      await page.keyboard.type(char, { delay: Math.floor(Math.random() * 80) + 100 });
    }
    await page.waitForTimeout(700);

    // Step 4: Press Enter to submit search
    steps.push({ action: 'Execute Search', detail: 'Pressing Enter key to trigger Google search' });
    updateScratchpad('Submitting search...', steps, observations);

    await page.keyboard.press('Enter');
    await page.waitForLoadState('domcontentloaded');
    await page.waitForTimeout(2000);

    const resultTitle = await page.title();
    observations.push(`Search results loaded: "${resultTitle}"`);

    // Step 5: Smooth scroll down the search results
    steps.push({ action: 'Smooth Scroll', detail: 'Traversing top search results' });
    updateScratchpad('Inspecting search results...', steps, observations);

    for (let i = 0; i < 4; i++) {
      await page.mouse.wheel(0, 350);
      await page.waitForTimeout(800);
    }
    await page.waitForTimeout(1000);

    // Capture top results text
    const resultHeadings = await page.$$eval('h3', els => els.slice(0, 5).map(e => e.innerText.trim()).filter(Boolean));
    observations.push(`Top Results Found:\n    ${resultHeadings.map((h, i) => `${i + 1}. ${h}`).join('\n    ')}`);

    // Step 6: Scroll back up for clean screenshot
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'smooth' }));
    await page.waitForTimeout(1200);

    // Step 7: Take high-resolution screenshot
    const screenshotPath = path.join(ARTIFACT_DIR, 'google_search_opendev_labs.png');
    await page.screenshot({ path: screenshotPath, fullPage: false });

    steps.push({ action: 'Capture Screenshot', detail: `Saved visual snapshot to ${screenshotPath}` });
    observations.push(`Captured screenshot of search results.`);

    // Give user 6 seconds to view the open window live on screen
    steps.push({ action: 'Complete', detail: 'Live demonstration completed successfully.' });
    updateScratchpad('Completed (Idle)', steps, observations);

    console.log('[Ghost Automation] Successfully searched Google for "opendev-labs" and captured screenshot!');
    await page.waitForTimeout(6000);
  }

  await browser.close();
})();
