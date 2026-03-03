╔══════════════════════════════════════════════════════════════════╗
║              🔧 LOCALHOST CONNECTION TROUBLESHOOTING 🔧          ║
╚══════════════════════════════════════════════════════════════════╝

❌ PROBLEM: "localhost refused to connect" or "Cannot reach server"

✅ SOLUTION: Follow these steps in order

════════════════════════════════════════════════════════════════════

STEP 1: VERIFY SERVER IS RUNNING
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Open PowerShell and run:
```powershell
cd d:\Clone
npm run dev
```

Expected output:
✓ Next.js 14.2.35
✓ Local: http://localhost:3001
✓ Ready in X.Xs

If you see "Ready in X.Xs" → Server is running ✅


STEP 2: CHECK PORT NUMBER
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The server runs on PORT 3001 (not 3000)

❌ WRONG: http://localhost:3000
✅ CORRECT: http://localhost:3001


STEP 3: BROWSER REFRESH
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Try these refresh options:

1. Soft Refresh:
   Press: Ctrl + R
   Or: Click refresh button

2. Hard Refresh (Clear Cache):
   Press: Ctrl + Shift + R
   Or: Ctrl + F5

3. Open in Incognito/Private:
   Press: Ctrl + Shift + P (Chrome)
   Or: Ctrl + Shift + N (Firefox)
   Then type: http://localhost:3001


STEP 4: CLEAR BROWSER CACHE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Chrome/Edge:
1. Press: Ctrl + Shift + Delete
2. Select: All time
3. Check: Cookies and other site data
4. Click: Clear data
5. Close tab and reopen


STEP 5: CLOSE OTHER PROCESSES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Kill any processes using port 3000-3001:

Open PowerShell as Admin:
```powershell
# Find process on port 3000
Get-Process | Where-Object {$_.ProcessName -like "*node*"} | Stop-Process -Force

# Restart server
cd d:\Clone
npm run dev
```


STEP 6: RESTART EVERYTHING
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. Close all terminal windows
2. Close the browser
3. Open new PowerShell
4. Run:
   ```powershell
   cd d:\Clone
   npm run dev
   ```
5. Wait for "✓ Ready in X.Xs"
6. Open browser to: http://localhost:3001


STEP 7: CHECK FIREWALL
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Windows Firewall might block Node.js:

1. Open Windows Defender Firewall
2. Click "Allow an app through firewall"
3. Find "Node.js"
4. Make sure both "Private" and "Public" are checked
5. Click OK

Or allow port 3001:
1. Windows Defender Firewall
2. "Allow an app through firewall"
3. Click "Allow another app"
4. Browse and select node.exe from:
   C:\Program Files\nodejs\node.exe


════════════════════════════════════════════════════════════════════

📋 QUICK CHECKLIST
════════════════════════════════════════════════════════════════════

✓ Server is running (npm run dev)
✓ Using correct port (3001, not 3000)
✓ Browser address is: http://localhost:3001
✓ Tried hard refresh (Ctrl+F5)
✓ Cleared browser cache
✓ Firewall allows Node.js
✓ No other apps on port 3001


🎯 EXPECTED RESULTS
════════════════════════════════════════════════════════════════════

When connected successfully, you should see:

✅ Junu's World logo in header
✅ Beautiful purple-pink hero banner
✅ 6 featured products displayed
✅ Navigation menu working
✅ Search bar visible
✅ Login/Sign Up buttons in top right


════════════════════════════════════════════════════════════════════

🔗 CORRECT URLS

🏠 Home Page:        http://localhost:3001
🛍️  Products Page:    http://localhost:3001/products
🔐 Login Page:       http://localhost:3001/login
📝 Register Page:    http://localhost:3001/register

DO NOT use:
❌ http://localhost:3000    (Port is wrong)
❌ http://127.0.0.1:3001    (Use localhost instead)
❌ http://192.168.1.x:3001  (Use localhost instead)


════════════════════════════════════════════════════════════════════

💡 COMMON ISSUES & FIXES

ISSUE 1: "Port 3000 is in use"
SOLUTION: Server auto-switches to 3001 ✓ (This is normal!)

ISSUE 2: "Connection refused"
SOLUTION: 
- Make sure npm run dev completed with "✓ Ready"
- Check if port 3001 is free
- Kill other Node processes

ISSUE 3: "Blank page or error"
SOLUTION:
- Hard refresh (Ctrl+F5)
- Clear all cookies/cache
- Try incognito window

ISSUE 4: "Images not loading"
SOLUTION:
- This is OK for now
- Refresh page
- Check browser console (F12)

ISSUE 5: "Can't login"
SOLUTION:
- Use exact email: demo@junusworld.com
- Use exact password: demo123
- Create new account if needed


════════════════════════════════════════════════════════════════════

📞 STILL NOT WORKING?

Try this complete reset:

1. Open PowerShell as Administrator
2. Run:
   ```powershell
   # Stop all Node processes
   Get-Process node -ErrorAction SilentlyContinue | Stop-Process -Force
   
   # Navigate to project
   cd d:\Clone
   
   # Clear cache
   Remove-Item -Path .next -Recurse -Force -ErrorAction SilentlyContinue
   
   # Start fresh
   npm run dev
   ```

3. Wait for "✓ Ready in X.Xs"
4. Open: http://localhost:3001


════════════════════════════════════════════════════════════════════

✨ SUCCESS INDICATORS

When everything works:

✓ Junu's World appears at http://localhost:3001
✓ Hero banner displays beautifully
✓ You can see 6 products
✓ Login button works
✓ Search bar is functional
✓ Mobile menu responds
✓ No red error messages


════════════════════════════════════════════════════════════════════

🎉 IF STILL STUCK

The server IS running. It's just a browser connectivity issue.

Try these final steps:

1. Restart computer completely
2. Open new PowerShell
3. Run: cd d:\Clone && npm run dev
4. Wait 5 seconds
5. Open Chrome to: http://localhost:3001

This should resolve 99% of issues!


════════════════════════════════════════════════════════════════════

📝 KEEP THIS HANDY

Server URL: http://localhost:3001
Test Email: demo@junusworld.com
Test Pass:  demo123
Port:       3001 (NOT 3000)
Status:     Should show "Ready in X.Xs"

Happy shopping! 🛍️✨
