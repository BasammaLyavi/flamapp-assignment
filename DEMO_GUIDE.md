# 🎬 Flamapp - Demo & Submission Guide

**⏰ DEADLINE: November 14, 2025 at 4:00 PM**

---

## 🚀 Quick Demo - Web App (Recommended for Screenshots)

The **Web interface is the fastest way to demonstrate features** without Android emulator setup.

### Step 1: Start the Web Server
```bash
cd c:\Users\manju\flamapp-assignment\web

# Install dependencies (if not done)
npm install

# Start development server
npm start
```

**Expected output:**
```
<i> [webpack-dev-server] Project is running at:
<i> [webpack-dev-server] http://localhost:8080/
```

### Step 2: Open in Browser
- Open your browser and go to: **http://localhost:8080**
- You should see the Flamapp interface with buttons:
  - 📁 Select Image
  - 🔍 Edge Detection
  - 🌫️ Apply Blur
  - 🔄 Reset

### Step 3: Test Features for Screenshots

**A. Upload a Test Image:**
1. Click **"📁 Select Image"**
2. Choose any image from your computer (PNG or JPEG)
3. Image displays on canvas

**B. Apply Edge Detection:**
1. Click **"🔍 Edge Detection"**
2. Canvas transforms to show edge-detected version (black & white)
3. Screenshot this result

**C. Apply Blur:**
1. Click **"📁 Select Image"** again to reload
2. Click **"🌫️ Apply Blur"**
3. Canvas shows blurred version
4. Screenshot this result

### Step 4: Capture Screenshots
**On Windows:**
- Press `Win + Shift + S` → Select area → Paste into Paint
- Or use **Snipping Tool** (search in Start menu)
- Or use browser DevTools (F12) → Device toolbar for nice framing

---

## 📱 Android App Demo (Optional - More Complex)

### Prerequisites
- Android Studio installed
- Android Emulator running or physical device connected
- Project built successfully

### Quick Setup
```bash
cd c:\Users\manju\flamapp-assignment\android

# Build and install
./gradlew installDebug

# Launch app
adb shell am start -n com.flamapp.imageprocessor/.MainActivity
```

### Taking Screenshots in Android Studio
1. **Device Explorer** → Right-click device → **Take Screenshot**
2. Save and add to README

---

## 📸 Screenshot Recommendations for README

Add these 3 screenshots to show all features:

| Screenshot | What to Show | File Name |
|-----------|-------------|-----------|
| **1. Landing Screen** | Initial app interface with buttons | `screenshot_1_interface.png` |
| **2. Edge Detection** | Image with edge detection applied (Sobel/Canny) | `screenshot_2_edge_detection.png` |
| **3. Blur Effect** | Same image with blur filter applied | `screenshot_3_blur_effect.png` |

---

## 📝 How to Add Screenshots to README

### Option A: Using Image Files (Recommended)
1. Create `screenshots/` folder in project root:
   ```bash
   mkdir screenshots
   ```

2. Save your 3 screenshots there:
   ```
   screenshots/
   ├── screenshot_1_interface.png
   ├── screenshot_2_edge_detection.png
   └── screenshot_3_blur_effect.png
   ```

3. Add to README.md after features section:
   ```markdown
   ## 📸 Screenshots

   ### Web Interface
   ![Landing Screen](screenshots/screenshot_1_interface.png)
   *Main interface with image upload and processing buttons*

   ### Edge Detection Example
   ![Edge Detection](screenshots/screenshot_2_edge_detection.png)
   *Sobel operator edge detection applied to sample image*

   ### Blur Filter Example
   ![Blur Effect](screenshots/screenshot_3_blur_effect.png)
   *Gaussian blur applied to sample image*
   ```

### Option B: Using External Image URLs
If you don't want to store images in repo:
```markdown
![Demo Screenshot](https://your-image-url.com/screenshot.png)
```

---

## ✅ Pre-Submission Checklist

Before submitting, verify:

### GitHub Repository
- [ ] Repository is **PUBLIC** (not private)
- [ ] Repository name is `flamapp-assignment`
- [ ] All commits are visible (at least 4 commits)
- [ ] README.md displays correctly
- [ ] All folders visible: `android/`, `web/`, `.github/`
- [ ] `.github/copilot-instructions.md` exists

### README.md Content
- [ ] Features section (Android + Web)
- [ ] Architecture diagrams
- [ ] Setup instructions (Android NDK, Web npm)
- [ ] Build instructions
- [ ] JNI explanation
- [ ] Screenshot/GIF section
- [ ] Troubleshooting guide
- [ ] **NEW:** 📸 Screenshots or GIF added

### Submission Form
- [ ] Form link ready: https://forms.gle/Qmqc6cwzBRyySFN49
- [ ] GitHub repository URL copied
- [ ] Ready to paste and submit

---

## 🎬 How to Create a GIF (Optional but Impressive)

If you want a GIF instead of static screenshots:

### Using ScreenToGif (Windows)
1. Download: https://www.screentogif.com/
2. Click "Record"
3. Drag to select the web app window
4. Perform: Upload → Edge Detection → Blur → Reset
5. File → Export → Save as `.gif`
6. Add to README

### Using Gifcap (Simpler)
1. Download: https://gifcap.dev/
2. Record your demo in browser
3. Export as GIF
4. Add to README

---

## 🔗 Final Submission Steps

### Step 1: Push Latest Changes to GitHub
```bash
cd c:\Users\manju\flamapp-assignment

# Verify status
git status

# Add screenshots folder if created
git add screenshots/

# Add any updates to README
git add README.md

# Commit
git commit -m "Add demo screenshots and submission guide"

# Push to GitHub
git push origin main
```

### Step 2: Verify on GitHub
1. Go to: `https://github.com/YOUR_USERNAME/flamapp-assignment`
2. Check that latest commit includes screenshots
3. Verify README displays with images

### Step 3: Submit Form
1. Open: https://forms.gle/Qmqc6cwzBRyySFN49
2. Paste your repository URL: `https://github.com/YOUR_USERNAME/flamapp-assignment`
3. Click **Submit**
4. ✅ **DONE!**

---

## ⏱️ Timeline

- **Now:** Create screenshots (10-15 minutes)
- **11:30 AM:** Add to README and push to GitHub (5 minutes)
- **11:35 AM:** Verify on GitHub (5 minutes)
- **11:40 AM:** Submit form (2 minutes)
- **Before 4:00 PM:** Assignment submitted! ✅

---

## 🆘 Troubleshooting

### "npm start" doesn't work
```bash
# Clear cache and reinstall
rm -rf node_modules
npm install
npm start
```

### Port 8080 already in use
```bash
# Change port in webpack.config.js
# Or kill process on port 8080:
# netstat -ano | findstr :8080
# taskkill /PID <PID> /F
```

### Screenshots won't upload to GitHub
1. Ensure images are in `screenshots/` folder
2. Use relative paths: `screenshots/image.png` (not absolute)
3. Commit: `git add screenshots/` before pushing

### Form submission error
1. Clear browser cache (Ctrl+Shift+Delete)
2. Use different browser if needed
3. Verify GitHub URL is public and accessible

---

## 📞 Support

If you encounter any issues:
1. Check the README.md troubleshooting section
2. Review `.github/copilot-instructions.md` for development guidance
3. Verify all prerequisites are installed

---

**Good luck with your submission! 🚀**

Last Updated: November 14, 2025 @ 11:00 AM
Deadline: November 14, 2025 @ 4:00 PM
