# Tarkeswor Dentist - Deployment Instructions

## ✅ VERCEL (Recommended - Full Stack)

1. Go to https://vercel.com → Import project
2. Upload this folder or connect GitHub repo
3. **IMPORTANT: Add Environment Variable:**
   - Name: `DATABASE_URL`
   - Value: your PostgreSQL connection string
   - Example: `postgresql://user:password@host:5432/dbname`
4. Click Deploy

> Get a free PostgreSQL database from: https://neon.tech or https://supabase.com

---

## ✅ NETLIFY (Static Frontend Only)

1. Go to https://netlify.com → Add new site → Deploy manually
2. **Drag only the `public/` folder** onto Netlify
3. Site will be live (admin panel API features won't work without backend)

---

## ✅ RAILWAY / RENDER (Easiest Full Stack)

These platforms automatically detect Node.js apps:

1. Push files to a GitHub repository
2. Connect repo to Railway (https://railway.app) or Render (https://render.com)
3. Add environment variable: `DATABASE_URL = your_postgres_url`
4. Deploy — done!

---

## Environment Variables Required

| Variable | Required | Description |
|----------|----------|-------------|
| `DATABASE_URL` | YES | PostgreSQL connection string |
| `PORT` | Auto-set | Set automatically by platforms (default: 3000) |
| `SESSION_SECRET` | YES | Random secret for sessions (any random string) |

---

## Admin Panel

- URL: `https://yoursite.com/admin.html`
- Default password: `admin123`
- Change password from admin panel after first login
