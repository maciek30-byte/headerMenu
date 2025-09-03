import {defineConfig} from 'vite'
import react from '@vitejs/plugin-react'
import svgr from "vite-plugin-svgr"

// https://vite.dev/config/
export default defineConfig({
    plugins: [react(),
        svgr({
            include: ['**/*.svg?react'],
            svgrOptions: {
                // DX & a11y:
                titleProp: true,     // <Icon title="Add" />
                ref: true,           // forward ref to <svg> (tooltips/measurements)
                // Output:
                icon: true,          // remove width/height; size via props (uses viewBox)
                memo: true,          // React.memo around components
                expandProps: 'end',  // props at the end => easier to override className, etc.
                // Styling: enforce currentColor on fills/strokes
                replaceAttrValues: {'#000': 'currentColor', '#000000': 'currentColor'},
                // Keep output tidy:
                prettier: false,
                // Run SVGO with your config file (see below)
                svgo: true,
                svgoConfig: {
                    // Fallback if no external svgo.config.js is found
                    plugins: [
                        {
                            name: 'preset-default', params: {
                                overrides: {
                                    removeViewBox: false,
                                    removeUnknownsAndDefaults: false,
                                    cleanupIDs: false
                                }
                            }
                        },
                        {name: 'removeDimensions'}
                    ]
                }
            }
        })
    ],
})
