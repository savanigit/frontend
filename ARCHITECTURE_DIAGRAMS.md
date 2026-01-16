# System Architecture Diagrams
## Neural Roots 🌱 - Visual Reference Guide

---

## 1. Complete System Architecture

```
┌────────────────────────────────────────────────────────────────────────────┐
│                          USER INTERFACES                                   │
├────────────────────────────────────────────────────────────────────────────┤
│                                                                            │
│  ┌──────────────┐   ┌──────────────┐   ┌──────────────┐                 │
│  │   Farmer     │   │  Wholesaler  │   │   Platform   │                 │
│  │  (WhatsApp)  │   │     (Web)    │   │   Admin      │                 │
│  └──────┬───────┘   └──────┬───────┘   └──────┬───────┘                 │
│         │                  │                   │                          │
└─────────┼──────────────────┼───────────────────┼──────────────────────────┘
          │                  │                   │
          │ WhatsApp         │ HTTPS             │ HTTPS
          │                  │                   │
┌─────────▼──────────────────▼───────────────────▼──────────────────────────┐
│                         FRONTEND LAYER                                     │
│                      Next.js Dashboard                                     │
│                                                                            │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐    │
│  │  Command    │  │    Fleet    │  │   Market    │  │   Farmer    │    │
│  │   Center    │  │  Tracking   │  │  Terminal   │  │   Network   │    │
│  └─────────────┘  └─────────────┘  └─────────────┘  └─────────────┘    │
│                                                                            │
│  Features:                                                                 │
│  • Real-time map with driver locations                                    │
│  • Price comparison (Mandi vs Village)                                    │
│  • IoT sensor data visualization                                          │
│  • Booking management                                                     │
│  • Analytics dashboard                                                    │
└────────────────────────────┬───────────────────────────────────────────────┘
                             │
                             │ REST API / WebSocket
                             │
┌────────────────────────────▼───────────────────────────────────────────────┐
│                         BACKEND LAYER                                      │
│                    FastAPI + LangGraph                                     │
│                                                                            │
│  ┌─────────────────────────────────────────────────────────────────────┐ │
│  │                    LangGraph AI Agent Workflow                      │ │
│  │                                                                     │ │
│  │  ┌─────────────┐      ┌─────────────┐      ┌─────────────┐      │ │
│  │  │   Price     │─────▶│  Logistics  │─────▶│     AI      │      │ │
│  │  │   Scout     │      │   Matcher   │      │ Negotiator  │      │ │
│  │  │  Analyst    │      │             │      │ (Gemini 2.5)│      │ │
│  │  └─────────────┘      └─────────────┘      └──────┬──────┘      │ │
│  │                                                     │              │ │
│  │                                          ┌──────────▼──────────┐  │ │
│  │                                          │   Confirmation     │  │ │
│  │                                          │     Handler        │  │ │
│  │                                          └────────────────────┘  │ │
│  └─────────────────────────────────────────────────────────────────┘ │
│                                                                         │
│  API Endpoints:                                                         │
│  • GET  /api/v1/prices           • POST /api/v1/bookings              │
│  • GET  /api/v1/drivers          • GET  /api/v1/iot/readings          │
│  • POST /whatsapp (Twilio)       • WS   /ws/drivers                   │
└────────────┬────────────────┬────────────────┬────────────────────────────┘
             │                │                │
        ┌────▼───┐       ┌───▼────┐      ┌───▼──────┐
        │Supabase│       │  IoT   │      │  Twilio  │
        │Database│       │Devices │      │ WhatsApp │
        └────┬───┘       └───┬────┘      └──────────┘
             │               │
             │               │
┌────────────▼───────────────▼────────────────────────────────────────────────┐
│                        DATA & INTEGRATION LAYER                             │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  ┌────────────────┐    ┌────────────────┐    ┌────────────────┐          │
│  │   PostgreSQL   │    │  IoT Sensors   │    │   External     │          │
│  │   (Supabase)   │    │  ESP32-CAM     │    │   Services     │          │
│  │                │    │  DHT22         │    │                │          │
│  │  • Farmers     │    │                │    │  • Google Maps │          │
│  │  • Bookings    │    │  • Temperature │    │  • Gemini AI   │          │
│  │  • Drivers     │    │  • Humidity    │    │  • Razorpay    │          │
│  │  • Crops       │    │  • Images      │    │  • Twilio      │          │
│  │  • Transactions│    │  • GPS         │    │                │          │
│  └────────────────┘    └────────────────┘    └────────────────┘          │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## 2. Data Flow: Farmer Books Transport

```
┌─────────────────────────────────────────────────────────────────────────┐
│ STEP 1: Farmer Initiates                                               │
└─────────────────────────────────────────────────────────────────────────┘

