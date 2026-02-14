# 🚀 Quick Start - ABM Backend

## Prerequisites
- ✅ Node.js installed
- ✅ MongoDB running (local) OR MongoDB Atlas account (cloud)

## Installation (3 Steps)

### 1. Install Dependencies
```bash
cd c:\xampp\htdocs\E-Commerce\Backend
npm install
```

### 2. Configure MongoDB

**Option A: Local MongoDB**
- Ensure MongoDB service is running
- `.env` already configured for `mongodb://localhost:27017/abm_ecommerce`

**Option B: MongoDB Atlas (Cloud - FREE)**
1. Go to https://www.mongodb.com/cloud/atlas
2. Create free account
3. Create a cluster (select FREE tier)
4. Click "Connect" → "Connect your application"
5. Copy connection string
6. Update `.env` file:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/abm_ecommerce
   ```

### 3. Seed & Start
```bash
npm run seed    # Creates admin user + sample data
npm start       # Starts server on http://localhost:3000
```

---

## Access

- **API Root**: http://localhost:3000
- **Admin Panel**: http://localhost:3000/admin/
- **Login**: `admin` / `admin123`

---

## Connect Frontend

Edit `Frontend/js/api-config.js`:
```javascript
const API_CONFIG = {
    BASE_URL: 'http://localhost:3000',
    API_PATH: '/api',
    UPLOAD_URL: 'http://localhost:3000/uploads'
};
```

---

## Troubleshooting

**"Cannot connect to MongoDB"**
- Check if MongoDB is running
- Verify MONGODB_URI in `.env`

**"Port 3000 in use"**
- Change `PORT=3000` in `.env` to another port

**"Admin login not working"**
- Did you run `npm run seed`?
- Check browser console for errors

---

## What You Get

✅ **7 API Endpoints** (products, hero-slides, team, company, contact, settings)
✅ **Admin Panel** (dashboard, products CRUD, contacts viewer)
✅ **JWT Authentication**
✅ **Image Upload System**
✅ **Sample Data** (4 products, team members, company info)

---

For detailed docs: See [SETUP_GUIDE.md](./SETUP_GUIDE.md) and [walkthrough.md](../../../.gemini/antigravity/brain/a21da1a1-0633-4eb8-b4b7-cdb2c17eec88/walkthrough.md)
