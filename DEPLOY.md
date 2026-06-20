Steps to publish this Next.js site to Vercel

1) Push repository to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/<your-username>/<repo>.git
git push -u origin main
```

Or use GitHub CLI:

```bash
gh repo create <repo> --public --source=. --remote=origin --push
```

2) Import into Vercel
- Go to https://vercel.com/new and select your GitHub repo.
- Vercel will auto-detect Next.js. Use default build settings (`npm run build`).
- Add any Environment Variables in the project Settings > Environment Variables.

3) Deploy from CLI (optional)

```bash
npm i -g vercel
vercel login
vercel --prod
```

4) Post-deploy checks
- Verify the deployed URL from Vercel dashboard.
- Test forms/assets and environment-dependent features.
- Add custom domain in Vercel dashboard if needed.

Notes
- If you prefer not to push to GitHub, `vercel` CLI can deploy directly from your local directory.
- Keep secrets out of the repo; use Vercel Environment Variables for API keys.
