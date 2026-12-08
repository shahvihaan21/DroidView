# Product Specification

## Summary
DroidView is a Windows-first desktop application for inspecting web interfaces in a configurable mobile-sized Chromium viewport. It reduces friction in responsive web development without claiming to reproduce all Android hardware or OS behaviour.

## Target users
Frontend/full-stack developers, students learning responsive development, designers reviewing layouts, and developers testing local web applications.

## V1 scope
- Desktop application with one primary preview surface.
- Explicit HTTP/HTTPS URL entry, prioritizing localhost and loopback development servers.
- Loading, invalid URL, unavailable server, and navigation error states.
- Configurable viewport width/height, device pixel ratio, orientation, and a small curated device-profile set.
- Mouse interaction, scrolling, and supported touch emulation.
- Refresh and basic navigation.
- Preserve existing project-side HMR/live reload; do not recreate a second dev-server system.
- Console messages, uncaught JavaScript errors, navigation/resource failures where feasible.
- Chromium DevTools access where feasible.

## Explicitly out of scope for V1
Full Android OS/AVD emulation, native Android app execution, Android Studio replacement, physical-phone pairing or control, cloud hosting/accounts, multi-device synchronized previews, and replacing the developer's web server.

## Core user journey
1. Developer starts their own development server.
2. Opens DroidView and enters its local URL.
3. Page loads in a mobile viewport.
4. Developer selects a device preset or custom dimensions.
5. Existing HMR updates the page as code changes.
6. Developer inspects errors or opens deeper Chromium debugging tools.

## Quality requirements
Responsive startup and preview loading; understandable failures; minimal maintained dependencies; CI testability; isolated preview content; reproducible Windows packaging.

## Success criteria
A developer can load a local web page, configure its mobile viewport, interact with it, see live updates from the existing server, and inspect common browser errors in a reproducible Windows build.

## Limitations
A virtual viewport cannot guarantee physical-device GPU behaviour, OEM browser differences, native APIs, sensors, installed fonts, OS UI, or every touch/keyboard behaviour. Real-device testing remains necessary for release-critical validation.