Farmer WhatsApp
    │
    │ "I have 50kg tomatoes"
    ▼
Twilio Webhook (/whatsapp)
    │
    ▼
Backend receives message
    │
    ├─ Extract: crop = "tomatoes", quantity = 50
    └─ Identify farmer by phone number

┌─────────────────────────────────────────────────────────────────────────┐
│ STEP 2: LangGraph Agent Workflow                                       │
└─────────────────────────────────────────────────────────────────────────┘

[Price Scout Agent]
    │
    ├─ Query MARKET_DATA
    ├─ Village price: ₹20/kg
    ├─ Mandi price: ₹60/kg
    ├─ Profit: ₹40/kg × 50kg = ₹2000
    └─ Profit margin: 200%
    │
    ▼
[Logistics Matcher Agent]
    │
    ├─ Query DRIVERS database
    ├─ Find available drivers
    ├─ Match: "Rajesh" - Mini Truck - 2km away
    └─ Calculate transport cost: ₹800
    │
    ▼
[AI Negotiator - Gemini 2.5]
    │
    ├─ Generate personalized message
    ├─ Language: Hinglish (English + Hindi)
    ├─ Tone: Friendly, encouraging
    └─ Include: profit breakdown, driver details
    │
    ▼
Generated Message:
"🌾 Hi Ramesh! Good news!
Village: ₹20/kg | Mandi: ₹60/kg
Your 50kg can earn you ₹2000 extra profit!
🚚 Driver Rajesh is available (Mini Truck)
Transport: ₹800 | Net Profit: ₹1200
Reply YES to confirm pickup!"

┌─────────────────────────────────────────────────────────────────────────┐
│ STEP 3: Farmer Confirms                                                │
└─────────────────────────────────────────────────────────────────────────┘

Farmer replies: "YES"
    │
    ▼
[Confirmation Handler Agent]
    │
    ├─ Create booking in database
    ├─ Assign driver "Rajesh"
    ├─ Generate payment link (UPI/Razorpay)
    ├─ Send booking confirmation
    └─ Notify driver via SMS/WhatsApp
    │
    ▼
Response to Farmer:
"✅ Booking confirmed! #B789
🚚 Driver: Rajesh (+91-9876543210)
📍 Pickup: Your location (2km away)
⏰ ETA: 15 minutes
💳 Payment: Pay on delivery or [UPI Link]
📱 Track live: [Tracking Link]"

┌─────────────────────────────────────────────────────────────────────────┐
│ STEP 4: Real-time Tracking                                             │
└─────────────────────────────────────────────────────────────────────────┘

Driver GPS → Backend → WebSocket → Frontend Dashboard
    │
    ├─ Update map every 10 seconds
    ├─ Show ETA countdown
    └─ Notify if route deviation

IoT Sensor (if equipped)
    │
    ├─ ESP32-CAM captures crop image
    ├─ DHT22 measures temp (12°C) & humidity (68%)
    ├─ AI analyzes freshness (Score: 85/100)
    └─ Send to backend every 5 minutes
    │
    ▼
Alert to Farmer (if needed):
"⚠️ Temperature rising to 15°C
Sell within 24 hours for best price!"

┌─────────────────────────────────────────────────────────────────────────┐
│ STEP 5: Delivery & Payment                                             │
└─────────────────────────────────────────────────────────────────────────┘

Driver arrives at mandi
    │
    ├─ Mark as "Delivered"
    ├─ Update booking status
    └─ Trigger payment
    │
    ▼
