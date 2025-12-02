# 🚀 Vercel Deployment Guide

## Quick Deploy Steps

### Option 1: Deploy via Vercel CLI (Recommended)

1. **Install Vercel CLI** (if not already installed):
   ```bash
   npm i -g vercel
   ```

2. **Login to Vercel**:
   ```bash
   vercel login
   ```

3. **Deploy from project directory**:
   ```bash
   cd C:\Users\RajaBilal\Videos\vidar
   vercel
   ```

4. **Follow the prompts**:
   - Set up and deploy? **Yes**
   - Which scope? (Select your account)
   - Link to existing project? **No** (for first time)
   - Project name? (Enter your project name or press Enter for default)
   - Directory? **./** (current directory)
   - Override settings? **No**

5. **For production deployment**:
   ```bash
   vercel --prod
   ```

### Option 2: Deploy via Vercel Dashboard (GitHub/GitLab)

1. **Push code to GitHub/GitLab**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-repo-url>
   git push -u origin main
   ```

2. **Connect to Vercel**:
   - Go to [vercel.com](https://vercel.com)
   - Click "Add New Project"
   - Import your GitHub/GitLab repository
   - Vercel will auto-detect Vite settings

3. **Configure Build Settings** (if needed):
   - Framework Preset: **Vite**
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`

4. **Deploy**: Click "Deploy"

## 📋 Pre-Deployment Checklist

### ✅ Configuration Files
- [x] `vercel.json` - Configured for SPA routing
- [x] `package.json` - Build script ready
- [x] `vite.config.js` - Output directory set

### ✅ Environment Variables
Currently, API URLs are hardcoded in the code:
- Chat API: `https://api.vidar-ai.com`
- Trading API: `https://vidar-ai.com`

**If you want to use environment variables** (optional):
1. Create `.env.production` file:
   ```
   VITE_CHAT_API_URL=https://api.vidar-ai.com
   VITE_TRADING_API_URL=https://vidar-ai.com
   ```

2. Update `src/services/chatApi.js` and `src/services/tradingApi.js`:
   ```js
   const CHAT_API_BASE = import.meta.env.VITE_CHAT_API_URL || 'https://api.vidar-ai.com';
   ```

3. Add environment variables in Vercel Dashboard:
   - Go to Project Settings → Environment Variables
   - Add `VITE_CHAT_API_URL` and `VITE_TRADING_API_URL`

### ✅ Build Test
Test the build locally before deploying:
```bash
npm run build
npm run preview
```

## 🔧 Vercel Configuration

### Current Settings (`vercel.json`):
- **Framework**: Vite
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **SPA Routing**: All routes redirect to `index.html`
- **Security Headers**: Added for better security
- **Asset Caching**: Static assets cached for 1 year

## 🌐 Post-Deployment

### 1. Check Deployment
- Visit your deployment URL (provided by Vercel)
- Test all pages:
  - `/` - Dashboard
  - `/ia` - Chat interface
  - `/metatrade` - Trading connection
  - `/strategy` - Strategy management

### 2. Custom Domain (Optional)
1. Go to Project Settings → Domains
2. Add your custom domain
3. Follow DNS configuration instructions

### 3. Environment Variables (If using)
- Production: Add in Vercel Dashboard
- Preview: Same as production
- Development: Use `.env.local`

## 🐛 Troubleshooting

### Build Fails
- Check Node.js version (Vercel uses Node 18+ by default)
- Verify all dependencies in `package.json`
- Check build logs in Vercel Dashboard

### Routing Issues
- Ensure `vercel.json` has SPA rewrite rules
- Check that all routes redirect to `/index.html`

### API Connection Issues
- Verify CORS is enabled on backend
- Check API URLs are correct
- Test API endpoints directly

### PostCSS Errors
- Ensure `postcss.config.mjs` exists in project root
- Check for conflicting PostCSS configs in parent directories

## 📊 Monitoring

### Vercel Analytics (Optional)
1. Enable in Project Settings → Analytics
2. View real-time traffic and performance

### Logs
- View deployment logs in Vercel Dashboard
- Check function logs for serverless functions (if any)

## 🔄 Continuous Deployment

Once connected to Git:
- **Automatic**: Every push to `main` branch deploys to production
- **Preview**: Every push to other branches creates preview deployment
- **Rollback**: Easy rollback to previous deployments in dashboard

## 📝 Notes

- **Build Time**: ~1-2 minutes typically
- **Deployment Time**: ~30 seconds after build
- **Free Tier**: 100GB bandwidth/month, unlimited deployments
- **HTTPS**: Automatically enabled for all deployments

## 🎯 Quick Commands

```bash
# Deploy to preview
vercel

# Deploy to production
vercel --prod

# View deployments
vercel ls

# View logs
vercel logs

# Remove deployment
vercel remove
```

---

**Ready to deploy!** 🚀

