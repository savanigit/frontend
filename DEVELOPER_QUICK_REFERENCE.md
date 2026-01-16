# 🚀 Developer Quick Reference Card
## Neural Roots 🌱 - Frontend Dashboard

---

## 📁 Project Structure

```
frontend/
├── 📄 Documentation
│   ├── BACKEND_CONNECTION_QUICKSTART.md  ⭐ Start here for backend
│   ├── BACKEND_INTEGRATION.md           📖 Complete guide
│   ├── INTEGRATION_SUMMARY.md           📊 Overview
│   ├── ARCHITECTURE_DIAGRAMS.md         🎨 Visual guides
│   ├── MOCK_DATA_DOCUMENTATION.md       📋 Data reference
│   └── IMPLEMENTATION.md                🔧 Component details
│
├── 🎨 Components
│   ├── CommandCenter.tsx                Dashboard overview
│   ├── FleetModule.tsx                  Map + driver tracking
│   ├── FarmersModule.tsx                Farmer network
│   ├── MarketTerminal.tsx               Price management
│   ├── WholesalersModule.tsx            Wholesaler operations
│   └── AnalyticsDashboard.tsx           Charts & metrics
│
├── 📊 Data & Types
│   ├── data/mockData.ts                 Mock data + interfaces
│   ├── types/backend.ts                 Backend types (NEW)
│   └── lib/config.ts                    Configuration (NEW)
│
└── 🔌 API Layer (NEW)
    └── lib/api/
        ├── client.ts                    HTTP client
        └── services/                    API services
```

---

## ⚡ Quick Commands

```bash
# Development
npm run dev              # Start dev server (http://localhost:3000)
npm run build            # Production build
npm run start            # Start production server

# Testing
npm run lint             # Run ESLint
npm run type-check       # TypeScript check

# Backend Connection
# 1. Create .env.local
# 2. Set NEXT_PUBLIC_API_URL
# 3. Flip feature flag in lib/config.ts
```

---

## 🔧 Environment Setup

```bash
# .env.local (Development)
NEXT_PUBLIC_API_URL=http://localhost:8000
NEXT_PUBLIC_WS_URL=ws://localhost:8000/ws
NEXT_PUBLIC_BACKEND_ENV=development

# .env.production (Production)
NEXT_PUBLIC_API_URL=https://api.neuralroots.com
NEXT_PUBLIC_WS_URL=wss://api.neuralroots.com/ws
NEXT_PUBLIC_BACKEND_ENV=production
```

---

## 🎛️ Feature Flags (lib/config.ts)

```typescript
export const FEATURE_FLAGS = {
  USE_BACKEND_API: false,          // 👈 Set true to connect backend
  USE_MOCK_DATA: true,             // 👈 Set false when backend ready
  ENABLE_IOT_MONITORING: true,
  ENABLE_REAL_TIME_TRACKING: true,
  ENABLE_WHATSAPP_INTEGRATION: false,
};
```

---

## 📊 Mock Data Overview

| Entity | Count | Location |
|---|---|---|
| Farmers | 10 | `farmersData` |
| Drivers | 8 | `driversData` |
| Market Items | 12 | `marketItemsData` |
| Wholesalers | 12 | `wholesalersData` |

**Total Simulated Value:** ₹12.4M in transactions

---

## 🔌 Backend API Endpoints

### Must-Have (Phase 1)
```
GET  /api/v1/prices              # Get all crop prices
GET  /api/v1/drivers             # Get driver list
POST /whatsapp                   # WhatsApp webhook (Twilio)
```

### Should-Have (Phase 2)
```
POST /api/v1/bookings            # Create booking
GET  /api/v1/bookings/{id}       # Get booking details
GET  /api/v1/bookings/{id}/track # Track delivery
```

### Nice-to-Have (Phase 3)
```
GET  /api/v1/iot/readings/{id}   # IoT sensor data
WS   /ws/drivers                 # Real-time GPS tracking
WS   /ws/iot/alerts              # Live sensor alerts
```

---

## 🎨 Key Components

### CommandCenter.tsx
**Purpose:** Overview dashboard with metrics and activity feed
**Props:** `farmers`, `drivers`, `marketItems`, `wholesalers`, `onNavigate`
**Features:** Revenue cards, activity feed, quick navigation

### FleetModule.tsx
**Purpose:** Live map with driver tracking
**Props:** `drivers`
**Features:** Real-time GPS, status updates, route display
**Library:** React-Leaflet (OpenStreetMap)

### MarketTerminal.tsx
**Purpose:** Crop price management
**Props:** `marketItems`, `onUpdatePrice`
**Features:** Editable prices, trend indicators, spoilage risk
**Backend Ready:** ✅ Shows IoT data when available

### FarmersModule.tsx
**Purpose:** Farmer network management
**Props:** `farmers`
**Features:** Transaction history, ratings, contact details
**Backend Ready:** ✅ Shows IoT kit status

---

## 📱 IoT Integration

### Device Specs
- **Hardware:** ESP32-CAM + DHT22 sensor
- **Connectivity:** WiFi (uploads every 5 min)
- **Battery:** 8-12 hours portable operation
- **Measurements:** Temperature, Humidity, Visual health

