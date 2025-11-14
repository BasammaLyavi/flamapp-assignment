# Setup Instructions for GitHub Push

## Step 1: Create GitHub Repository
1. Go to https://github.com/new
2. Create a new repository named: `flamapp-assignment`
3. Choose: **Public** (for easier evaluation)
4. DO NOT initialize with README (we already have one)
5. Click "Create repository"

## Step 2: Push to GitHub

After creating the repository, run these commands:

```bash
cd C:/Users/manju/flamapp-assignment

# Add remote origin
git remote add origin https://github.com/YOUR_USERNAME/flamapp-assignment.git

# Rename branch if needed (for older git)
git branch -M main

# Push code
git push -u origin main
```

Replace `YOUR_USERNAME` with your actual GitHub username.

## Step 3: Verify on GitHub

1. Visit: https://github.com/YOUR_USERNAME/flamapp-assignment
2. Verify you see:
   - ✅ README.md
   - ✅ android/ folder
   - ✅ web/ folder
   - ✅ .gitignore
   - ✅ Commit history (4 commits)

## Step 4: Get Repository Link

Copy your repository URL:
```
https://github.com/YOUR_USERNAME/flamapp-assignment
```

## Step 5: Submit Assignment

1. Go to: https://forms.gle/Qmqc6cwzBRyySFN49
2. Paste the repository link
3. Submit the form
4. ✅ Done!

---

**IMPORTANT NOTES:**
- Make sure repository is PUBLIC
- Commit history must be visible
- README.md must be at root level
- Deadline: November 14, 2025 at 4:00 PM
