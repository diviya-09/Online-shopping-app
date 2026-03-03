# MongoDB Setup Options

You have **two options** for MongoDB. Choose the one that works best for you:

---

## Option 1: MongoDB Atlas (Cloud - Recommended for Beginners) ⭐

**No download required!** MongoDB Atlas is a free cloud-hosted database.

### Advantages:
- ✅ No installation needed
- ✅ Works immediately
- ✅ Free tier available (512MB storage)
- ✅ Accessible from anywhere
- ✅ Automatic backups
- ✅ No local setup required

### Steps:

1. **Create a free account:**
   - Visit: https://www.mongodb.com/cloud/atlas/register
   - Sign up with email or Google account

2. **Create a free cluster:**
   - Click "Build a Database"
   - Choose "FREE" (M0) tier
   - Select a cloud provider (AWS, Google Cloud, or Azure)
   - Choose a region closest to you
   - Click "Create"

3. **Set up database access:**
   - Go to "Database Access" (left sidebar)
   - Click "Add New Database User"
   - Choose "Password" authentication
   - Create username and password (save these!)
   - Set privileges to "Atlas Admin"
   - Click "Add User"

4. **Configure network access:**
   - Go to "Network Access" (left sidebar)
   - Click "Add IP Address"
   - Click "Allow Access from Anywhere" (for development)
   - Or add your specific IP address
   - Click "Confirm"

5. **Get connection string:**
   - Go to "Database" (left sidebar)
   - Click "Connect" on your cluster
   - Choose "Connect your application"
   - Copy the connection string
   - It looks like: `mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority`

6. **Update `.env.local`:**
   ```env
   MONGODB_URI=mongodb+srv://your-username:your-password@cluster0.xxxxx.mongodb.net/ajio-ecommerce?retryWrites=true&w=majority
   ```
   - Replace `your-username` with your database username
   - Replace `your-password` with your database password
   - Replace `cluster0.xxxxx` with your actual cluster address
   - Add `/ajio-ecommerce` before the `?` to specify database name

7. **That's it!** No download or installation needed.

---

## Option 2: MongoDB Community Edition (Local Installation)

**Requires download and installation** on your computer.

### Advantages:
- ✅ Works offline
- ✅ No internet required
- ✅ Full control over data
- ✅ No cloud account needed
- ✅ Unlimited storage (your disk space)

### Disadvantages:
- ❌ Requires installation
- ❌ Takes up disk space
- ❌ Need to manage backups yourself
- ❌ Only accessible from your computer

### Steps:

1. **Download MongoDB:**
   - Visit: https://www.mongodb.com/try/download/community
   - Select:
     - Version: Latest
     - Platform: Windows
     - Package: MSI
   - Click "Download"

2. **Install MongoDB:**
   - Run the downloaded `.msi` file
   - Choose "Complete" installation
   - Check "Install MongoDB as a Service"
   - Keep default settings
   - Click "Install"

3. **Verify installation:**
   ```powershell
   mongosh
   # Type 'exit' to leave
   ```

4. **Your `.env.local` is already configured:**
   ```env
   MONGODB_URI=mongodb://localhost:27017/ajio-ecommerce
   ```
   - This is already set up! ✅

---

## Which Should You Choose?

### Choose **MongoDB Atlas** if:
- ✅ You're new to MongoDB
- ✅ You want to get started quickly
- ✅ You don't want to install software
- ✅ You want to access your database from multiple devices
- ✅ You want automatic backups

### Choose **Local MongoDB** if:
- ✅ You want to work offline
- ✅ You prefer local development
- ✅ You don't want to create cloud accounts
- ✅ You want full control over your database
- ✅ You have enough disk space

---

## Quick Comparison

| Feature | MongoDB Atlas | Local MongoDB |
|---------|--------------|---------------|
| Download Required | ❌ No | ✅ Yes |
| Installation | ❌ No | ✅ Yes |
| Internet Required | ✅ Yes | ❌ No |
| Free Tier | ✅ 512MB | ✅ Unlimited |
| Setup Time | 5-10 minutes | 15-20 minutes |
| Best For | Beginners, Cloud | Local Development |

---

## Recommendation

**For beginners:** Start with **MongoDB Atlas** - it's faster to set up and you don't need to install anything.

**For local development:** Use **Local MongoDB** if you prefer working offline or want more control.

---

## Already Have `.env.local`?

Your current `.env.local` is configured for **local MongoDB**:
```env
MONGODB_URI=mongodb://localhost:27017/ajio-ecommerce
```

If you choose **MongoDB Atlas**, just replace this line with your Atlas connection string!


