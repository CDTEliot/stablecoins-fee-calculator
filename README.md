# Stripe Cross-Border Fee Calculator

A tool that lets users connect their Stripe account and instantly see how much they could save on international payments using Stripe's Bridge (stablecoin infrastructure).

## Demo

Type **demo** in the key field to see the full flow with sample data.

## Creating a Restricted Key

Users need a **restricted key** with read-only permissions (safer than secret keys):

1. Go to [dashboard.stripe.com/apikeys](https://dashboard.stripe.com/apikeys)
2. Click **"Create restricted key"**
3. Name it "Fee Calculator"
4. Set these permissions:
   - **Payouts** → Read
   - **Transfers** → Read
5. Click "Create key"
6. Copy the key (starts with `rk_live_` or `rk_test_`)

Or use this direct link to pre-fill permissions:
[Create Restricted Key](https://dashboard.stripe.com/apikeys/create?name=Fee%20Calculator&permissions%5B%5D=rak_payout_read&permissions%5B%5D=rak_transfer_read)

---

## Step-by-Step Deployment Guide

### Prerequisites
- A computer with internet
- A GitHub account (free): https://github.com/signup
- A Vercel account (free): https://vercel.com/signup

---

## Step 1: Install Node.js

**Mac:**
```bash
# Install Homebrew first if you don't have it
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# Install Node.js
brew install node
```

**Windows:**
Download and install from https://nodejs.org (use the LTS version)

**Verify installation:**
```bash
node --version   # Should show v18 or higher
npm --version    # Should show 9 or higher
```

---

## Step 2: Install Git

**Mac:**
```bash
brew install git
```

**Windows:**
Download from https://git-scm.com/download/win

**Configure git:**
```bash
git config --global user.name "Your Name"
git config --global user.email "your@email.com"
```

---

## Step 3: Download This Project

If you received this as a zip file:
1. Unzip it to a folder on your computer
2. Open Terminal (Mac) or Command Prompt (Windows)
3. Navigate to the folder:
```bash
cd path/to/stripe-fee-calculator
```

---

## Step 4: Test Locally

```bash
# Install dependencies
npm install

# Start local server
npm run dev
```

Open http://localhost:5173 in your browser. You should see the calculator!

Press `Ctrl+C` to stop the local server when done testing.

---

## Step 5: Create GitHub Repository

1. Go to https://github.com/new
2. Name it `stripe-fee-calculator`
3. Keep it **Public** (required for free Vercel hosting)
4. Don't initialize with README (we have one)
5. Click "Create repository"

You'll see a page with instructions. Use the "push an existing repository" commands:

```bash
# In your project folder, run these commands:
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/stripe-fee-calculator.git
git push -u origin main
```

Replace `YOUR_USERNAME` with your actual GitHub username.

---

## Step 6: Deploy to Vercel

1. Go to https://vercel.com/new
2. Click "Import Git Repository"
3. Select your `stripe-fee-calculator` repo
4. Click "Import"
5. Keep all default settings
6. Click "Deploy"

Wait 1-2 minutes for deployment...

**Done!** You'll get a URL like `stripe-fee-calculator.vercel.app`

---

## Step 7: Custom Domain (Optional)

1. In Vercel dashboard, go to your project
2. Click "Settings" → "Domains"
3. Add your domain (e.g., `calculator.yourcompany.com`)
4. Follow DNS instructions shown

---

## Updating the Site

After making changes:

```bash
git add .
git commit -m "Description of changes"
git push
```

Vercel automatically redeploys within ~30 seconds.

---

## Project Structure

```
stripe-fee-calculator/
├── api/
│   └── stripe.js      # Backend: proxies Stripe API calls
├── src/
│   ├── App.jsx        # Main React component
│   └── main.jsx       # Entry point
├── index.html         # HTML template
├── package.json       # Dependencies
├── vite.config.js     # Build config
├── vercel.json        # Vercel config
└── README.md          # This file
```

---

## How It Works

1. User enters a restricted key (or types "demo")
2. Frontend sends key to `/api/stripe` (our backend)
3. Backend calls Stripe API to fetch last 30 days of payouts/transfers
4. Returns total volume and transaction count
5. Frontend calculates savings vs Bridge fees
6. Shows results

The restricted key:
- Only has read access to payouts and transfers
- Cannot make charges, refunds, or any changes
- Sent over HTTPS (encrypted)
- Never stored or logged

---

## Customization

**Change colors:** Edit the `styles` object in `src/App.jsx`

**Change fee rates:** Edit `LEGACY_FEES` and `BRIDGE_FEES` at top of `src/App.jsx`

**Add countries:** Add to the `COUNTRIES` array in `src/App.jsx`

**Change CTA link:** Search for `stripe.com/use-cases/crypto` and replace

---

## Troubleshooting

**"npm not found"** → Restart terminal after installing Node.js

**"git not found"** → Restart terminal after installing Git

**Vercel build fails** → Check the build logs in Vercel dashboard

**API returns 401** → The Stripe key is invalid or doesn't have required permissions

---

## Support

Built by Claude. For issues, check:
- Vercel docs: https://vercel.com/docs
- Stripe API: https://stripe.com/docs/api