Payment processed
    │
    ├─ Farmer receives: ₹2200 (₹3000 - ₹800 transport)
    ├─ Platform commission: ₹100
    └─ Driver payment: ₹800
    │
    ▼
Confirmation to Farmer:
"🎉 Delivery complete!
💰 Payment received: ₹2200
🌟 Please rate your experience"

┌─────────────────────────────────────────────────────────────────────────┐
│ STEP 6: Dashboard Update                                               │
└─────────────────────────────────────────────────────────────────────────┘

Frontend Dashboard shows:
    │
    ├─ Transaction added to Farmer Network
    ├─ Driver status → "Available"
    ├─ Market price updated
    ├─ Analytics: +1 completed trip
    └─ Revenue: +₹100 commission
```

---

## 3. IoT Freshness Monitoring Flow

```
┌───────────────────────────────────────────────────────────┐
│              IoT "Freshness Guard" Device                 │
│          ESP32-CAM + DHT22 + Battery Pack                 │
└─────────────────┬─────────────────────────────────────────┘
                  │
                  │ Every 5 minutes
                  │
         ┌────────▼────────┐
         │  Sensor Reading │
         ├─────────────────┤
         │ • Temp: 12.5°C  │
         │ • Humid: 68%    │
         │ • Image: [JPG]  │
         │ • GPS: Lat/Lng  │
         │ • Battery: 78%  │
         └────────┬────────┘
                  │
                  │ WiFi Upload
                  │
┌─────────────────▼──────────────────────────────────────────┐
│              Backend API Endpoint                          │
│         POST /api/v1/iot/readings                          │
└─────────────────┬──────────────────────────────────────────┘
                  │
                  │ Store raw data
                  │
         ┌────────▼────────┐
         │  Supabase DB    │
         │  iot_readings   │
         └────────┬────────┘
                  │
                  │ Trigger AI analysis
                  │
┌─────────────────▼──────────────────────────────────────────┐
│              AI Model (Cloud)                              │
│         Image Analysis + Predictive Model                  │
├────────────────────────────────────────────────────────────┤
│                                                            │
│  Visual Analysis (ESP32-CAM Image):                       │
│  ├─ Detect browning                                       │
│  ├─ Detect mold/pests                                     │
│  ├─ Check color uniformity                                │
│  └─ Calculate visual health: 85/100                       │
│                                                            │
│  Environmental Analysis (DHT22):                          │
│  ├─ Compare temp to ideal (12°C vs 10°C ideal)           │
│  ├─ Check humidity (68% vs 85% ideal)                    │
│  └─ Calculate env score: 75/100                           │
│                                                            │
│  Predictive Model:                                        │
│  ├─ Time since harvest: 24 hours                         │
│  ├─ Current condition trend                               │
│  ├─ Crop type (tomatoes)                                  │
│  └─ Predict shelf life: 36 hours                          │
│                                                            │
│  Final Calculation:                                       │
│  Freshness Score = weighted_avg(                          │
│    visual: 85 × 0.4,                                      │
│    environment: 75 × 0.3,                                 │
│    time_decay: 90 × 0.2,                                  │
│    historical: 88 × 0.1                                   │
│  ) = 82/100                                               │
│                                                            │
│  Health Status: "GOOD"                                    │
│  Alert: None (all within thresholds)                      │
└─────────────────┬──────────────────────────────────────────┘
                  │
                  │ Return analysis
                  │
         ┌────────▼────────┐
         │  Backend stores │
         │   AI results    │
         └────────┬────────┘
                  │
          ┌───────┴───────┐
          │               │
          ▼               ▼
   [WebSocket]      [Update DB]
          │               │
          │               │
┌─────────▼─────┐   ┌────▼──────┐
│   Frontend    │   │  Booking  │
│   Dashboard   │   │   Record  │
└───────────────┘   └───────────┘
          │
          │ Displays:
          │
     ┌────▼────┐
     │ IoT Card│
     ├─────────┤
     │ 🌡️ 12.5°C│
     │ 💧 68%   │
     │ 🌟 82/100│
     │ ⏰ 36hrs │
     │ 📸 [img] │
     └─────────┘

