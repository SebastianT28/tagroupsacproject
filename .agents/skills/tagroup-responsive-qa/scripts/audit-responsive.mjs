#!/usr/bin/env node
/**
 * TAGROUP S.A.C. — Zero-Dependency Responsive & Touch-Target Auditor
 * Sweeps a live URL across Mobile (390x844), Tablet Portrait (768x1024),
 * Tablet Landscape (1024x768), and Desktop (1440x900) using local Chrome CDP.
 *
 * Usage:
 *   node audit-responsive.mjs [url] [optional-screenshot-dir]
 */

import { spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const targetUrl = process.argv[2] || "http://localhost:3000/";
const screenshotDir = process.argv[3] ? path.resolve(process.argv[3]) : null;

if (screenshotDir) {
  fs.mkdirSync(screenshotDir, { recursive: true });
}

const CHROME_CANDIDATES = [
  process.env.CHROME_PATH,
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "google-chrome",
  "chromium",
].filter(Boolean);

const chromeBin = CHROME_CANDIDATES.find((candidate) => {
  if (!candidate.includes("\\") && !candidate.includes("/")) return true;
  return fs.existsSync(candidate);
});

if (!chromeBin) {
  console.error("Chrome binary not found. Set CHROME_PATH environment variable.");
  process.exit(1);
}

const PORT = 9345;
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function waitForDevTools(port) {
  for (let i = 0; i < 40; i++) {
    try {
      const res = await fetch(`http://127.0.0.1:${port}/json/list`);
      const targets = await res.json();
      const page = targets.find((t) => t.type === "page");
      if (page?.webSocketDebuggerUrl) return page.webSocketDebuggerUrl;
    } catch {}
    await sleep(250);
  }
  throw new Error("Timed out waiting for Chrome DevTools Protocol.");
}

function createCDP(wsUrl) {
  const ws = new WebSocket(wsUrl);
  let id = 0;
  const pending = new Map();
  const runtimeErrors = [];

  ws.onmessage = (ev) => {
    const msg = JSON.parse(ev.data.toString());
    if (msg.method === "Runtime.exceptionThrown") {
      runtimeErrors.push(
        msg.params?.exceptionDetails?.text || "Runtime.exceptionThrown"
      );
    }
    if (msg.method === "Runtime.consoleAPICalled" && msg.params?.type === "error") {
      const text = (msg.params.args || [])
        .map((a) => a.value ?? a.description ?? "")
        .join(" ");
      runtimeErrors.push(text.slice(0, 180));
    }
    if (msg.id && pending.has(msg.id)) {
      const { resolve, reject } = pending.get(msg.id);
      pending.delete(msg.id);
      if (msg.error) reject(new Error(msg.error.message));
      else resolve(msg.result);
    }
  };

  const ready = new Promise((res, rej) => {
    ws.onopen = res;
    ws.onerror = rej;
  });

  const send = async (method, params = {}) => {
    await ready;
    const reqId = ++id;
    return new Promise((resolve, reject) => {
      pending.set(reqId, { resolve, reject });
      ws.send(JSON.stringify({ id: reqId, method, params }));
    });
  };

  return { send, runtimeErrors, close: () => ws.close() };
}

const VIEWPORTS = [
  { tag: "m390", width: 390, height: 844, dpr: 2, mobile: true, checkTouch: true },
  { tag: "t768", width: 768, height: 1024, dpr: 2, mobile: true, checkTouch: true },
  { tag: "t1024", width: 1024, height: 768, dpr: 2, mobile: true, checkTouch: true },
  { tag: "d1440", width: 1440, height: 900, dpr: 1, mobile: false, checkTouch: false },
];

const tmpProfile = fs.mkdtempSync(path.join(os.tmpdir(), "tagroup-qa-"));
const chrome = spawn(
  chromeBin,
  [
    `--remote-debugging-port=${PORT}`,
    `--user-data-dir=${tmpProfile}`,
    "--headless=new",
    "--disable-gpu",
    "--no-first-run",
    "--no-default-browser-check",
    "--window-size=1440,900",
    targetUrl,
  ],
  { stdio: "ignore" }
);

let hasFailures = false;

try {
  const wsUrl = await waitForDevTools(PORT);
  const cdp = createCDP(wsUrl);
  await cdp.send("Page.enable");
  await cdp.send("Runtime.enable");
  await sleep(2000);

  const report = {};

  for (const vp of VIEWPORTS) {
    await cdp.send("Emulation.setDeviceMetricsOverride", {
      width: vp.width,
      height: vp.height,
      deviceScaleFactor: vp.dpr,
      mobile: vp.mobile,
    });
    await cdp.send("Page.reload");
    await sleep(1600);

    // Scroll sweep to trigger progressive ScrollReveal animations
    await cdp.send("Runtime.evaluate", {
      awaitPromise: true,
      expression: `(async () => {
        const bottom = document.documentElement.scrollHeight - window.innerHeight;
        const step = Math.max(300, Math.floor(window.innerHeight * 0.75));
        for (let y = 0; y <= bottom + step; y += step) {
          window.scrollTo({ top: Math.min(y, bottom), behavior: "instant" });
          await new Promise((r) => setTimeout(r, 80));
        }
        window.scrollTo({ top: 0, behavior: "instant" });
        await new Promise((r) => setTimeout(r, 450));
      })()`,
    });

    const evalRes = await cdp.send("Runtime.evaluate", {
      returnByValue: true,
      expression: `(() => {
        const width = document.documentElement.clientWidth;
        const overflow = Math.max(0, document.documentElement.scrollWidth - width);
        const controls = "a[href], button, input:not([type=hidden]), select, textarea, summary, [role=button], [role=link], [role=checkbox], [role=switch], [role=tab], [tabindex]:not([tabindex='-1'])";
        const smallTargets = [...document.querySelectorAll(controls)]
          .filter((node) => !node.closest("[aria-hidden='true'], [inert]") && node.checkVisibility({ visibilityProperty: true }))
          .filter((node) => !(node.tagName === "A" && getComputedStyle(node).display === "inline" && node.closest("p, li, dd, td, blockquote, figcaption") && !node.closest("nav") && node.parentElement.textContent.trim().length > node.textContent.trim().length))
          .map((node) => [node, node.getBoundingClientRect()])
          .filter(([, box]) => box.width > 0 && box.height > 0 && (box.width < 44 || box.height < 44))
          .filter(([node]) => ![...(node.labels ?? [])].some((label) => {
            const box = label.getBoundingClientRect();
            return label.checkVisibility({ visibilityProperty: true }) && getComputedStyle(label).pointerEvents !== "none" && box.width >= 44 && box.height >= 44;
          }))
          .map(([node, box]) => \`\${node.tagName.toLowerCase()} "\${(node.getAttribute("aria-label") || node.textContent || "").trim().slice(0, 40)}" \${Math.round(box.width)}x\${Math.round(box.height)}\`);
        return { width, overflow, smallTargets };
      })()`,
    });

    const value = evalRes.result?.value || {
      width: vp.width,
      overflow: -1,
      smallTargets: [],
    };
    const relevantSmall = vp.checkTouch ? value.smallTargets : [];
    if (value.overflow > 0 || relevantSmall.length > 0) {
      hasFailures = true;
    }

    report[vp.tag] = {
      overflow: value.overflow,
      smallTargets: relevantSmall,
    };

    if (screenshotDir) {
      const { data } = await cdp.send("Page.captureScreenshot", {
        format: "png",
        fromSurface: true,
      });
      fs.writeFileSync(
        path.join(screenshotDir, `${vp.tag}_top.png`),
        Buffer.from(data, "base64")
      );
    }
  }

  if (cdp.runtimeErrors.length > 0) {
    hasFailures = true;
  }

  console.log(
    JSON.stringify(
      {
        url: targetUrl,
        status: hasFailures ? "FAIL" : "PASS",
        viewports: report,
        runtimeErrors: cdp.runtimeErrors,
      },
      null,
      2
    )
  );
  try {
    await cdp.send("Browser.close");
  } catch {}
  cdp.close();
} finally {
  chrome.kill();
  await sleep(250);
  try {
    fs.rmSync(tmpProfile, {
      recursive: true,
      force: true,
      maxRetries: 5,
      retryDelay: 150,
    });
  } catch {}
}

process.exit(hasFailures ? 1 : 0);
