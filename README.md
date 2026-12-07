# HELP AND HAPPINESS — Full-Stack Warehouse & Logistics Website

Production-ready, bilingual (English & Simplified Chinese) full-stack website and Admin Management Console for **HELP AND HAPPINESS WAREHOUSE AND LOGISTICS** in Songjiang District, Shanghai, China.

---

## 1. Project Overview

HELP AND HAPPINESS operates its own warehouse in Songjiang District, Shanghai (`No. 261 Sanbin Road, Shanghai International SME City`) and provides warehousing, China transit staging, multi-supplier cargo consolidation, inventory management, and domestic/international logistics coordination.

### Key Features
- **Public Corporate Website**: Home, About Us, Our Services (Warehousing & Logistics categories + 17 dedicated SEO service landing pages `/services/:slug`), Case Studies (categorized with clear placeholder transparency), Our Clients (strictly displays authorized logos only), and Contact Us.
- **Multilingual Support**: Seamless live switching between **English** (primary) and **Simplified Chinese (简体中文)** across navigation, headings, forms, validation, database-backed services, case studies, and footer.
- **Working Inquiry & Email System**: Full validation, honeypot spam protection, IP rate limiting, MongoDB persistence, and Nodemailer SMTP notification emails.
- **WhatsApp Integration**: Direct quick-chat integration using `+86 18916909892`.
- **Secure Admin Dashboard (`/admin`)**: JWT + HTTP-only cookie authentication, inquiry inbox/status workflow, Services CRUD, Case Studies CRUD, Client Logo authorization manager, Website Content editor, SEO Metadata editor, and Cloudinary image uploader.
- **SEO & Analytics Readiness**: Independent per-page `<title>`, `<meta description>`, `<h1>`, canonical URLs, Open Graph tags, dynamic `/sitemap.xml` & `/robots.txt`, and optional Google Analytics 4 (`VITE_GA4_MEASUREMENT_ID`) + Google Search Console (`VITE_GSC_VERIFICATION_CODE`) configuration.

---

## 2. Technology Stack

- **Frontend**: React 18, Vite, Tailwind CSS, React Router DOM v6, Axios, React Hook Form, Lucide React, React Helmet Async
- **Backend**: Node.js, Express.js, Helmet, CORS, Express Rate Limit, Multer v2, Validator
- **Database**: MongoDB with Mongoose ODM
- **Authentication & Security**: JWT (`jsonwebtoken`), HTTP-only cookies, `bcryptjs` password hashing, CLI-only initial admin setup (no public admin registration)
- **Media & Email**: Cloudinary (`cloudinary`), Nodemailer (`nodemailer`)

---

## 3. Folder Structure

```text
warehousewebsite/
├── package.json
├── .gitignore
├── README.md
├── frontend/
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   ├── tailwind.config.js
│   ├── vite.config.js
│   ├── public/
│   │   ├── favicon.svg
│   │   ├── robots.txt
│   │   └── images/
│   └── src/
│       ├── api/client.js
│       ├── context/ (AuthContext, LanguageContext, SiteDataContext)
│       ├── i18n/ (en.js, zh.js)
│       ├── components/ (common, layout, home)
│       ├── pages/ (Home, About, Services, ServiceDetail, CaseStudies, Clients, Contact, admin/*)
│       └── utils/defaultSiteData.js
└── backend/
    ├── .env.example
    ├── package.json
    ├── app.js
    ├── server.js
    ├── config/ (db.js, cloudinary.js)
    ├── models/ (Admin, Inquiry, Service, CaseStudy, Client, WebsiteContent)
    ├── controllers/ (auth, inquiry, service, caseStudy, client, content, upload, seo)
    ├── routes/
    ├── middleware/ (auth, error, validate, rateLimit)
    ├── utils/ (emailService.js, seedData.js, seedRunner.js, createAdmin.js)
    └── tests/api.test.js
```

---

## 4. Installation Instructions

### Prerequisites
- **Node.js** `v20+` (verified on `v22.12.0`)
- **npm** `v10+`
- **MongoDB** (MongoDB Atlas connection string or local MongoDB Community Server)

### Install All Dependencies
From the project root (`d:\warehousewebsite`):
```bash
npm run install:all
```
Or install individually:
```bash
npm --prefix backend install
npm --prefix frontend install
```

---

## 5. Environment Variables

Never commit `.env` files or real credentials. Copy the provided `.env.example` templates:

### Backend (`backend/.env`)
Copy `backend/.env.example` to `backend/.env`:
```env
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:5173

MONGO_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/help_and_happiness?retryWrites=true&w=majority

JWT_SECRET=replace_with_a_long_random_64_char_secret
JWT_EXPIRES_IN=7d

ADMIN_NAME=Justina Han
ADMIN_EMAIL=admin@helpandhappinesss.com
ADMIN_PASSWORD=ReplaceWithStrongPassword123!

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

SMTP_HOST=smtp.example.com
SMTP_PORT=465
SMTP_SECURE=true
SMTP_USER=notifications@helpandhappinesss.com
SMTP_PASS=your_smtp_password
INQUIRY_RECIPIENT_EMAIL=justinahan@helpandhappinesss.com
EMAIL_FROM_NAME=HELP AND HAPPINESS Logistics
```

