# Flamapp Image Processor - AI Agent Instructions

## Project Overview

**Flamapp** is a dual-platform image processing application combining Android NDK/OpenCV with a TypeScript web interface. This hybrid architecture requires understanding cross-platform data flows, JNI marshalling, and algorithm implementations across native and JavaScript contexts.

**Key Insight:** Data flows from UI → processing layer → native code (Android) or canvas renderer (Web). Changes to algorithms must maintain compatibility with both platforms' execution models.

---

## Architecture: The Three-Layer Model

### Layer 1: Presentation (UI)
- **Android:** `MainActivity.java` with OpenCV Mat objects wrapped in ImageView
- **Web:** `ui.ts` UIController → Canvas 2D context → real-time pixel manipulation
- **Critical Pattern:** Both platforms expose `processImage()` operations; algorithms must work on raw pixel data (`ImageData` in Web, `Mat` in Android)

### Layer 2: Processing Logic
- **Android:** Native C++ in `flamapp_native.cpp` (JNI bridge via `NativeImageProcessor.java`)
- **Web:** `imageProcessor.ts` with pure TypeScript implementations
- **Key Difference:** Android delegates heavy operations to C++; Web implements algorithms directly in TypeScript for simplicity

### Layer 3: Native Acceleration (Android Only)
- **NDK Entry Points:** `processFrame()` and `applyBlur()` in C++
- **Dependencies:** OpenCV 4.8.0 (Gradle managed) + CMake build system
- **Mat Memory Model:** Pointers passed as `jlong` values; OpenCV manages allocation/deallocation

---

## Critical Developer Workflows

### Android Build & Deploy
```bash
# Full NDK compilation + APK generation
cd android
./gradlew assembleDebug

# Install to emulator/device
./gradlew installDebug

# Common issues:
# - Missing CMake: Install via SDK Manager (Android Studio > SDK Manager > SDK Tools > CMake)
# - NDK not found: Verify local.properties paths match your Android SDK installation
# - OpenCV download failure: Check gradle.properties for proxy settings
```

### Web Development
```bash
cd web
npm install              # Includes webpack & ts-loader
npm run dev             # Watch mode with incremental builds
npm start               # Dev server on http://localhost:8080

# Key files affected by webpack:
# - tsconfig.json: Controls TypeScript emit and strict mode
# - webpack.config.js: Entry point is src/index.ts; output is dist/
# - dist/index.html: Must exist; served by webpack-dev-server
```

### Test Image Formats (Both Platforms)
- **Supported:** PNG, JPEG (lossless preferred for edge detection accuracy)
- **Constraints:** Canvas max ~2048x2048 before performance degrades; Android handles larger via hardware

---

## Project-Specific Patterns & Conventions

### 1. **JNI Pointer Marshalling (Android-Only)**
The `NativeImageProcessor` pattern:
```java
// Memory address passed as long, cast to Mat* in C++
public native int processFrame(long srcAddr, long dstAddr);  // Returns 0=success, -1=error
```
**When modifying:** Always validate null pointers in C++ (`if (src == nullptr`). The JNI layer does NOT perform automatic null checks; a null pointer will cause a segfault.

### 2. **Algorithm Parity (Both Platforms)**
- **Edge Detection:** Android uses OpenCV's `Canny(src, dst, 100, 200)` (canonical parameters)
- **Web Implementation:** Custom Sobel operator in `imageProcessor.ts` with threshold=100 (approximates Canny behavior)
- **Implication:** Web results won't exactly match Android due to different algorithms; document this if adding new filters

### 3. **ImageData vs Mat Conversion**
- **Android:** `org.opencv.android.Utils.bitmapToMat()` converts UI Bitmap → processing Mat
- **Web:** `ctx.getImageData()` returns Uint8ClampedArray in RGBA order; direct pixel manipulation is slow (~200ms for 640x480)
- **Performance Note:** Web blur (O(n*kernel²)) is noticeably slower than Android's hardware-optimized version

### 4. **Module Loading in Android**
```java
static {
    System.loadLibrary("flamapp_native");  // Loads libflamapp_native.so at runtime
}
```
The `.so` file name comes from CMakeLists.txt `add_library(flamapp_native ...)`. Renaming either requires updating both.

### 5. **Canvas Context Lifecycle (Web)**
The canvas must exist in the DOM before `ImageProcessor` initializes:
```typescript
private setupCanvas(): void {
    const existingCanvas = document.getElementById('canvas') as HTMLCanvasElement;
    if (existingCanvas) { /* safe to use */ }
}
```
If HTML structure changes, update the `getElementById` call or handle null gracefully.

---

## Integration Points & Data Flows

### Android: UI → Native Pipeline
```
MainActivity.processImage()
  ↓ [Bitmap → Mat conversion]
  ↓ NativeImageProcessor.processFrame(srcAddr, dstAddr)
  ↓ [JNI calls C++ function]
  ↓ flamapp_native.cpp: Canny edge detection via OpenCV
  ↓ [Mat returned to Java]
  ↓ [Mat → Bitmap conversion]
  ↓ ImageView.setImageBitmap(result)
```

### Web: UI → Canvas Pipeline
```
UIController.applyEdgeDetection()
  ↓ ctx.getImageData(0, 0, width, height)
  ↓ ImageProcessor.processImage(imageData)
  ↓ ImageProcessor.applyCanny() [Sobel-based edge detection]
  ↓ ctx.putImageData(processed, 0, 0)
  ↓ [Canvas visually updates]
```

### External Dependencies
- **Android:** OpenCV Android SDK 4.8.0 (declared in `build.gradle` as `org.opencv:opencv-android:4.8.0`)
- **Web:** webpack, TypeScript, webpack-dev-server (declared in `package.json`)
- **Neither platform uses:** No ML models, no server-side APIs, no image libraries beyond OpenCV (Android) and native Canvas API (Web)