### Frontend Display
```tsx
// When backend connected, shows:
{iot.freshnessScore && (
  <Badge variant="success">
    🌟 Fresh Score: {iot.freshnessScore}/100
  </Badge>
)}

{iot.temperature && (
  <div>🌡️ {iot.temperature}°C</div>
)}

{iot.lastImageUrl && (
  <img src={iot.lastImageUrl} alt="Live crop" />
)}
```

---

## 🔄 Data Flow: Mock → Backend

### Before (Mock Data)
```typescript
// Static import
import { farmersData } from '@/data/mockData';
const [farmers, setFarmers] = useState(farmersData);
```

### After (Backend Connected)
```typescript
// Dynamic fetch
import { apiClient } from '@/lib/api/client';
const [farmers, setFarmers] = useState([]);

useEffect(() => {
  async function loadFarmers() {
    const response = await apiClient.get('/api/v1/farmers');
    setFarmers(response.data);
  }
  loadFarmers();
}, []);
```

---

## 🐛 Troubleshooting

### Issue: CORS Error
**Solution:** Backend needs CORS middleware
```python
# Backend: main.py
from fastapi.middleware.cors import CORSMiddleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

### Issue: Mock Data Still Showing
**Solution:** Check feature flags
```typescript
// lib/config.ts
USE_BACKEND_API: true  // Must be true
USE_MOCK_DATA: false   // Must be false
```

### Issue: Can't Connect to Backend
**Solution:** Verify backend is running
```bash
# Test backend
curl http://localhost:8000/api/v1/prices

# Expected response
{"success": true, "data": {...}}
```

---

## 📦 Tech Stack

| Category | Technology |
|---|---|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| UI Components | Radix UI + shadcn/ui |
| Maps | React-Leaflet (OpenStreetMap) |
| State | React useState + localStorage |
| Icons | Lucide React |
| API Client | Axios (when backend connected) |

---

## 🎯 Backend Integration Checklist

- [ ] Backend deployed and accessible
- [ ] `.env.local` configured with API URL
- [ ] Feature flags updated in `lib/config.ts`
- [ ] API client created in `lib/api/client.ts`
- [ ] CORS configured in backend
- [ ] Test endpoint: `curl http://localhost:8000/api/v1/prices`
- [ ] Frontend loads backend data successfully
- [ ] IoT devices registered (optional)
- [ ] WhatsApp webhook configured (optional)
- [ ] Real-time WebSocket working (optional)

---

## 📚 Learning Path

### New to the Project?
1. **Start:** [QUICKSTART.md](QUICKSTART.md) - Run dashboard locally
2. **Understand:** [IMPLEMENTATION.md](IMPLEMENTATION.md) - How it works
3. **Explore:** Play with UI, check mock data in browser

### Ready to Connect Backend?
1. **Quick:** [BACKEND_CONNECTION_QUICKSTART.md](BACKEND_CONNECTION_QUICKSTART.md) - 30 min guide
2. **Deep Dive:** [BACKEND_INTEGRATION.md](BACKEND_INTEGRATION.md) - Complete reference
3. **Visualize:** [ARCHITECTURE_DIAGRAMS.md](ARCHITECTURE_DIAGRAMS.md) - System flow

### Building Features?
1. **Types:** Check `types/backend.ts` for interfaces
2. **Config:** Use `lib/config.ts` for settings
3. **Data:** Refer to `MOCK_DATA_DOCUMENTATION.md`

---

## 🔑 Key Files Reference

| File | Purpose | When to Edit |
|---|---|---|
| `lib/config.ts` | API config, feature flags | Connecting backend |
| `types/backend.ts` | TypeScript interfaces | Adding new features |
| `data/mockData.ts` | Mock data + interfaces | Testing new data |
| `app/page.tsx` | Main dashboard | Major UI changes |
| `.env.local` | Environment variables | Backend URL changes |

---

## 💡 Pro Tips

1. **Mock Data is Your Friend:** Keep it as fallback even with backend
2. **Feature Flags:** Toggle features without code changes
3. **TypeScript:** Leverage types for autocomplete and safety
4. **Browser DevTools:** Network tab shows all API calls
5. **localStorage:** Data persists between sessions in dev mode
6. **Real-time Updates:** Simulate with intervals in mock mode

---

## 🆘 Quick Help

**Backend not connecting?**
→ See [BACKEND_CONNECTION_QUICKSTART.md](BACKEND_CONNECTION_QUICKSTART.md) - Section: Troubleshooting

**Need API reference?**
→ See [BACKEND_INTEGRATION.md](BACKEND_INTEGRATION.md) - Section: API Endpoints

**Want to understand data flow?**
→ See [ARCHITECTURE_DIAGRAMS.md](ARCHITECTURE_DIAGRAMS.md) - Section: Data Flow

**Looking for specific mock data?**
→ See [MOCK_DATA_DOCUMENTATION.md](MOCK_DATA_DOCUMENTATION.md)

---

## 📞 Support Resources

- **Documentation:** All `.md` files in root directory
- **Code Examples:** See `lib/api/services/` for patterns
- **Type Reference:** `types/backend.ts` has all interfaces
- **Configuration:** `lib/config.ts` has all settings

---

**Last Updated:** January 16, 2026  
**Version:** 2.0 (Backend Integration Ready)  
**Status:** Production Ready ✅

---

*Keep this card handy while developing! 🚀*