IF (freshness < 50 OR temp > threshold):
    │
    ├─ Generate ALERT
    ├─ Send to farmer via WhatsApp
    ├─ Push notification to dashboard
    └─ Recommend immediate sale
```

---

## 4. Urban Agriculture Flow

```
┌────────────────────────────────────────────────────────────┐
│           Urban Terrace Farmer (Amit, Bandra)             │
│        Grows: Organic tomatoes on terrace (500 sqft)      │
└───────────────────────┬────────────────────────────────────┘
                        │
                        │ Installs IoT Kit
                        │
┌───────────────────────▼────────────────────────────────────┐
│              ESP32_URBAN_001 Device                        │
│         Monitors terrace garden 24/7                       │
└───────────────────────┬────────────────────────────────────┘
                        │
                        │ Continuous monitoring
                        │
         ┌──────────────▼──────────────┐
         │   Real-time Quality Data    │
         ├─────────────────────────────┤
         │ Freshness Score: 92/100     │
         │ Temperature: 14°C (ideal)   │
         │ Humidity: 88% (ideal)       │
         │ Visual Health: Excellent    │
         │ Zero pesticides detected    │
         └──────────────┬──────────────┘
                        │
                        │ Backend processes
                        │
┌───────────────────────▼────────────────────────────────────┐
│              Farmer Profile (Backend)                      │
├────────────────────────────────────────────────────────────┤
│ Name: Amit Sharma                                          │
│ Type: URBAN_TERRACE                                        │
│ Location: Bandra, Mumbai                                   │
│ IoT Status: ACTIVE                                         │
│ Certification: IoT-VERIFIED                                │
│ Quality Score: 92/100 (Premium)                            │
│ Specialization: Organic, Pesticide-free                    │
└───────────────────────┬────────────────────────────────────┘
                        │
                        │ Creates listing
                        │
┌───────────────────────▼────────────────────────────────────┐
│              Marketplace Listing                           │
├────────────────────────────────────────────────────────────┤
│ Product: Organic Tomatoes                                  │
│ Quantity: 50kg                                             │
│ Price: ₹80/kg (Premium)                                    │
│                                                            │
│ 🏆 IoT Certified Fresh - 92/100                           │
│ 🌿 Pesticide-free (verified by sensors)                   │
│ 📸 Live images updated every hour                         │
│ 🌡️ Stored at ideal temp (14°C)                           │
│ ⏰ Harvest: Today morning                                 │
│                                                            │
│ Why pay more?                                              │
│ • Guaranteed freshness with IoT proof                     │
│ • Hyperlocal (2km away - delivered in 30 min)            │
│ • Direct from grower (no middlemen)                       │
│ • See live crop health before buying                      │
└───────────────────────┬────────────────────────────────────┘
                        │
                        │ Local buyer orders
                        │
┌───────────────────────▼────────────────────────────────────┐
│           Micro-Logistics Assignment                       │
├────────────────────────────────────────────────────────────┤
│ Distance: 2km (Bandra → Santacruz)                        │
│ Vehicle: 2-Wheeler (Dunzo/Swiggy Genie)                   │
│ Time: 30 minutes                                           │
│ Cost: ₹150                                                 │
│                                                            │
│ Earnings Breakdown:                                        │
│ • Market rate: ₹60/kg × 50kg = ₹3000                      │
│ • Premium pricing: ₹80/kg × 50kg = ₹4000                  │
│ • Extra earned: ₹1000 (33% premium!)                       │
│ • Transport: ₹150                                          │
│ • Net profit: ₹3850                                        │
└───────────────────────┬────────────────────────────────────┘
                        │
                        │ Delivery complete
                        │
         ┌──────────────▼──────────────┐
         │   Value Proposition          │
         ├─────────────────────────────┤
         │ Traditional Farmer:          │
         │ 50kg @ ₹60/kg = ₹3000       │
         │ Transport: ₹800              │
         │ Net: ₹2200                   │
         │                              │
         │ Urban IoT Farmer:            │
         │ 50kg @ ₹80/kg = ₹4000       │
         │ Transport: ₹150              │
         │ Net: ₹3850                   │
         │                              │
         │ Benefit: +₹1650 (75% more!) │
         └─────────────────────────────┘
