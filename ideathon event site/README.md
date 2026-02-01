 npm run dev
npm error code EJSONPARSE
npm error JSON.parse Invalid package.json: JSONParseError: Bad control character in string literal in JSON at position 2515 (line 76 column 30) while parsing near "...prenode\": \"20.19.27,\n    \"postcss\": \"^8...."
npm error JSON.parse Failed to parse JSON data.
npm error JSON.parse Note: package.json must be actual JSON, not just JavaScript.
npm error A complete log of this run can be found in: C:\Users\gauta\AppData\Local\npm-cache\_logs\2026-02-01T04_42_26_367Z-debug-0.log# 🚀 Ideathon Platform - Static Frontend

A modern hackathon platform landing page built with **React**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**. Pure frontend - no backend required!

---

## ✨ Features

- 🎨 Beautiful animated UI with Framer Motion
- 🌙 Particle background effects
- 📱 Fully responsive design
- ⚡ Lightning-fast static site
- 🎯 Clean, modern aesthetics
- 💫 Smooth scrolling and animations

---

## 🚀 Quick Start

### Option 1: Open Directly (No Setup)

Just open `client/index.html` in your browser. That's it!

### Option 2: Development with Vite

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Visit **http://localhost:5173**

---

## 📁 Project Structure

```
ideathon/
├── client/                 # React frontend
│   ├── index.html         # Entry point
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   ├── pages/         # Page components
│   │   ├── hooks/         # Custom React hooks
│   │   └── lib/           # Utilities & mock data
│   └── public/            # Static assets
├── package.json           # Dependencies
└── vite.config.ts         # Vite configuration
```

---

## 🎯 What's Inside

### Pages

- **Landing** - Hero section with animated particles
- **Tracks** - Hackathon tracks showcase
- **Dashboard** - User dashboard (demo)

### Components

- Animated navbar
- Track cards
- Particle background
- Modern UI components (shadcn/ui)

### Mock Data

All data is stored in `client/src/lib/mockData.ts`:
- User profiles
- Hackathon tracks
- No backend needed!

---

## 🛠️ Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool & dev server
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **Radix UI** - Accessible components
- **Lucide React** - Icons

---

## 📦 Build for Production

```bash
# Build static files
npm run build

# Output: dist/ folder
```

Deploy the `dist/` folder to any static hosting:
- Vercel
- Netlify
- GitHub Pages
- Cloudflare Pages
- Any CDN

---

## 🎨 Customization

### Change Colors

Edit `tailwind.config.ts`:
```typescript
colors: {
  primary: '#FFD700', // Change gold color
}
```

### Update Tracks

Edit `client/src/lib/mockData.ts`:
```typescript
export const MOCK_TRACKS = [
  // Add your tracks here
];
```

### Modify Content

- Landing page: `client/src/pages/Landing.tsx`
- Navbar: `client/src/components/Navbar.tsx`
- Tracks: `client/src/pages/TracksPage.tsx`

---

## 📄 License

MIT

---

## 🎉 Perfect For

- ✅ Hackathon landing pages
- ✅ Event websites
- ✅ Portfolio projects
- ✅ Quick prototypes
- ✅ Static demos

---

**Built with ❤️ for hackathons**

---

## 📋 Table of Contents