### Frontend (`frontend/.env`)
Copy `frontend/.env.example` to `frontend/.env`:
```env
VITE_API_URL=http://localhost:5000/api
VITE_SITE_URL=https://www.helpandhappinesss.com
VITE_GA4_MEASUREMENT_ID=
VITE_GSC_VERIFICATION_CODE=
```

---

## 6. MongoDB, Cloudinary & Email Configuration

### MongoDB Configuration
1. Create a MongoDB Atlas cluster (or start local `mongod`) and set `MONGO_URI` in `backend/.env`.
2. When `backend/server.js` starts, it automatically connects and seeds default services, case study frameworks, pending-authorization client governance records, and bilingual content if collections are empty.
3. You can also seed manually at any time:
   ```bash
   npm --prefix backend run seed
   ```

### Cloudinary Configuration
1. Create a Cloudinary account and copy `Cloud Name`, `API Key`, and `API Secret`.
2. Populate `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, and `CLOUDINARY_API_SECRET` in `backend/.env`.
3. Uploaded images inside Admin Dashboard -> **Images & Uploads** are automatically optimized (`quality: auto`, `fetch_format: auto`).

### Email Notification Configuration (Nodemailer)
1. Configure your SMTP server credentials (`SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`) in `backend/.env`.
2. Set `INQUIRY_RECIPIENT_EMAIL=justinahan@helpandhappinesss.com`.
3. If SMTP is not yet configured, inquiries are still safely persisted to MongoDB (`emailNotified: false`).

---

## 7. Secure Initial Admin Setup

Public admin registration is intentionally disabled. Create the initial superadmin account via the backend CLI:

1. Set `ADMIN_NAME`, `ADMIN_EMAIL`, and a strong `ADMIN_PASSWORD` (minimum 8 characters) in `backend/.env`.
2. Run:
   ```bash
   npm --prefix backend run create-admin
   ```
3. Sign in at `http://localhost:5173/admin/login`.

---

## 8. Development, Testing & Build Commands

### Run Development Servers
In two terminals:
```bash
# Terminal 1: Backend API (http://localhost:5000)
npm run dev:backend

# Terminal 2: Frontend Vite Dev Server (http://localhost:5173)
npm run dev:frontend
```

### Run Backend API & Database Integration Tests
Runs all 13 integration tests against an isolated in-memory MongoDB engine (`mongodb-memory-server`) + `supertest`:
```bash
npm run test:backend
```

### Build Frontend for Production
```bash
npm run build:frontend
```
Output is generated in `frontend/dist/`.

---

## 9. Deployment Instructions

1. **Backend Deployment (Render / Railway / Fly.io / VPS)**:
   - Set all production environment variables from `backend/.env.example`, setting `NODE_ENV=production` and `CLIENT_URL=https://www.yourdomain.com`.
   - Start command: `npm --prefix backend start`.
   - Run `npm --prefix backend run create-admin` once via secure shell/one-off job.
   - Ensure HTTPS/SSL termination is enabled at your load balancer or reverse proxy (Nginx / Cloudflare) so secure HTTP-only cookies and canonical URLs work over HTTPS.
2. **Frontend Deployment (Vercel / Netlify / Cloudflare Pages / Nginx)**:
   - Set `VITE_API_URL=https://api.yourdomain.com/api` and `VITE_SITE_URL=https://www.yourdomain.com`.
   - Build command: `npm run build` (root directory `frontend`), output directory: `dist`.
   - Configure SPA fallback rewrites to `index.html`, and proxy `/sitemap.xml` and `/robots.txt` to the backend if hosted on separate origins.

---

## 10. Pending Business Verification Items Before Go-Live

Before publishing to production, confirm these external business items:
1. **Registered English Legal Name**: Verify `Shanghai Zhufu International Trading Co., Ltd.` against official corporate registration records.
2. **Client Logo Authorizations**: Obtain written brand/logo authorization before enabling **Pinduoduo** or **FamilyMart** (or uploading their official logos) in Admin Dashboard -> **Client Logos**.
3. **Verified Case Studies**: Replace illustrative framework placeholders in Admin Dashboard -> **Case Studies** once client-approved projects and metrics are ready.
4. **Live Credentials**: Supply production `MONGO_URI`, `JWT_SECRET`, `CLOUDINARY_*`, `SMTP_*`, and optional `VITE_GA4_MEASUREMENT_ID` / `VITE_GSC_VERIFICATION_CODE` values.
