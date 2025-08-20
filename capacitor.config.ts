import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.mukesh.chatboard',
  appName: 'chatboard',
  webDir: 'public', // doesn't matter since we're using server.url
  server: {
    url: 'https://your-app.vercel.app', // 👈 replace with your Vercel URL
    cleartext: true
  }
};

export default config;
