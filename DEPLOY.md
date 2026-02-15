# 🚀 Deploying to Vercel

Since your website is built with vanilla HTML, CSS, and JavaScript, it is incredibly easy to host it on Vercel for free.

## Option 1: Vercel Dashboard (Easiest)
1. Go to [vercel.com](https://vercel.com) and log in.
2. Drag and drop the `snehal-pharkhe-website` folder directly into the Vercel dashboard.
3. Vercel will automatically detect it as a static site and provide you with a live URL in seconds.

## Option 2: Connect to GitHub (Recommended)
This is the best way to keep your site updated!
1. Create a new repository on GitHub.
2. Upload your files to GitHub.
3. Log in to Vercel and click **"Add New"** -> **"Project"**.
4. Select your GitHub repository.
5. Click **"Deploy"**.
*Now, whenever you update your code on GitHub, Vercel will automatically update your website!*

## Option 3: Vercel CLI
If you have Node.js installed, you can deploy directly from your terminal:
1. Run `npm install -g vercel`.
2. Run `vercel` in the root of your project folder.
3. Follow the prompts to log in and deploy.

---

### Your Site Structure
Vercel will work perfectly with your current files:
- `index.html` (Main entry point)
- `style.css` (Styling)
- `script.js` (Interactions)
- `assets/` (Images and fonts)
