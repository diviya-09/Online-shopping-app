# Quick Start Guide

## 🚀 Quick Setup (5 Minutes)

### 1. Install MongoDB Locally

**Windows:**
- Download from: https://www.mongodb.com/try/download/community
- Install with default settings
- MongoDB will run as a Windows service automatically

**Verify MongoDB is running:**
```powershell
mongosh
# Type 'exit' to leave
```

### 2. Environment Variables ✅

The `.env.local` file has been created for you with:
- MongoDB URI: `mongodb://localhost:27017/ajio-ecommerce`
- NextAuth URL: `http://localhost:3000`
- NextAuth Secret: (temporary - change in production)

### 3. Install Dependencies

```bash
npm install
```

### 4. (Optional) Seed Sample Products

```bash
npm run seed
```

### 5. Run the Project

```bash
npm run dev
```

### 6. Open Browser

Navigate to: **http://localhost:3000**

---

## 📋 Step-by-Step Commands

```powershell
# 1. Check if Node.js is installed
node --version
npm --version

# 2. Install dependencies
npm install

# 3. (Optional) Seed database with sample products
npm run seed

# 4. Start development server
npm run dev
```

---

## ✅ Verification Checklist

- [ ] MongoDB is installed and running
- [ ] `.env.local` file exists in project root
- [ ] `npm install` completed successfully
- [ ] `npm run dev` starts without errors
- [ ] Browser opens http://localhost:3000

---

## 🐛 Common Issues

**MongoDB not connecting?**
- Check if MongoDB service is running: Services → MongoDB
- Test connection: `mongosh`

**Port 3000 already in use?**
- Kill process: `netstat -ano | findstr :3000` then `taskkill /PID <PID> /F`
- Or use different port: `npm run dev -- -p 3001`

**npm install fails?**
- Try: `npm install --legacy-peer-deps`
- Or delete `node_modules` and `package-lock.json`, then run `npm install` again

---

## 📚 Full Documentation

See `SETUP_GUIDE.md` for detailed instructions.


