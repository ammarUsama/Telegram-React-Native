# Updating an already-working Windows project
Close the current Metro server (Ctrl+C). Keep android/, node_modules/ and Gradle caches. Do not run prebuild --clean.

The course20_update ZIP includes the complete source, assets, docs and README at its root. Replace the old src and docs directories (back them up outside the project first), then extract the update ZIP into the existing project root. The source folder must now have exactly 20 *Screen.js files. There is no need to run npm ci again because package.json and its lockfile have not changed.

Start Metro and open the existing debug app, or compile a release build for the video. See README.md.
