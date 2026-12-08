# FlexMusic Website

Official Android download website source. This repository contains only the public static website, not the Android app or backend source.

The download button is disabled until a verified signed release is available. Host `index.html`, `style.css`, `release.js`, and `release.json` on the same HTTPS origin. Never publish private signing keys, API keys, or debug APKs.

For a tested release, upload the signed APK first and update `release.json` with `packageName` (`com.flexmusic.app`), `versionCode`, `versionName`, `notes`, `apkUrl` (absolute same-origin HTTPS URL), `sizeBytes` (exact APK byte size), and `sha256` (lowercase digest). Keep `{"available":false}` until release checks and device testing pass. The website validates manifest fields, not the APK signature itself; Android verifies the APK during installation.

No hosting or release is active yet.
