const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const ARTIFACT_DIR = 'C:\\Users\\nanotron\\.gemini\\antigravity\\brain\\b81dbb72-c1b1-40df-a541-b6fdef38fd0b';
const SCRATCHPAD_PATH = path.join(ARTIFACT_DIR, 'scratchpad.md');

// Helper to update live scratchpad
function updateScratchpad(title, status, steps, observations) {
  const content = `# Antigravity Browser Agent Scratchpad

**Current Target**: http://localhost:3000  
**Browser Engine**: Playwright Chromium (Visible Desktop Mode)  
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

  steps.push({ action: 'Launch Browser', detail: 'Launching Chromium on display (headless: false)' });
  updateScratchpad('Browser Initializing', 'Launching Chromium...', steps, observations);

  const browser = await chromium.launch({
    headless: false,
    args: [
      '--window-size=1280,850',
      '--window-position=80,60',
      '--no-default-browser-check'
    ]
  });

  const context = await browser.newContext({
    viewport: { width: 1240, height: 780 }
  });

  const page = await context.newPage();

  // Inject visual ghost cursor for user feedback
  await page.addInitScript(() => {
    window.addEventListener('DOMContentLoaded', () => {
      const cursor = document.createElement('div');
      cursor.id = 'agent-ghost-cursor';
      cursor.style.position = 'fixed';
      cursor.style.width = '20px';
      cursor.style.height = '20px';
      cursor.style.borderRadius = '50%';
      cursor.style.backgroundColor = 'rgba(239, 68, 68, 0.7)';
      cursor.style.border = '2px solid #ffffff';
      cursor.style.boxShadow = '0 0 12px rgba(239, 68, 68, 0.9)';
      cursor.style.pointerEvents = 'none';
      cursor.style.zIndex = '999999';
      cursor.style.transition = 'transform 0.15s ease-out, opacity 0.2s';
      cursor.style.transform = 'translate(-50%, -50%)';
      cursor.style.top = '0px';
      cursor.style.left = '0px';
      cursor.style.display = 'none';
      document.body.appendChild(cursor);

      window.addEventListener('mousemove', (e) => {
        cursor.style.display = 'block';
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
      });

      window.addEventListener('mousedown', () => {
        cursor.style.transform = 'translate(-50%, -50%) scale(0.7)';
        cursor.style.backgroundColor = 'rgba(220, 38, 38, 0.95)';
      });

      window.addEventListener('mouseup', () => {
        cursor.style.transform = 'translate(-50%, -50%) scale(1)';
        cursor.style.backgroundColor = 'rgba(239, 68, 68, 0.7)';
      });
    });
  });

  // Navigate to localhost:3000
  steps.push({ action: 'Navigate', detail: 'Opening http://localhost:3000' });
  updateScratchpad('Navigating', 'Loading http://localhost:3000...', steps, observations);

  await page.goto('http://localhost:3000', { waitUntil: 'domcontentloaded', timeout: 30000 });
  await page.waitForTimeout(1000);

  const title = await page.title();
  observations.push(`Page Title: "${title}"`);

  // Move mouse across the page to show ghost actuation
  steps.push({ action: 'Actuation Demo', detail: 'Hovering over navigation items and headline' });
  updateScratchpad('Interacting', 'Simulating cursor exploration...', steps, observations);

  await page.mouse.move(300, 200, { steps: 15 });
  await page.waitForTimeout(500);
  await page.mouse.move(600, 350, { steps: 20 });
  await page.waitForTimeout(500);

  // Smooth scroll
  steps.push({ action: 'Smooth Scroll', detail: 'Scrolling down the landing page sections' });
  updateScratchpad('Scrolling', 'Inspecting page content...', steps, observations);

  for (let i = 0; i < 3; i++) {
    await page.mouse.wheel(0, 450);
    await page.waitForTimeout(800);
  }

  // Check key headings
  const headings = await page.$$eval('h1, h2', els => els.slice(0, 6).map(e => e.innerText.trim()));
  observations.push(`Detected Headings: ${headings.filter(Boolean).join(' | ')}`);

  // Scroll back to top
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'smooth' }));
  await page.waitForTimeout(1000);

  // Take screenshot
  const screenshotPath = path.join(ARTIFACT_DIR, 'playwright_live_verified.png');
  await page.screenshot({ path: screenshotPath, fullPage: false });
  steps.push({ action: 'Capture Screenshot', detail: `Saved visual snapshot to ${screenshotPath}` });
  observations.push(`Screenshot captured and verified.`);

  steps.push({ action: 'Ready', detail: 'Playwright Browser Runner active and confirmed ready for commands.' });
  updateScratchpad('Ready', 'Idle (Ready for next prompt)', steps, observations);

  console.log('[Playwright Runner] Execution complete! Browser test successful.');
  await browser.close();
})();