- [Quick Start](#quick-start)
- [Project Structure](#project-structure)
- [Development](#development)
- [Production Build](#production-build)
- [Deployment](#deployment)
- [Environment Variables](#environment-variables)
- [Database Setup](#database-setup)
- [API Documentation](#api-documentation)

---

## 🏃 Quick Start

### Prerequisites

- **Node.js** 20+ (LTS recommended)
- **npm** or **yarn**
- **PostgreSQL** (optional - uses in-memory storage by default)

### Installation

```bash
# Install dependencies
npm install

# Copy environment file
cp .env.example .env

# Run development server
npm run dev
```

The app will be available at **http://localhost:5000**

---

## 📁 Project Structure

```
ideathon/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   ├── pages/         # Page components
│   │   ├── hooks/         # Custom React hooks
│   │   └── lib/           # Utilities and configs
│   └── index.html
├── server/                 # Express backend
│   ├── auth.ts            # Authentication logic
│   ├── db.ts              # Database connection
│   ├── storage.ts         # Data layer (DB + in-memory)
│   ├── routes.ts          # API routes
│   ├── index.ts           # Server entry point
│   ├── static.ts          # Static file serving
│   └── vite.ts            # Vite dev middleware
├── shared/                 # Shared types and schemas
│   ├── models/            # Data models
│   ├── schema.ts          # Drizzle ORM schema
│   └── routes.ts          # API route definitions
└── script/                 # Build scripts
```

---

## 💻 Development

### Available Scripts

```bash
# Start development server with hot reload
npm run dev

# Type check
npm run check

# Database migration
npm run db:push

# Build for production
npm run build

# Start production server
npm start
```

### Development Features

- ✅ Hot module replacement (HMR)
- ✅ TypeScript type checking
- ✅ In-memory storage (no DB required)
- ✅ Mock authentication
- ✅ Auto-reload on file changes

---

## 🏗️ Production Build

```bash
# Build the application
npm run build

# This creates:
# - dist/index.cjs (server bundle)
# - dist/public/ (client static files)
```

### Running Production Build Locally

```bash
# Set environment
export NODE_ENV=production

# Start server
npm start
```

---

## 🚀 Deployment

### Option 1: Simple Platforms (Vercel, Netlify, Render)

#### **Render** (Recommended for full-stack)

1. Create a new **Web Service**
2. Connect your GitHub repo
3. Configure:
   - **Build Command**: `npm run build`
   - **Start Command**: `npm start`
   - **Environment**: Add your env vars

#### **Railway**

```bash
# Install Railway CLI
npm i -g @railway/cli

# Login
railway login

# Deploy
railway up
```

#### **Vercel** (Frontend + Serverless)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Option 2: VPS/Self-Hosted (Production Grade)

#### Prerequisites
- Ubuntu 22.04 or similar
- Domain name (optional)
- Nginx
- PostgreSQL

#### Setup Steps

```bash
# 1. Install Node.js
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs

# 2. Install PostgreSQL
sudo apt install postgresql postgresql-contrib

# 3. Install PM2 (process manager)
sudo npm install -g pm2

# 4. Clone your repo
git clone <your-repo-url>
cd ideathon-main

# 5. Install dependencies
npm install

# 6. Set up environment
nano .env
# Add your DATABASE_URL and other vars

# 7. Build the app
npm run build

# 8. Start with PM2
pm2 start dist/index.cjs --name ideathon
pm2 save
pm2 startup
```

#### Nginx Configuration

Create `/etc/nginx/sites-available/ideathon`:

```nginx
server {
    listen 80;
    server_name yourdomain.com;

    location / {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

Enable and restart:

```bash
sudo ln -s /etc/nginx/sites-available/ideathon /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

#### SSL with Let's Encrypt

```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d yourdomain.com
```

---

## 🔐 Environment Variables

| Variable | Description | Required | Default |
|----------|-------------|----------|---------|
| `PORT` | Server port | No | `5000` |
| `NODE_ENV` | Environment mode | No | `development` |
| `DATABASE_URL` | PostgreSQL connection | No | In-memory |
| `SESSION_SECRET` | Session encryption key | Production | Random |
| `ALLOWED_ORIGINS` | CORS allowed origins | No | `*` |

### Example `.env` file

```env
PORT=5000
NODE_ENV=production
DATABASE_URL=postgresql://user:pass@localhost:5432/ideathon
SESSION_SECRET=change-this-to-random-string
ALLOWED_ORIGINS=https://yourdomain.com
```

---

## 💾 Database Setup

### Using PostgreSQL

```bash
# Create database
sudo -u postgres psql
CREATE DATABASE ideathon;
CREATE USER ideathon_user WITH PASSWORD 'yourpassword';
GRANT ALL PRIVILEGES ON DATABASE ideathon TO ideathon_user;
\q

# Set DATABASE_URL in .env
DATABASE_URL=postgresql://ideathon_user:yourpassword@localhost:5432/ideathon

# Push schema
npm run db:push
```

### Without Database (In-Memory)

Just don't set `DATABASE_URL`. The app will use in-memory storage (data is lost on restart).

---

## 📡 API Documentation

### Authentication

- `GET /api/auth/user` - Get current user
- `GET /api/login` - Login (mock)
- `GET /api/logout` - Logout

### Tracks

- `GET /api/tracks` - List all tracks
- `GET /api/tracks/:id` - Get track by ID

---

## 🛡️ Security Checklist

- [x] Environment variables for secrets
- [x] HTTPS in production (Nginx/SSL)
- [x] Input validation
- [x] Error handling
- [ ] Rate limiting (add if needed)
- [ ] CSRF protection (add if needed)
- [x] Secure headers
- [x] Database connection pooling

---

## 📝 Monitoring & Logs

### PM2 Logs

```bash
pm2 logs ideathon
pm2 monit
```

### Error Tracking

Consider adding:
- **Sentry** for error tracking
- **LogRocket** for session replay
- **DataDog** for full observability

---

## 🧪 Testing

```bash
# Run type checks
npm run check

# Add tests (example)
npm test
```

---

## 🤝 Contributing

1. Fork the repo
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

---

## 📄 License

MIT

---

## 🆘 Troubleshooting

### Port already in use

```bash
# Find process
lsof -i :5000

# Kill it
kill -9 <PID>
```

### Database connection issues

- Check `DATABASE_URL` format
- Ensure PostgreSQL is running
- Verify credentials

### Build errors

```bash
# Clean install
rm -rf node_modules package-lock.json
npm install
```

---

## 📞 Support

For issues, please open a GitHub issue or contact the maintainers.

---

**Made with ❤️ for hackathons**
