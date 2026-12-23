import node from "@astrojs/node";
import react from "@astrojs/react";
import { defineConfig } from "astro/config";

export default defineConfig({
	integrations: [
		react(),
		{
			name: "importmap-externals",
			hooks: {
				"astro:build:setup": ({ updateConfig }) => {
					updateConfig({
						environments: {
							client: {
								build: {
									rollupOptions: {
										output: {
											// Nais blokkerer URL-er som inneholder /internal på ansatt-domenene.
											chunkFileNames: "_astro/chunk-[name].[hash].js",
										},
										external: [
											"react",
											"react/jsx-runtime",
											"react-dom",
											"react-dom/client",
											"scheduler",
										],
									},
								},
							},
						},
					});
				},
			},
		},
	],
	output: "server",
	adapter: node({
		mode: "standalone",
	}),
	security: {
		allowedDomains: [
			{ hostname: "utbetalingsportalen.intern.dev.nav.no", protocol: "https" },
			{ hostname: "utbetalingsportalen.ansatt.dev.nav.no", protocol: "https" },
			{
				hostname: "utbetalingsportalen-qx.intern.dev.nav.no",
				protocol: "https",
			},
			{
				hostname: "utbetalingsportalen-qx.ansatt.dev.nav.no",
				protocol: "https",
			},
			{ hostname: "utbetalingsportalen.intern.nav.no", protocol: "https" },
			{ hostname: "utbetalingsportalen.ansatt.nav.no", protocol: "https" },
		],
	},
});
