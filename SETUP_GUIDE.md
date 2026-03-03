# Complete Setup Guide - Ajio E-commerce Project

This guide will walk you through setting up MongoDB locally, configuring environment variables, installing dependencies, and running the project.

## Step 1: Install MongoDB Locally

### Option A: Using MongoDB Community Edition (Recommended for Windows)

1. **Download MongoDB Community Server:**
   - Visit: https://www.mongodb.com/try/download/community
   - Select:
     - Version: Latest (7.0 or newer)
     - Platform: Windows
     - Package: MSI
   - Click "Download"

2. **Install MongoDB:**
   - Run the downloaded `.msi` installer
   - Choose "Complete" installation
   - Check "Install MongoDB as a Service"
   - Keep default settings (Service Name: MongoDB, Data Directory: C:\Program Files\MongoDB\Server\7.0\data)
   - Click "Install"

3. **Verify Installation:**
   - Open Command Prompt or PowerShell
   - Run: `mongod --version`
   - You should see MongoDB version information

4. **Start MongoDB Service:**
   - MongoDB should start automatically as a Windows service
   - To check if it's running:
     - Open Services (Win + R, type `services.msc`)
     - Look for "MongoDB" service
     - It should be "Running"
   - If not running, right-click and select "Start"

### Option B: Using MongoDB via Docker (Alternative)

If you have Docker installed:

```bash
docker run -d -p 27017:27017 --name mongodb mongo:latest
```

## Step 2: Verify MongoDB Connection

1. **Test MongoDB Connection:**
   - Open a new terminal/command prompt
   - Run: `mongosh` (or `mongo` if using older version)
   - You should see MongoDB shell prompt
   - Type `exit` to leave

2. **Default MongoDB Connection:**
   - Host: `localhost`
   - Port: `27017`
   - Database: We'll create `ajio-ecommerce` automatically

## Step 3: Install Node.js and npm

1. **Check if Node.js is installed:**
   ```bash
   node --version
   npm --version
   ```

2. **If not installed:**
   - Download Node.js from: https://nodejs.org/
   - Install the LTS version (18.x or newer)
   - Restart your terminal after installation

## Step 4: Create Environment Variables File

1. **Create `.env.local` file in the project root:**
   - In your project folder (`d:\Clone`), create a new file named `.env.local`
   - Copy the following content:

```env
# MongoDB Connection
MONGODB_URI=mongodb://localhost:27017/ajio-ecommerce

# NextAuth Configuration
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-super-secret-key-change-this-in-production-min-32-chars

# Node Environment
NODE_ENV=development
```

2. **Generate a secure NEXTAUTH_SECRET:**
   - You can use this command in PowerShell:
   ```powershell
   -join ((48..57) + (65..90) + (97..122) | Get-Random -Count 32 | % {[char]$_})
   ```
   - Or use an online generator: https://generate-secret.vercel.app/32
   - Replace `your-super-secret-key-change-this-in-production-min-32-chars` with the generated secret

## Step 5: Install npm Dependencies

1. **Open terminal in project directory:**
   - Navigate to your project folder: `d:\Clone`
   - Open PowerShell or Command Prompt in this directory

2. **Install all dependencies:**
   ```bash
   npm install
   ```

   This will install all packages listed in `package.json`. It may take a few minutes.

3. **Verify installation:**
   - Check that `node_modules` folder was created
   - You should see no errors in the terminal

## Step 6: (Optional) Seed Sample Products

To populate your database with sample products:

```bash
npm run seed
```

This will create sample products in your database that you can browse and test with.

## Step 7: Run the Development Server

1. **Start the development server:**
   ```bash
   npm run dev
   ```

2. **You should see:**
   ```
   ▲ Next.js 14.x.x
   - Local:        http://localhost:3000
   - Ready in X seconds
   ```

3. **Open your browser:**
   - Navigate to: http://localhost:3000
   - You should see the Ajio homepage

## Step 8: Test the Application

1. **Register a new account:**
   - Click "Sign Up" in the header
   - Fill in your details
   - Create an account

2. **Browse products:**
   - If you ran the seed script, you'll see sample products
   - Otherwise, you can add products via the API

3. **Test features:**
   - Add products to cart
   - Add products to wishlist
   - Complete checkout process

## Troubleshooting

### MongoDB Connection Issues

**Error: "MongoServerError: connect ECONNREFUSED"**
- Make sure MongoDB service is running
- Check Services (Win + R → `services.msc`)
- Start MongoDB service if it's stopped

**Error: "MongooseError: Operation timed out"**
- Verify MongoDB is running: `mongosh`
- Check if port 27017 is not blocked by firewall
- Try restarting MongoDB service

### npm Install Issues

**Error: "npm ERR! code ERESOLVE"**
- Try: `npm install --legacy-peer-deps`
- Or: `npm install --force`

**Error: "Permission denied"**
- Run terminal as Administrator
- Or use: `npm install --prefix .`

### Next.js Issues

**Error: "Port 3000 is already in use"**
- Kill the process using port 3000:
  ```powershell
  netstat -ano | findstr :3000
  taskkill /PID <PID> /F
  ```
- Or change port: `npm run dev -- -p 3001`

**Error: "Module not found"**
- Delete `node_modules` and `package-lock.json`
- Run `npm install` again

### Environment Variables Not Working

- Make sure file is named exactly `.env.local` (not `.env.local.txt`)
- Restart the development server after changing `.env.local`
- Check that there are no spaces around the `=` sign in `.env.local`

## Common Commands

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Seed sample products
npm run seed

# Run linter
npm run lint
```

## Next Steps

1. ✅ MongoDB is running
2. ✅ `.env.local` is configured
3. ✅ Dependencies are installed
4. ✅ Development server is running
5. 🎉 Start building and customizing!

## Additional Resources

- MongoDB Documentation: https://docs.mongodb.com/
- Next.js Documentation: https://nextjs.org/docs
- Mongoose Documentation: https://mongoosejs.com/docs/