---

## Common Modifications & Their Scope

### Adding a New Filter
1. **For Android:** 
   - Add new JNI method in `flamapp_native.cpp` (e.g., `applyGaussian()`)
   - Declare native method in `NativeImageProcessor.java`
   - Call from `MainActivity.java` button handler
   - Update CMakeLists.txt if new OpenCV modules needed

2. **For Web:**
   - Add method to `ImageProcessor` class (e.g., `applyGaussian()`)
   - Add button handler in `UIController.initializeUI()`
   - Update `dist/index.html` with new button element

3. **Ensure Parity:** If filter must work identically on both platforms, match algorithm parameters exactly

### Changing Algorithm Thresholds
- **Edge Detection:** Canny parameters (100, 200) hardcoded in both `flamapp_native.cpp` line 30 and `imageProcessor.ts` line 32 threshold=100
- **Blur Kernel:** Size(15, 15) in C++; kernel=5 in TypeScript (these are intentionally different due to performance trade-offs)
- **When modifying:** Update both platforms, or document the intentional difference

### Refactoring JNI Layer
The `long srcAddr` / `long dstAddr` pattern is rigid; changing to a different marshalling method requires:
1. Modify C++ function signature
2. Update `NativeImageProcessor.java` declaration
3. Recompile NDK via `./gradlew assembleDebug`
4. Test on device/emulator immediately (JNI failures crash silently)

---

## Build System Quirks

### Android (Gradle + CMake)
- **NDK Compilation:** Triggered automatically by `./gradlew build`; CMakeLists.txt controls C++ build flags
- **OpenCV Version:** Pinned to 4.8.0 in `build.gradle`; upgrading requires testing JNI compatibility
- **local.properties:** Must exist and point to actual Android SDK/NDK directories (Windows paths use forward slashes despite convention)

### Web (webpack + TypeScript)
- **Entry Point:** `src/index.ts` → webpack bundles to `dist/`
- **Dev Server:** webpack-dev-server serves from memory; no disk writes during `npm start`
- **HTML:** `dist/index.html` is the actual delivered file; changes here bypass TypeScript compilation
- **TypeScript Strict Mode:** `tsconfig.json` enforces type checking; `imageProcessor.ts` relies on null coalescing

---

## Testing Observations (Not Automated)

### Android
- Test image should load via file picker (if UI implements it)
- Verify `StatusText` updates after processing (confirms JNI call executed)
- Monitor logcat for JNI errors: `adb logcat | grep FLAMAPP_NATIVE`

### Web
- Use browser console to verify `ImageProcessor` logs: "Processing image...", "Edge detection applied"
- Canvas must visually update; if not, check `getImageData()` succeeded (pixel count = width × height × 4)
- Large images (>2048px) may hang the browser tab during blur

---

## Key File Reference

| File | Purpose | Critical Lines |
|------|---------|-----------------|
| `flamapp_native.cpp` | JNI + OpenCV | Lines 28-31 (Canny params), 51 (blur kernel) |
| `NativeImageProcessor.java` | JNI bridge | Lines 6-7 (library load), 11, 18 (method signatures) |
| `MainActivity.java` | Android UI | Line 46 (processButton click handler) |
| `imageProcessor.ts` | Web algorithms | Line 32 (edge threshold), line 95 (blur kernel) |
| `ui.ts` | Web event binding | Lines 20-26 (button handlers) |
| `build.gradle` (app) | NDK/OpenCV config | Line 38 (OpenCV dependency) |
| `CMakeLists.txt` | C++ build config | Lines 8-15 (library definition) |
| `webpack.config.js` | Web bundler | Lines 3-5 (entry/output) |

---

## Debugging Strategies

### Android NDK Crashes (Segfaults)
- Check null pointers in C++ before dereferencing
- Verify `srcAddr` / `dstAddr` are valid Mat pointers (not 0)
- Use Android Studio debugger or logcat: `adb logcat *:E`

### Web Blank Canvas
- Confirm `dist/index.html` exists and `<canvas id="canvas">` element is present
- Check browser console for TypeScript errors
- Verify `getImageData()` didn't throw (test with `try-catch`)

### Module Load Failures (Web)
- Ensure `npm install` completed without errors
- Check `node_modules/` contains `webpack`, `ts-loader`, `typescript`
- Clear webpack cache: `rm -rf node_modules/.cache` then `npm start`

---

## Deployment Notes

- **Android:** APK in `app/build/outputs/apk/debug/app-debug.apk` after `assembleDebug`
- **Web:** Serve files from `dist/` directory; `index.html` is entry point
- **Git:** Project includes `.gitignore`; `node_modules/` and `build/` directories excluded automatically

---

## Questions This Guide Answers

- **Q: Where do I add a new image filter?**  
  **A:** See "Adding a New Filter" section. Android: `flamapp_native.cpp` + `NativeImageProcessor.java` + `MainActivity.java`. Web: `imageProcessor.ts` + `ui.ts`.

- **Q: Why do edge detection results differ between Android and Web?**  
  **A:** Android uses OpenCV's Canny algorithm; Web uses a custom Sobel operator. Different algorithms, similar results. Update both if changing thresholds.

- **Q: How do I debug JNI crashes?**  
  **A:** Check null pointers in C++, monitor `adb logcat | grep FLAMAPP_NATIVE`, use Android Studio debugger with breakpoints in `.cpp` files.

- **Q: Can I change the CMakeLists.txt or build.gradle?**  
  **A:** Yes, but changes affect NDK compilation. Test on device/emulator immediately. CMakeLists.txt controls C++ flags; build.gradle controls Gradle + OpenCV version.

