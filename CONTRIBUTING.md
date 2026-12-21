# Contributing

This guide provides instructions for contributing to this Capacitor plugin.

## Developing

### Local Setup

1. Fork and clone the repo.
1. Use Node 24 and run `npm ci` in the repository root.

    ```shell
    npm ci
    ```

1. Install SwiftLint if you're on macOS.

    ```shell
    brew install swiftlint
    ```

### Scripts

#### `npm run build`

Build the plugin web assets and generate plugin API documentation using TypeDoc.

It will compile the TypeScript code from `src/` into ESM JavaScript in `dist/esm/`. These files are used in apps with bundlers when your plugin is imported.

Then, Rollup will bundle the code into a single file at `dist/plugin.js`. This file is used in apps without bundlers by including it as a script in `index.html`.

#### `npm test`

Build the plugin, check its public declarations with strict TypeScript settings and run the Node tests for native card events and the web fallback. The tests mock Adyen Web and the native bridge. They do not contact a merchant account.

#### `npm run verify`

Build the iOS plugin and run Android builds, JVM tests and web verification. For iOS unit tests, run the following command with an installed simulator name.

```bash
xcodebuild -scheme FoodelloCapacitorAdyen -destination 'platform=iOS Simulator,name=iPhone 17' test
```

See the [example setup](example/README.md) to build the consumer app and sync its native projects.

This is useful to run in CI to verify that the plugin builds for all platforms.

#### `npm run lint` / `npm run fmt`

These commands cover the plugin, Node scripts and tests, and Swift sources in the plugin and example. Run `npm --prefix example run lint` for the example’s React code and configuration files.

This template is integrated with ESLint, Prettier, and SwiftLint. Using these tools is completely optional, but the [Capacitor Community](https://github.com/capacitor-community/) strives to have consistent code style and structure for easier cooperation.

## Publishing

There is a `prepublishOnly` hook in `package.json` which prepares the plugin before publishing, so all you need to do is run:

```shell
npm publish
```

> **Note**: The [`files`](https://docs.npmjs.com/cli/v7/configuring-npm/package-json#files) array in `package.json` specifies which files get published. If you rename files/directories or add files elsewhere, you may need to update it.
