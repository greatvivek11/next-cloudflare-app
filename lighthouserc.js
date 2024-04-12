module.exports = {
  ci: {
    collect: {
      staticDistDir: './.vercel/output/static',
      chromePath: '/Applications/Brave Browser.app/Contents/MacOS/Brave Browser',
      settings: {
        chromeFlags: [
          '--headless',
          '--disable-gpu',
          '--no-sandbox',
          '--disable-dev-shm-usage',
        ],
        skipJsErrors: true,
        onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'],
        formFactor: 'desktop',
        screenEmulation: {
          mobile: false,
          width: 1366,
          height: 768,
        },
        // screenEmulationMethod: 'css-media-queries',
        // throttlingMethod: 'simulate',
        // throttling: {
        //   cpuSlowdownMultiplier: 1,
        //   requestLatencyMs: 50,
        // },
        // disableStorageReset: true,
        // skipAudits: ['unminified-css', 'unminified-javascript'],
        // skipThirdPartyRequests: true,
        // skipClientHintHeaders: true,
        // skipDeviceEmulation: true,
        // skipUserAgent: true,
        // skipCPUThrottling: true,
        // skipCPUIdle: true,
        // skipMemoryThrottling: true,
        // skipThrottling: true,
        // skipWaiting: true,
        // waitForDebugger: true,
        // waitForDebuggerOnStart: true,
        // waitForInitialPage: true,
        // waitForDebuggerOnPort: 9229,
        // port: 9229,
        // headless: true,
        // devtools: true,
        // channel: 'chrome',
        // outputDir: './.vercel/output',
        // outputMode: 'file',
        // outputPath: './.vercel/output/static',
        // path: '/lighthouse',
      }
    },
    assert: {
      preset: 'lighthouse:recommended',
      assertions: {
        'categories:performance': ['error', { minScore: 0.8 }],
        'categories:accessibility': ['error', { minScore: 0.8 }],
        'categories:best-practices': ['error', { minScore: 0.8 }],
        'categories:seo': ['error', { minScore: 0.8 }],
      }
    },
    upload: {
      target: 'temporary-public-storage',
    },
  },
};
