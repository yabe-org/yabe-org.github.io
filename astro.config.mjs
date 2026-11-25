// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
	integrations: [
		starlight({
			title: 'yabe',
			social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/yabe-org' }],
			sidebar: [
				{
					label: 'Getting Started',
					items: [{ autogenerate: { directory: 'getting-started' } }],
				},
				{
					label: 'Documentation',
					items: [{ autogenerate: { directory: 'documentation' } }],
				},
			],
		}),
	],
});
