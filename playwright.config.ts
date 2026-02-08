import { defineConfig, devices } from '@playwright/test';
import * as dotenv from 'dotenv';

dotenv.config();

// LambdaTest credentials from .env
const LT_USERNAME = process.env.LT_USERNAME;
const LT_ACCESS_KEY = process.env.LT_ACCESS_KEY;

// LambdaTest Playwright WebSocket URL
const LT_GRID = `wss://${LT_USERNAME}:${LT_ACCESS_KEY}@cdp.lambdatest.com/playwright?capabilities=`;

export default defineConfig({
  timeout: 120000,
  retries: 0,
  workers: 3, // parallel execution
  reporter: [['html', { outputFolder: 'playwright-report' }]],

  // Define multiple projects for parallel execution
  projects: [
    {
      name: 'Windows 10 Chrome',
      use: {
        browserName: 'chromium',
        channel: 'chrome',
        viewport: { width: 1280, height: 720 },
        connectOptions: {
          wsEndpoint: LT_GRID + encodeURIComponent(JSON.stringify({
            platform: 'Windows 10',
            browserName: 'Chrome',
            browserVersion: 'latest',
            'LT:Options': {
              name: 'Playwright Test - Windows Chrome',
              build: 'Playwright LambdaTest Demo',
              w3c: true,
              network: true,
              video: true,        // LambdaTest cloud video
              console: true,      // capture console logs
            }
          }))
        }
      }
    },
    {
      name: 'Linux Chrome',
      use: {
        browserName: 'chromium',
        channel: 'chrome',
        viewport: { width: 1280, height: 720 },
        connectOptions: {
          wsEndpoint: LT_GRID + encodeURIComponent(JSON.stringify({
            platform: 'Linux',
            browserName: 'Chrome',
            browserVersion: 'latest',
            'LT:Options': {
              name: 'Playwright Test - Linux Chrome',
              build: 'Playwright LambdaTest Demo',
              w3c: true,
              network: true,
              video: true,
              console: true,
            }
          }))
        }
      }
    }
  ],

  use: {
    baseURL: process.env.BASE_URL || 'https://www.testmuai.com/selenium-playground/',
    screenshot: 'on',
    video: 'off', // Use LambdaTest video; disable local video to avoid ffmpeg error
    trace: 'on-first-retry',
  },
});
