# javascript--spidermonkey--run-button README

This is a simple extension that adds a play/run button to the top right of the editor window for `.js` and `.ts` files. When you click the button, the current file is run in the terminal using the `js` or `node` command. This is useful for running TypeScript/JavaScript files in the terminal.

Javascript files (`.js`) files will be run using Spidermonkey.  Spidermonkey is FireFox's JavaScript engine.

TypeScript files (`.ts`) are run directly using Node.js. No global npm packages are required.

## Requirements
For TypeScript, Node.js must be installed and available on the path. Use Node.js 22.18 or later in the Node 22 series; Node.js 24.12 or later is recommended. Check the installed version with `node -v`.

Node.js strips types but does not type-check or use `tsconfig.json`. It does not support TypeScript syntax requiring transformation, such as enums, and does not run `.tsx` files. See the [Node.js TypeScript documentation](https://nodejs.org/api/typescript.html) for details.

For JavaScript, this extension requires the SpiderMonkey JavaScript engine to be installed on your system and on the path. A command 'Install and Setup Spidermonkey' is provided in the command palette to help you install SpiderMonkey.

When opening a new terminal, the extension waits for VS Code shell integration before running the file. If shell integration is unavailable, it warns and runs the command after a short wait; the command may then appear twice.

# github
https://github.com/zachtsch/js-spidermoney-vs-code-extension

## Publishing

The GitHub Actions Publish workflow uses Marketplace trusted publishing, not a
personal access token. The Marketplace policy must allow this repository and
`.github/workflows/publish.yml`, with no environment specified.

Push a `vMAJOR.MINOR.PATCH` tag on `main` matching the version in `package.json`
to publish. The workflow can also be run manually with an existing tag. Since it
installs dependencies from that tag, the tag must include a version of `vsce`
that supports trusted publishing.

# Install and Setup Spidermonkey

This command will install SpiderMonkey on your system and add it to your path.  It behaves differently depending on your operating system.

## Windows
Downloads the SpiderMonkey shell from the pinned Firefox 140.13.0 ESR release, verifies the ZIP file against Mozilla's published SHA-256 checksum, and unzips it in `C:\spidermonkey`. Then it updates your **user** `Path` so future terminals can find `js`. Finally it removes the `.zip` file.

If you already had VS Code or a terminal open, you may need to open a new terminal or restart VS Code before `js` is available as a plain command there.  You may even need to restart Windows.

## Mac
Installs Homebrew, adds `brew` to your path and then runs `brew install spidermonkey`.  Requires your password.  Leaves Homebrew installed.

## Linux
Automated installation from this extension is unsupported at this time. Please install SpiderMonkey manually. 
