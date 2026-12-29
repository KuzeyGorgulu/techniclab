import { defineConfig } from '@playwright/test'
export default defineConfig({
  testDir:'./e2e', workers:1, timeout:300_000, expect:{timeout:12000},
  use:{baseURL:'http://127.0.0.1:5173',viewport:{width:1440,height:900},launchOptions:{args:['--enable-unsafe-swiftshader']}},
  webServer:{command:'npm run dev -- --port 5173 --strictPort',url:'http://127.0.0.1:5173',reuseExistingServer:true,timeout:60000}
})
