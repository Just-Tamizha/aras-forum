// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { starlightBasePath } from "starlight-base-path";
import starlightLinksValidator from 'starlight-links-validator'
import mermaid from 'astro-mermaid';
const args = process.argv.slice(2);
const port= 4000;
/** @type {Record<string, string>} */
const parsedArgs = {};
for (let i = 0; i < args.length; i++) {
	const arg = args[i];
	if (!arg.startsWith('--')) continue;
	if (arg.includes('=')) {
		const eqIndex = arg.indexOf('=');
		const key = arg.slice(2, eqIndex);
		if (!key) continue;
		parsedArgs[key] = arg.slice(eqIndex + 1);
	}
}
let site = `http://localhost:${port}`; let base = '/';
if (Object.hasOwn(parsedArgs, "target")) {
	if (!Object.hasOwn(parsedArgs, "site") || !Object.hasOwn(parsedArgs, "base")) {
		console.error("Error: When using --target, you must also provide --site and --base arguments.");
		process.exit(1);
	}
	else {
		site = parsedArgs["site"];
		base = parsedArgs["base"];
	}
}
export default defineConfig({
	site, base,
	integrations: [
		mermaid({
			theme: 'forest',
			autoTheme: true
		}),
		starlight({
			title: 'Aras Forum',
			favicon: '/favicon.svg',
			social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/Just-Tamizha/aras-forum' }],
			sidebar: [
				{
					label: 'Get Started',
					slug: 'get-started',
				},
				{
					label: 'Introduction',
					items: [{ autogenerate: { directory: 'introduction' } }],
				},
				{
					label: 'Development',
					items: [{ autogenerate: { directory: 'development' } }],
				},
				{
					label: 'Guides',
					items: [{ autogenerate: { directory: 'guides' } }],
				},
				{
					label: 'Reference',
					items: [{ autogenerate: { directory: 'reference' } }],
				},
				{
					label: 'Concepts',
					items: [{ autogenerate: { directory: 'concepts' } }],
				},
			],
			customCss: [
				// Relative path to your custom CSS file
				'@fontsource/poppins/400.css',
				'./src/styles/custom.css',
			],
			plugins: [starlightBasePath(), starlightLinksValidator()],
		}),
	],
	// Port Configuration for the development server. Default is 4321
	server: { port: port },
});
