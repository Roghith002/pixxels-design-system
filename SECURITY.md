# Security

## Reporting a problem

If you find a security problem in Pixxels, please email **roghith002@gmail.com** instead of opening a public issue. Include what you found, the package and version, and the steps to reproduce it. You will get a reply as soon as I can, and I will tell you when it is fixed.

## What is covered

- `@pixxels/react`, `@pixxels/tokens`, `@pixxels/icons` and `@pixxels/web`
- The documentation site and its build

## Supported versions

Only the latest release of each package gets fixes.

## How the project stays safe

- Packages publish only their built files and the licence. No source maps, tests or config.
- The site loads no third-party scripts, fonts or trackers, and has no forms that send data.
- Dependencies are checked with `pnpm audit` and kept up to date.
