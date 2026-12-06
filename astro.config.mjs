import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

// 결과물은 미리 만들어진 HTML 이다. 움직이는 부품만 React 로 붙는다.
// 하위 폴더에 올릴 때는 SITE_BASE=/폴더이름/ 을 주고 빌드한다 (깃허브 페이지: /sfau-site/)
export default defineConfig({
  base: process.env.SITE_BASE || '/',
  integrations: [react()],
  server: { port: 8801, host: '127.0.0.1' },
  devToolbar: { enabled: false },
});
