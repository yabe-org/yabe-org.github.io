// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
  prefetch: { prefetchAll: true, defaultStrategy: 'viewport' },
  experimental: {
    clientPrerender: true,
  },
	integrations: [
		starlight({
			title: 'yabe',
			social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/yabe-org' }],
			sidebar: [
				{
					label: 'Getting Started',
					items: [
            'getting-started/installation',
          ],
				},
				{
					label: 'Documentation',
					items: [
            'documentation/how-to-configure',
            'documentation/dispatchers',
            'documentation/keybinds',
            'documentation/events',
          ],
				},
			],
      components: {
        Hero: './src/components/Hero.astro',
      },
      customCss: ['./src/style.css'],
		}),
	],
});
