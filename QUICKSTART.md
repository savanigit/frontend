# Quick Start Guide - NEURAL ROOTS 🌱

Get up and running with Neural Roots in under 5 minutes.

---

## Prerequisites

Ensure you have these installed:
- **Node.js** 18.17.0 or higher ([Download](https://nodejs.org/))
- **npm** 9.0.0 or higher (comes with Node.js)
- **Git** (optional, for cloning)

Check versions:
```bash
node --version  # Should show v18.17.0 or higher
npm --version   # Should show 9.0.0 or higher
```

---

## Installation

### Step 1: Navigate to Project
```bash
cd /Users/savanithakur/Documents/Work/frontend
```

### Step 2: Install Dependencies
```bash
npm install
```
⏱️ This takes 1-2 minutes. You should see:
```
added 500+ packages in 90s
```

### Step 3: Start Development Server
```bash
npm run dev
```
✅ You should see:
```
▲ Next.js 15.5.9
- Local:    http://localhost:3000
✓ Ready in 1.2s
```

### Step 4: Open in Browser
Navigate to: **http://localhost:3000**

🎉 You should see the Neural Roots dashboard!

---

## First Look - Navigation Tour

### 1. Command Center (Default View)
**What you see:**
- 4 stat cards with live pulsing indicators
- Recent Activity feed (7 events)
- Top 5 Performers with farmer icons

**Try this:**
- Watch the numbers animate on load
- Notice the pulsing dots indicating live updates

### 2. Live Fleet (Sidebar → 2nd tab)
**What you see:**
- Left: List of 8 drivers
- Right: Interactive dark map with truck markers

**Try this:**
- Click any driver in the list
- Watch the map smoothly fly to their location
- Green markers = Available drivers
- Red markers = Busy drivers

### 3. Transport Analytics (Sidebar → 3rd tab)
**What you see:**
- Active deliveries with progress bars
- Fleet overview (4 vehicle types)
- Performance metrics

**Try this:**
- Observe the delivery progress visualization
- Check fleet distribution

### 4. Farmer Network (Sidebar → 4th tab)
**What you see:**
- Table with 10 farmers
- Status badges (Connected/Pending)

**Try this:**
- Click any farmer row
- Sheet panel opens from the right
- View transaction history (3-4 transactions per farmer)
- Click "Assign Logistics" for a toast notification

### 5. Wholesaler Network (Sidebar → 5th tab)
**What you see:**
- Table with 11 wholesalers/traders
- Business names and GST numbers
- Credit limits and specializations

**Try this:**
- Click any wholesaler row
- View detailed business profile
- Check purchase history (3-4 transactions)
- See profit margins and stock status
- Review active orders and total volume traded

### 6. Market Terminal (Sidebar → 6th tab)
**What you see:**
- 12 market items with prices
- Spoilage risk indicators
- Up/Down trend arrows

**Try this:**
- Click any price number
- Input box appears
- Type a new price (e.g., 250)
- Press Enter or click away
- Toast notification: "📢 Price Broadcasted!"
- Arrow updates automatically (↑ if increased, ↓ if decreased)

### 6. Analytics Dashboard (Sidebar → 6th tab)
**What you see:**
- Revenue overview cards
- Top 5 crops with growth percentages
- Regional performance (6 regions)
- 6-month trend chart

**Try this:**
- Analyze revenue growth indicators
- Check crop performance rankings

---

## Interactive Features to Test

### Simulation Overlay
**Location:** Bottom right corner (all tabs)

**What it does:**
- Shows "System Online" badge
- Every 15 seconds: Toast notification appears
- Simulates live events:
  - New harvests
  - Driver assignments
  - Price updates
  - Payment processing

**Try this:**
1. Wait 15 seconds after page load
2. Toast notification appears in top-right
3. Click the badge to toggle simulation on/off

### Live Driver Tracking
**Location:** Live Fleet tab

**What it does:**
- Drivers move slightly every 2 seconds
- Positions update automatically

**Try this:**
1. Go to Live Fleet tab
2. Watch a driver's coordinates slowly change
3. Map markers update in real-time

### Persistent State
**Location:** All editable data

**What it does:**
- Market prices save to localStorage
- Driver positions save to localStorage
- Survives page refresh

**Try this:**
1. Change a market price
2. Refresh the page (Cmd/Ctrl + R)
3. Price change is still there!

---

## Common Actions Cheat Sheet

| Action | Steps |
|--------|-------|
| **Change market price** | Market Terminal → Click price → Type new value → Enter |
| **View farmer details** | Farmer Network → Click any row → Sheet opens |
| **Track specific driver** | Live Fleet → Click driver in list → Map flies to location |
| **Toggle simulation** | Click "System Online" badge (bottom right) |
| **Switch tabs** | Click any of 6 sidebar items |

---

## Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| **Esc** | Close farmer detail sheet |
| **Enter** | Submit price edit in Market Terminal |
| **Tab** | Navigate between editable fields |
| **Cmd/Ctrl + R** | Refresh page (state persists) |

---

## Project Structure Overview

```
frontend/
├── app/
│   ├── page.tsx          ← Main router (start here)
│   └── layout.tsx        ← Root layout with Leaflet CSS
│
├── components/
│   ├── CommandCenter.tsx      ← Dashboard (default view)
│   ├── FleetModule.tsx        ← Driver tracking wrapper
│   ├── LeafletMap.tsx         ← Interactive map
│   ├── FarmersModule.tsx      ← Farmer network + drill-down
│   ├── MarketTerminal.tsx     ← Price management
│   ├── TransportAnalytics.tsx ← Logistics overview
│   ├── AnalyticsDashboard.tsx ← Business intelligence
│   ├── Sidebar.tsx            ← Navigation
│   └── SimulationOverlay.tsx  ← Live notifications
│
├── data/
│   └── mockData.ts       ← 10 farmers, 8 drivers, 12 items
│
└── hooks/
    └── use-local-storage.ts ← Persistent state hook
```

---

## Development Commands

```bash
# Start dev server (hot reload enabled)
npm run dev

# Build for production
npm run build

# Start production server
npm run start

# Run type checking
npm run type-check

# Lint code
npm run lint
```

---

## Customization Quick Tips

### Change Theme Colors
**File:** `app/globals.css`
```css
/* Primary color (currently emerald-500) */
--primary: 160 84% 39%;  /* Change to your color */
```

### Add More Farmers
**File:** `data/mockData.ts`
```typescript
export const farmersData: Farmer[] = [
  // Add new farmer object here
  {
    id: 'F011',
    name: 'Your Farmer Name',
    village: 'Your Village, Maharashtra',
    // ... rest of fields
  }
];
```

### Change Map Center
**File:** `components/LeafletMap.tsx`
```typescript
// Line 18
center: [19.0760, 72.8777]  // [Latitude, Longitude]
// Change to your region's coordinates
```

### Adjust Simulation Speed
**File:** `components/SimulationOverlay.tsx`
```typescript
// Line 15
}, 15000); // 15 seconds - change to your preference
```

---

## Troubleshooting

### Port Already in Use
```bash
# Error: Port 3000 is in use
# Solution: Use a different port
npm run dev -- -p 3001
```

### Map Not Loading
1. Check browser console for errors
2. Verify Leaflet CSS is loaded (check Network tab)
3. Try hard refresh: Cmd+Shift+R (Mac) or Ctrl+Shift+R (Windows)

### Changes Not Reflecting
1. Check if dev server is running
2. Look for compilation errors in terminal
3. Try restarting dev server: Ctrl+C then `npm run dev`

### TypeScript Errors in IDE
```bash
# Restart TypeScript server in VS Code
Cmd/Ctrl + Shift + P → "TypeScript: Restart TS Server"
```

---

## Next Steps

### For Developers
1. Read **ARCHITECTURE.md** for system design
2. Read **IMPLEMENTATION.md** for code patterns
3. Check `data/mockData.ts` for data structures
4. Explore component files in `components/`

### For Designers
1. Customize colors in `tailwind.config.ts`
2. Modify layouts in component files
3. Update icons (using lucide-react)
4. Adjust spacing/sizing with Tailwind classes

### For Product Managers
1. Test all 6 modules
2. Verify data accuracy in mockData.ts
3. Document feature requests
4. Review analytics dashboard for insights

---

## Support & Resources

### Documentation
- [Next.js Docs](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Shadcn UI](https://ui.shadcn.com/)
- [Leaflet API](https://leafletjs.com/reference.html)

### Internal Docs
- **ARCHITECTURE.md** - System design and decisions
- **IMPLEMENTATION.md** - Code patterns and examples
- **README.md** - Project overview

### Getting Help
1. Check browser console for errors
2. Review IMPLEMENTATION.md for code examples
3. Search error messages in documentation
4. Check GitHub issues (if applicable)

---

## Quick Reference Card

```
╔═══════════════════════════════════════════════════════════╗
║  NEURAL ROOTS 🌱 - Quick Reference                            ║
╠═══════════════════════════════════════════════════════════╣
║  Start Dev:        npm run dev                            ║
║  URL:              http://localhost:3000                  ║
║  Files to Edit:    components/*.tsx, data/mockData.ts     ║
║  State Storage:    localStorage (browser)                 ║
║  Map Library:      Leaflet (manual implementation)        ║
║  UI Library:       Shadcn UI + Tailwind CSS              ║
║  Icons:            Lucide React                           ║
╚═══════════════════════════════════════════════════════════╝
```

---

**Happy Coding! 🚀**

**Last Updated:** January 14, 2026  
**Quick Start Version:** 1.0.0