```

---

## 5. Frontend Component Architecture

```
app/
├── page.tsx
│   └── Main Dashboard Container
│       │
│       ├─ State Management (useState, useLocalStorage)
│       ├─ Data Loading (useEffect + API calls)
│       └─ Tab Navigation
│
├── components/
│   │
│   ├── CommandCenter.tsx
│   │   ├─ Overview metrics
│   │   ├─ Activity feed
│   │   └─ Quick actions
│   │
│   ├── FleetModule.tsx
│   │   ├─ LeafletMap
│   │   │   ├─ Driver markers (with real-time GPS)
│   │   │   ├─ Farmer markers
│   │   │   └─ Route polylines
│   │   └─ Driver status cards
│   │
│   ├── MarketTerminal.tsx
│   │   ├─ Price cards (editable)
│   │   ├─ IoT freshness badges (NEW)
│   │   ├─ Trend indicators
│   │   └─ Spoilage alerts
│   │
│   ├── FarmersModule.tsx
│   │   ├─ Farmer table
│   │   ├─ Transaction history
│   │   ├─ IoT device status (NEW)
│   │   └─ Farmer type badges (NEW)
│   │
│   ├── WholesalersModule.tsx
│   │   ├─ Wholesaler cards
│   │   ├─ Purchase history
│   │   └─ Credit management
│   │
│   └── AnalyticsDashboard.tsx
│       ├─ Revenue charts
│       ├─ Trip analytics
│       └─ Performance metrics
│
├── data/
│   └── mockData.ts
│       ├─ Farmer interfaces
│       ├─ Driver interfaces
│       ├─ Market interfaces
│       └─ Mock data arrays
│
├── lib/
│   ├── config.ts (NEW)
│   │   ├─ API_CONFIG
│   │   ├─ FEATURE_FLAGS
│   │   └─ ENDPOINTS
│   │
│   ├── api/ (NEW)
│   │   ├─ client.ts
│   │   └─ services/
│   │       ├─ market.service.ts
│   │       ├─ driver.service.ts
│   │       ├─ farmer.service.ts
│   │       ├─ booking.service.ts
│   │       └─ iot.service.ts
│   │
│   └── utils.ts
│       └─ Utility functions
│
└── types/ (NEW)
    └── backend.ts
        ├─ EnhancedMarketItem
        ├─ EnhancedDriver
        ├─ EnhancedFarmer
        ├─ Booking
        └─ IoTSensorReading
```

---

## 6. Database Schema (Supabase)

```sql
┌─────────────────────────────────────────────────────────────┐
│                     FARMERS TABLE                           │
├─────────────────────────────────────────────────────────────┤
│ id              UUID PRIMARY KEY                            │
│ phone           VARCHAR(15) UNIQUE NOT NULL                 │
│ name            VARCHAR(100)                                │
│ village         VARCHAR(100)                                │
│ farmer_type     ENUM('rural','urban_terrace',              │
│                      'urban_vertical','community')          │
│ language        VARCHAR(10) DEFAULT 'en'                    │
│ iot_device_id   VARCHAR(50)                                │
│ has_iot_kit     BOOLEAN DEFAULT FALSE                       │
│ rating          DECIMAL(3,2)                                │
│ total_earnings  DECIMAL(12,2)                               │
│ status          VARCHAR(20)                                 │
│ created_at      TIMESTAMP DEFAULT NOW()                     │
│ updated_at      TIMESTAMP DEFAULT NOW()                     │
└─────────────────────────────────────────────────────────────┘
                          │
                          │ 1:N
                          ▼
┌─────────────────────────────────────────────────────────────┐
│                   TRANSACTIONS TABLE                        │
├─────────────────────────────────────────────────────────────┤
│ id              UUID PRIMARY KEY                            │
│ farmer_id       UUID REFERENCES farmers(id)                 │
│ booking_id      UUID REFERENCES bookings(id)                │
│ date            TIMESTAMP                                   │
│ crop            VARCHAR(50)                                 │
│ quantity        DECIMAL(10,2)                               │
│ unit            VARCHAR(10)                                 │
│ sold_to         VARCHAR(100)                                │
│ revenue         DECIMAL(12,2)                               │
│ transport_cost  DECIMAL(10,2)                               │
│ net_profit      DECIMAL(12,2)                               │
│ payment_method  VARCHAR(20)                                 │
│ payment_status  VARCHAR(20)                                 │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                     DRIVERS TABLE                           │
├─────────────────────────────────────────────────────────────┤
│ id              UUID PRIMARY KEY                            │
│ name            VARCHAR(100) NOT NULL                       │
│ phone           VARCHAR(15) UNIQUE NOT NULL                 │
│ vehicle_type    VARCHAR(50)                                 │
│ vehicle_number  VARCHAR(20)                                 │
│ route           VARCHAR(100)                                │
│ available       BOOLEAN DEFAULT TRUE                        │
│ current_lat     DECIMAL(10,8)                               │
│ current_lng     DECIMAL(11,8)                               │
│ rating          DECIMAL(3,2) DEFAULT 5.0                    │
│ completed_trips INT DEFAULT 0                               │
│ created_at      TIMESTAMP DEFAULT NOW()                     │
└─────────────────────────────────────────────────────────────┘
                          │
                          │ 1:N
                          ▼
┌─────────────────────────────────────────────────────────────┐
│                    BOOKINGS TABLE                           │
├─────────────────────────────────────────────────────────────┤
│ id              UUID PRIMARY KEY                            │
│ farmer_id       UUID REFERENCES farmers(id)                 │
│ driver_id       UUID REFERENCES drivers(id)                 │
│ crop            VARCHAR(50)                                 │
│ quantity        DECIMAL(10,2)                               │
│ pickup_location VARCHAR(200)                                │
│ dropoff_location VARCHAR(200)                               │
│ pickup_time     TIMESTAMP                                   │
│ status          VARCHAR(20) DEFAULT 'pending'               │
│ transport_cost  DECIMAL(10,2)                               │
│ payment_status  VARCHAR(20) DEFAULT 'pending'               │
│ payment_link    TEXT                                        │
│ tracking_link   TEXT                                        │
│ ai_message      TEXT                                        │
│ created_at      TIMESTAMP DEFAULT NOW()                     │
│ updated_at      TIMESTAMP DEFAULT NOW()                     │
└─────────────────────────────────────────────────────────────┘
                          │
                          │ 1:N
                          ▼
┌─────────────────────────────────────────────────────────────┐
│                 IOT_READINGS TABLE                          │
├─────────────────────────────────────────────────────────────┤
│ id              UUID PRIMARY KEY                            │
│ device_id       VARCHAR(50) NOT NULL                        │
│ booking_id      UUID REFERENCES bookings(id)                │
│ farmer_id       UUID REFERENCES farmers(id)                 │
│ temperature     DECIMAL(5,2)                                │
│ humidity        DECIMAL(5,2)                                │
│ image_url       TEXT                                        │
│ freshness_score INT                                         │
│ health_status   VARCHAR(20)                                 │
│ shelf_life_hrs  INT                                         │
│ detected_issues JSONB                                       │
│ alert_generated BOOLEAN DEFAULT FALSE                       │
│ alert_type      VARCHAR(50)                                 │
│ alert_severity  VARCHAR(20)                                 │
│ timestamp       TIMESTAMP DEFAULT NOW()                     │
│ location_lat    DECIMAL(10,8)                               │
│ location_lng    DECIMAL(11,8)                               │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                     CROPS TABLE                             │
├─────────────────────────────────────────────────────────────┤
│ id              UUID PRIMARY KEY                            │
│ name            VARCHAR(50) UNIQUE NOT NULL                 │
│ mandi_price     DECIMAL(10,2)                               │
│ village_price   DECIMAL(10,2)                               │
│ unit            VARCHAR(10) DEFAULT 'kg'                    │
│ trend           VARCHAR(10)                                 │
│ spoilage_risk   VARCHAR(20)                                 │
│ last_updated    TIMESTAMP DEFAULT NOW()                     │
└─────────────────────────────────────────────────────────────┘
```

---

*Use these diagrams as reference when implementing or explaining the system architecture.*
