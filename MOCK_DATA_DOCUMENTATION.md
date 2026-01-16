# Mock Data Documentation

**Generated:** January 16, 2026  
**Source:** `/data/mockData.ts`  
**Backend Integration:** See [BACKEND_INTEGRATION.md](BACKEND_INTEGRATION.md) for API mapping

This document contains all mock data used in the Agricultural Supply Chain Dashboard. This data structure is **100% compatible** with the backend API and IoT sensor integration.

---

## Table of Contents
- [Backend Integration Overview](#backend-integration-overview)
- [Data Structures](#data-structures)
- [Backend API Mapping](#backend-api-mapping)
- [Farmers Data](#farmers-data)
- [Drivers/Fleet Data](#driversfleet-data)
- [Market Items Data](#market-items-data)
- [Wholesalers/Traders Data](#wholesalerstraders-data)
- [IoT Sensor Integration](#iot-sensor-integration)

---

## Backend Integration Overview

### Current Setup
- **Frontend:** Mock data in TypeScript
- **Storage:** localStorage
- **Updates:** Client-side simulation

### Production Setup (Backend Connected)
- **Backend:** FastAPI with LangGraph AI agents
- **Database:** Supabase PostgreSQL
- **IoT Devices:** ESP32-CAM + DHT22 sensors
- **Real-time:** WebSocket for live tracking
- **WhatsApp:** Twilio integration for farmer communication

### Key Integration Files
- `types/backend.ts` - Backend-compatible TypeScript interfaces
- `lib/config.ts` - API configuration and feature flags
- `BACKEND_INTEGRATION.md` - Complete integration guide

---

## Backend API Mapping

### Backend Data Structure (Python)
```python
# From backend: data/mock_db.py
MARKET_DATA = {
    "potatoes": {"mandi": 45.0, "village": 25.0, "unit": "kg"},
    "jowar": {"mandi": 32.0, "village": 18.0, "unit": "kg"},
    "tomatoes": {"mandi": 60.0, "village": 20.0, "unit": "kg"},
    "onions": {"mandi": 40.0, "village": 22.0, "unit": "kg"}
}

DRIVERS = [
    {"id": "D1", "name": "Rajesh", "vehicle": "Mini Truck", 
     "route": "Village-to-City", "available": True}
]
```

### Frontend to Backend Field Mapping

#### Market Prices
| Frontend Field | Backend Field | Type | Notes |
|---|---|---|---|
| `mandiPrice` | `mandi` | number | Price at market (₹/kg) |
| `villagePrice` | `village` | number | Local village price (₹/kg) |
| `unit` | `unit` | string | Measurement unit |
| `profitGap` | *calculated* | number | `((mandi - village) / village) * 100` |

**API Endpoint:** `GET /api/v1/prices`  
**Response Example:**
```json
{
  "success": true,
  "data": {
    "tomatoes": {
      "mandi": 60.0,
      "village": 20.0,
      "unit": "kg",
      "profit_margin": 200.0,
      "iot_data": {
        "freshness_score": 85,
        "temperature": 12.5,
        "humidity": 68,
        "shelf_life_hours": 36
      }
    }
  }
}
```

#### Drivers/Fleet
| Frontend Field | Backend Field | Type | Notes |
|---|---|---|---|
| `vehicleType` | `vehicle` | string | Vehicle type |
| `route` | `route` | string | E.g., "Village-to-City" |
| `available` | `available` | boolean | Driver availability |
| `status` | *derived* | string | Maps from `available` |

**API Endpoint:** `GET /api/v1/drivers`  
**Function:** `find_available_driver()` returns first available driver

#### Farmers
| Frontend Field | Backend Field (Supabase) | Type | Notes |
|---|---|---|---|
| `id` | `id` | UUID | Primary key |
| `phone` | `phone` | string | Unique identifier |
| `name` | `name` | string | Farmer name |
| `village` | `village` | string | Location |
| `language` | `language` | string | 'en', 'hi', 'mr' |

**API Endpoint:** `GET /api/v1/farmers`  
**Database:** Supabase `farmers` table

### IoT Sensor Data (NEW - Not in Mock)
When backend is connected, all crops will have real-time sensor data:

```typescript
interface IoTData {
  freshnessScore: number;      // 0-100 from AI analysis
  temperature: number;         // Celsius (DHT22 sensor)
  humidity: number;            // Percentage (DHT22 sensor)
  shelfLifeHours: number;      // AI-predicted remaining time
  lastImageUrl: string;        // ESP32-CAM snapshot
  aiHealthStatus: 'excellent' | 'good' | 'warning' | 'critical';
}
```

**API Endpoint:** `GET /api/v1/iot/readings/{device_id}`

---

## Data Structures

### Transaction Interface
```typescript
{
  date: string;        // Date in YYYY-MM-DD format
  crop: string;        // Crop name
  amount: string;      // Quantity with unit
  soldTo: string;      // Buyer name
  revenue: number;     // Revenue in INR
}
```

### Farmer Interface
```typescript
{
  id: string;
  name: string;
  village: string;
  photoUrl: string;
  rating: number;              // Out of 5
  totalEarnings: number;       // In INR
  status: 'Connected' | 'Pending';
  history: Transaction[];
}
```

### Driver Interface
```typescript
{
  id: string;
  name: string;
  vehicleType: string;
  lat: number;                 // Latitude
  lng: number;                 // Longitude
  status: 'Available' | 'Busy';
  currentLoad: string;
  phone: string;
}
```

### Market Item Interface
```typescript
{
  id: string;
  cropName: string;
  mandiName: string;
  price: number;                              // Price per kg in INR
  trend: 'up' | 'down';
  spoilageRisk: 'Low' | 'Medium' | 'Critical';
}
```

### Wholesaler Purchase Interface
```typescript
{
  date: string;
  crop: string;
  quantity: string;
  boughtFrom: string;
  cost: number;                               // In INR
  soldTo?: string;
  revenue?: number;                           // In INR
  status: 'In Stock' | 'Sold' | 'In Transit';
}
```

### Wholesaler Interface
```typescript
{
  id: string;
  name: string;
  businessName: string;
  location: string;
  photoUrl: string;
  rating: number;                             // Out of 5
  totalVolume: number;                        // In INR
  activeOrders: number;
  creditLimit: number;                        // In INR
  status: 'Active' | 'Inactive' | 'Pending Verification';
  specialization: string[];
  purchases: WholesalerPurchase[];
  phone: string;
  gstNumber: string;
}
```

---

## Farmers Data

### Total: 10 Farmers
**Total Combined Earnings:** ₹2,640,000

| ID | Name | Village | Rating | Total Earnings | Status | Transactions |
|---|---|---|---|---|---|---|
| F001 | Ramesh Patil | Pune, Maharashtra | 4.8 | ₹245,000 | Connected | 4 |
| F002 | Vikram Deshmukh | Nashik, Maharashtra | 4.9 | ₹320,000 | Connected | 4 |
| F003 | Suresh Kumar | Satara, Maharashtra | 4.5 | ₹180,000 | Connected | 3 |
| F004 | Mahesh Jadhav | Kolhapur, Maharashtra | 4.7 | ₹290,000 | Pending | 3 |
| F005 | Vijay Singh Thakur | Ahmednagar, Maharashtra | 4.6 | ₹210,000 | Connected | 3 |
| F006 | Rajendra Shinde | Solapur, Maharashtra | 5.0 | ₹385,000 | Connected | 3 |
| F007 | Anil Yadav | Aurangabad, Maharashtra | 4.4 | ₹165,000 | Connected | 3 |
| F008 | Prakash Desai | Sangli, Maharashtra | 4.8 | ₹275,000 | Pending | 3 |
| F009 | Ashok Joshi | Jalgaon, Maharashtra | 4.6 | ₹230,000 | Connected | 3 |
| F010 | Ganesh Pawar | Ratnagiri, Maharashtra | 4.9 | ₹340,000 | Connected | 3 |

### Detailed Farmer Transaction Histories

#### F001 - Ramesh Patil (Pune)
- **2026-01-10:** Tomatoes, 150kg → Reliance Fresh = ₹22,500
- **2026-01-05:** Onions, 200kg → BigBasket = ₹18,000
- **2025-12-28:** Potatoes, 300kg → Local Mandi = ₹12,000
- **2025-12-20:** Cabbage, 100kg → DMart = ₹8,500

#### F002 - Vikram Deshmukh (Nashik)
- **2026-01-12:** Grapes, 250kg → BigBasket = ₹62,500
- **2026-01-08:** Onions, 400kg → Reliance Fresh = ₹36,000
- **2026-01-02:** Pomegranate, 180kg → Export House = ₹72,000
- **2025-12-25:** Grapes, 300kg → Local Trader = ₹75,000

#### F003 - Suresh Kumar (Satara)
- **2026-01-11:** Mangoes, 120kg → BigBasket = ₹24,000
- **2026-01-06:** Bananas, 250kg → Local Mandi = ₹15,000
- **2025-12-30:** Papayas, 100kg → DMart = ₹8,000

#### F004 - Mahesh Jadhav (Kolhapur)
- **2026-01-09:** Sugarcane, 500kg → Sugar Mill = ₹15,000
- **2026-01-03:** Jaggery, 200kg → Local Trader = ₹40,000
- **2025-12-28:** Turmeric, 150kg → Spice Market = ₹45,000

#### F005 - Vijay Singh Thakur (Ahmednagar)
- **2026-01-13:** Wheat, 400kg → Grain Market = ₹16,000
- **2026-01-07:** Chickpeas, 200kg → BigBasket = ₹24,000
- **2025-12-29:** Sorghum, 300kg → Local Mandi = ₹12,000

#### F006 - Rajendra Shinde (Solapur)
- **2026-01-12:** Cotton, 300kg → Textile Mill = ₹90,000
- **2026-01-05:** Groundnuts, 250kg → Oil Mill = ₹50,000
- **2025-12-27:** Sunflower, 200kg → Export House = ₹60,000

#### F007 - Anil Yadav (Aurangabad)
- **2026-01-10:** Cauliflower, 150kg → Reliance Fresh = ₹15,000
- **2026-01-04:** Carrots, 200kg → Local Mandi = ₹12,000
- **2025-12-26:** Peas, 100kg → DMart = ₹10,000

#### F008 - Prakash Desai (Sangli)
- **2026-01-11:** Turmeric, 180kg → Spice Market = ₹54,000
- **2026-01-06:** Chili, 120kg → Export House = ₹36,000
- **2025-12-31:** Coriander, 100kg → Local Trader = ₹20,000

#### F009 - Ashok Joshi (Jalgaon)
- **2026-01-13:** Bananas, 350kg → BigBasket = ₹21,000
- **2026-01-08:** Guavas, 200kg → Reliance Fresh = ₹16,000
- **2026-01-01:** Custard Apples, 150kg → Local Mandi = ₹22,500

#### F010 - Ganesh Pawar (Ratnagiri)
- **2026-01-12:** Alphonso Mangoes, 200kg → Export House = ₹80,000
- **2026-01-07:** Cashews, 100kg → Processing Unit = ₹50,000
- **2026-01-02:** Kokum, 150kg → Local Trader = ₹30,000

---

## Drivers/Fleet Data

### Total: 8 Drivers
**Location:** Mumbai-Pune region

| ID | Name | Vehicle Type | Status | Current Load | Phone | Location (Lat, Lng) |
|---|---|---|---|---|---|---|
| D001 | Amit Deshmukh | Tata Ace | Available | Empty | +91 98765 43210 | 18.5204, 73.8567 |
| D002 | Sunil Jadhav | Mahindra Pickup | Busy | 300kg Tomatoes | +91 98765 43211 | 19.0760, 72.8777 |
| D003 | Rahul More | Tata 407 | Available | Empty | +91 98765 43212 | 18.5642, 73.9132 |
| D004 | Prakash Bhosale | Ashok Leyland Dost | Busy | 250kg Onions | +91 98765 43213 | 19.2183, 72.9781 |
| D005 | Santosh Kulkarni | Tata Ace | Available | Empty | +91 98765 43214 | 18.4574, 73.8544 |
| D006 | Mahesh Patil | Eicher Pro 1049 | Busy | 500kg Potatoes | +91 98765 43215 | 19.1136, 72.8697 |
| D007 | Ganesh Shinde | Mahindra Bolero Pickup | Available | Empty | +91 98765 43216 | 18.6298, 73.7997 |
| D008 | Ravi Kamble | Tata 709 | Available | Empty | +91 98765 43217 | 18.9894, 72.8358 |

### Fleet Statistics
- **Total Drivers:** 8
- **Available:** 5 (62.5%)
- **Busy:** 3 (37.5%)
- **Vehicle Types:** 
  - Tata Ace (2)
  - Mahindra Pickup (1)
  - Tata 407 (1)
  - Ashok Leyland Dost (1)
  - Eicher Pro 1049 (1)
  - Mahindra Bolero Pickup (1)
  - Tata 709 (1)

---

## Market Items Data

### Total: 12 Crops
**Average Price:** ₹148.33/kg

| ID | Crop Name | Mandi/Market | Price (₹/kg) | Trend | Spoilage Risk |
|---|---|---|---|---|---|
| M001 | Alphonso Mangoes | Ratnagiri APMC | ₹400 | ↑ Up | Critical |
| M002 | Onions | Nashik Mandi | ₹90 | ↓ Down | Low |
| M003 | Tomatoes | Pune APMC | ₹150 | ↑ Up | Critical |
| M004 | Potatoes | Kolhapur Market | ₹40 | ↓ Down | Low |
| M005 | Bananas | Jalgaon APMC | ₹60 | ↑ Up | Medium |
| M006 | Grapes | Nashik Grape Market | ₹250 | ↑ Up | Critical |
| M007 | Cauliflower | Pune Vegetable Market | ₹100 | ↓ Down | Medium |
| M008 | Cabbage | Satara Mandi | ₹85 | ↑ Up | Low |
| M009 | Pomegranate | Solapur APMC | ₹400 | ↑ Up | Medium |
| M010 | Green Chili | Sangli Spice Market | ₹300 | ↓ Down | Critical |
| M011 | Carrots | Aurangabad Market | ₹60 | ↑ Up | Low |
| M012 | Spinach | Mumbai Wholesale | ₹45 | ↓ Down | Critical |

### Market Analysis by Category

#### High Value Crops (₹250+/kg)
- Alphonso Mangoes (₹400)
- Pomegranate (₹400)
- Green Chili (₹300)
- Grapes (₹250)

#### Critical Spoilage Risk Items
- Alphonso Mangoes
- Tomatoes
- Grapes
- Green Chili
- Spinach

#### Upward Trending Markets
- Alphonso Mangoes
- Tomatoes
- Bananas
- Grapes
- Cabbage
- Pomegranate
- Carrots

---

## Wholesalers/Traders Data

### Total: 12 Wholesalers
**Total Trading Volume:** ₹9,768,000

| ID | Name | Business Name | Location | Rating | Total Volume | Active Orders | Credit Limit | Status |
|---|---|---|---|---|---|---|---|---|
| W001 | Rajesh Mehta | Mehta Fresh Traders | Vashi APMC, Navi Mumbai | 4.8 | ₹850,000 | 12 | ₹500,000 | Active |
| W002 | Sanjay Gupta | Gupta Agro Commodities | Pune APMC | 4.9 | ₹1,250,000 | 18 | ₹750,000 | Active |
| W003 | Dinesh Patil | Maharashtra Fruit Merchants | Nashik Mandi | 4.7 | ₹680,000 | 9 | ₹400,000 | Active |
| W004 | Arun Kumar | Kumar Vegetable Hub | Mumbai Wholesale Market | 4.6 | ₹920,000 | 15 | ₹600,000 | Active |
| W005 | Pradeep Shah | Shah Mango Exports | Ratnagiri | 5.0 | ₹1,500,000 | 8 | ₹1,000,000 | Active |
| W006 | Mohan Joshi | Joshi Spice Traders | Sangli Market | 4.8 | ₹720,000 | 11 | ₹450,000 | Active |
| W007 | Suresh Reddy | Reddy Cotton & Grains | Solapur APMC | 4.5 | ₹980,000 | 14 | ₹550,000 | Active |
| W008 | Kiran Deshmukh | Deshmukh Banana Traders | Jalgaon | 4.7 | ₹560,000 | 10 | ₹350,000 | Active |
| W009 | Vijay Kulkarni | Kulkarni Organic Traders | Satara Mandi | 4.9 | ₹420,000 | 7 | ₹300,000 | Active |
| W010 | Ramesh Sawant | Sawant Sugar & Jaggery | Kolhapur | 4.6 | ₹1,100,000 | 16 | ₹700,000 | Active |
| W011 | Ashok Bhosale | Bhosale Fresh Produce | Aurangabad Market | 4.4 | ₹380,000 | 6 | ₹250,000 | Pending Verification |
| W012 | Prakash Jadhav | Jadhav Multi-Commodity Exchange | Ahmednagar APMC | 4.8 | ₹1,350,000 | 20 | ₹900,000 | Active |

### Detailed Wholesaler Information

#### W001 - Rajesh Mehta (Mehta Fresh Traders)
**Location:** Vashi APMC, Navi Mumbai  
**Phone:** +91 98234 56789  
**GST:** 27AABCU9603R1ZP  
**Specialization:** Vegetables, Fruits, Exotic Produce

**Recent Purchases:**
- 2026-01-14: Tomatoes, 500kg from Ramesh Patil @ ₹75,000 → Sold to Reliance Fresh @ ₹95,000 ✓
- 2026-01-13: Onions, 800kg from Vikram Deshmukh @ ₹72,000 → Sold to BigBasket @ ₹88,000 ✓
- 2026-01-12: Cauliflower, 300kg from Anil Yadav @ ₹30,000 (In Stock)
- 2026-01-11: Grapes, 400kg from Vikram Deshmukh @ ₹100,000 → Sold to DMart @ ₹125,000 ✓

#### W002 - Sanjay Gupta (Gupta Agro Commodities)
**Location:** Pune APMC, Maharashtra  
**Phone:** +91 98765 12345  
**GST:** 27AABCU9604R1ZQ  
**Specialization:** Grains, Pulses, Oilseeds

**Recent Purchases:**
- 2026-01-15: Wheat, 2000kg from Vijay Singh @ ₹80,000 → Sold to Grain Mills @ ₹96,000 ✓
- 2026-01-13: Chickpeas, 1000kg from Vijay Singh @ ₹120,000 (In Transit)
- 2026-01-10: Groundnuts, 500kg from Rajendra Shinde @ ₹100,000 → Sold to Oil Mill @ ₹115,000 ✓

#### W003 - Dinesh Patil (Maharashtra Fruit Merchants)
**Location:** Nashik Mandi, Maharashtra  
**Phone:** +91 98876 54321  
**GST:** 27AABCU9605R1ZR  
**Specialization:** Grapes, Pomegranate, Citrus Fruits

**Recent Purchases:**
- 2026-01-14: Grapes, 600kg from Vikram Deshmukh @ ₹150,000 → Sold to Export House @ ₹180,000 ✓
- 2026-01-12: Pomegranate, 350kg from Vikram Deshmukh @ ₹140,000 (In Stock)
- 2026-01-09: Grapes, 500kg from Vikram Deshmukh @ ₹125,000 → Sold to BigBasket @ ₹155,000 ✓

#### W004 - Arun Kumar (Kumar Vegetable Hub)
**Location:** Mumbai Wholesale Market  
**Phone:** +91 98234 67890  
**GST:** 27AABCU9606R1ZS  
**Specialization:** Leafy Vegetables, Root Vegetables, Exotic Veggies

**Recent Purchases:**
- 2026-01-15: Spinach, 200kg from Multiple Farmers @ ₹9,000 → Sold to Local Retailers @ ₹12,000 ✓
- 2026-01-14: Carrots, 400kg from Anil Yadav @ ₹24,000 (In Stock)
- 2026-01-13: Potatoes, 1000kg from Multiple Farmers @ ₹40,000 → Sold to Hotels @ ₹52,000 ✓

#### W005 - Pradeep Shah (Shah Mango Exports)
**Location:** Ratnagiri, Maharashtra  
**Phone:** +91 98765 43219  
**GST:** 27AABCU9607R1ZT  
**Specialization:** Alphonso Mangoes, Tropical Fruits, Export Quality

**Recent Purchases:**
- 2026-01-14: Alphonso Mangoes, 800kg from Ganesh Pawar @ ₹320,000 → Dubai Export @ ₹480,000 (In Transit)
- 2026-01-10: Alphonso Mangoes, 600kg from Ganesh Pawar @ ₹240,000 → Sold to UK Export @ ₹380,000 ✓
- 2026-01-07: Cashews, 300kg from Ganesh Pawar @ ₹150,000 (In Stock)

#### W006 - Mohan Joshi (Joshi Spice Traders)
**Location:** Sangli Market, Maharashtra  
**Phone:** +91 98876 12345  
**GST:** 27AABCU9608R1ZU  
**Specialization:** Turmeric, Chili, Spices

**Recent Purchases:**
- 2026-01-13: Turmeric, 400kg from Prakash Desai @ ₹120,000 → Sold to Spice Mills @ ₹145,000 ✓
- 2026-01-11: Chili, 300kg from Prakash Desai @ ₹90,000 (In Stock)
- 2026-01-08: Coriander, 250kg from Prakash Desai @ ₹50,000 → Sold to Local Market @ ₹62,500 ✓

#### W007 - Suresh Reddy (Reddy Cotton & Grains)
**Location:** Solapur APMC, Maharashtra  
**Phone:** +91 98234 11111  
**GST:** 27AABCU9609R1ZV  
**Specialization:** Cotton, Sorghum, Millets

**Recent Purchases:**
- 2026-01-15: Cotton, 600kg from Rajendra Shinde @ ₹180,000 → Sold to Textile Mills @ ₹210,000 ✓
- 2026-01-12: Sorghum, 500kg from Vijay Singh @ ₹20,000 (In Stock)
- 2026-01-09: Sunflower, 400kg from Rajendra Shinde @ ₹120,000 → Sold to Oil Mill @ ₹145,000 ✓

#### W008 - Kiran Deshmukh (Deshmukh Banana Traders)
**Location:** Jalgaon, Maharashtra  
**Phone:** +91 98765 22222  
**GST:** 27AABCU9610R1ZW  
**Specialization:** Bananas, Tropical Fruits, Local Distribution

**Recent Purchases:**
- 2026-01-14: Bananas, 700kg from Ashok Joshi @ ₹42,000 → Sold to Retail Chains @ ₹55,000 ✓
- 2026-01-12: Guavas, 300kg from Ashok Joshi @ ₹24,000 (In Stock)
- 2026-01-10: Bananas, 600kg from Ashok Joshi @ ₹36,000 → Sold to Hotels @ ₹48,000 ✓

#### W009 - Vijay Kulkarni (Kulkarni Organic Traders)
**Location:** Satara Mandi, Maharashtra  
**Phone:** +91 98876 33333  
**GST:** 27AABCU9611R1ZX  
**Specialization:** Organic Produce, Premium Quality, Health Foods

**Recent Purchases:**
- 2026-01-13: Organic Mangoes, 250kg from Suresh Kumar @ ₹50,000 → Sold to Organic Stores @ ₹67,500 ✓
- 2026-01-11: Papayas, 200kg from Suresh Kumar @ ₹16,000 (In Stock)
- 2026-01-08: Bananas, 300kg from Suresh Kumar @ ₹18,000 → Sold to Health Centers @ ₹25,000 ✓

#### W010 - Ramesh Sawant (Sawant Sugar & Jaggery)
**Location:** Kolhapur, Maharashtra  
**Phone:** +91 98234 44444  
**GST:** 27AABCU9612R1ZY  
**Specialization:** Sugarcane, Jaggery, Sugar Products

**Recent Purchases:**
- 2026-01-14: Sugarcane, 2000kg from Mahesh Jadhav @ ₹60,000 → Sold to Sugar Mill @ ₹75,000 ✓
- 2026-01-12: Jaggery, 500kg from Mahesh Jadhav @ ₹100,000 (In Transit)
- 2026-01-09: Turmeric, 300kg from Mahesh Jadhav @ ₹90,000 → Sold to Processing Unit @ ₹110,000 ✓

#### W011 - Ashok Bhosale (Bhosale Fresh Produce)
**Location:** Aurangabad Market, Maharashtra  
**Phone:** +91 98765 55555  
**GST:** 27AABCU9613R1ZZ  
**Specialization:** Mixed Vegetables, Local Market, Bulk Supply  
**Status:** Pending Verification

**Recent Purchases:**
- 2026-01-13: Cauliflower, 300kg from Anil Yadav @ ₹30,000 (In Stock)
- 2026-01-11: Carrots, 400kg from Anil Yadav @ ₹24,000 → Sold to Local Retailers @ ₹32,000 ✓
- 2026-01-08: Peas, 200kg from Anil Yadav @ ₹20,000 (In Stock)

#### W012 - Prakash Jadhav (Jadhav Multi-Commodity Exchange)
**Location:** Ahmednagar APMC, Maharashtra  
**Phone:** +91 98876 66666  
**GST:** 27AABCU9614R1AA  
**Specialization:** All Commodities, Bulk Trading, B2B Supply

**Recent Purchases:**
- 2026-01-15: Wheat, 1500kg from Vijay Singh @ ₹60,000 → Sold to Food Processing @ ₹75,000 ✓
- 2026-01-14: Chickpeas, 800kg from Vijay Singh @ ₹96,000 (In Transit)
- 2026-01-13: Sorghum, 600kg from Vijay Singh @ ₹24,000 → Sold to Grain Mills @ ₹31,000 ✓
- 2026-01-10: Mixed Produce, 2000kg from Multiple Farmers @ ₹150,000 (In Stock)

---

## Summary Statistics

### Overall Dashboard Metrics

#### Farmers Module
- **Total Farmers:** 10
- **Connected:** 8 (80%)
- **Pending:** 2 (20%)
- **Average Rating:** 4.67/5
- **Total Earnings:** ₹2,640,000
- **Average Earnings per Farmer:** ₹264,000

#### Fleet Module
- **Total Drivers:** 8
- **Available:** 5 (62.5%)
- **Busy:** 3 (37.5%)
- **Coverage Area:** Mumbai-Pune Metropolitan Region

#### Market Terminal
- **Total Crops Listed:** 12
- **Price Range:** ₹40 - ₹400 per kg
- **Upward Trends:** 7 crops (58.3%)
- **Critical Spoilage:** 5 crops (41.7%)

#### Wholesalers Module
- **Total Wholesalers:** 12
- **Active:** 11 (91.7%)
- **Pending Verification:** 1 (8.3%)
- **Total Trading Volume:** ₹9,768,000
- **Average Credit Limit:** ₹562,500
- **Total Active Orders:** 146

### Geographic Distribution (All in Maharashtra)
- Pune (2)
- Nashik (2)
- Mumbai/Navi Mumbai (2)
- Kolhapur (2)
- Ratnagiri (2)
- Satara (2)
- Ahmednagar (2)
- Solapur (2)
- Aurangabad (2)
- Sangli (2)
- Jalgaon (2)

---

## IoT Sensor Integration

### Overview
**Neural Roots "Freshness Guard"** - IoT device combining:
- **ESP32-CAM:** Visual AI for crop health analysis
- **DHT22 Sensor:** Temperature & humidity monitoring
- **AI Model:** Deployed on cloud for real-time freshness prediction

### Use Cases
1. **Rural Farmers:** Monitor stored crops before transport
2. **Urban Terrace Farmers:** Quality certification for home-grown produce
3. **In-Transit Monitoring:** Track freshness during delivery
4. **Wholesalers:** Verify quality at receiving

### Sample IoT Reading (Production Data)
```json
{
  "device_id": "ESP32_001",
  "timestamp": "2026-01-16T10:30:00Z",
  "crop": "tomatoes",
  "farmer_id": "F001",
  
  "environmental_data": {
    "temperature": 12.5,
    "humidity": 68,
    "location": {"lat": 18.5204, "lng": 73.8567}
  },
  
  "visual_analysis": {
    "image_url": "https://iot.harvest.in/img/12345.jpg",
    "freshness_score": 85,
    "health_status": "good",
    "detected_issues": ["slight_browning"],
    "confidence": 0.92
  },
  
  "predictions": {
    "shelf_life_hours": 36,
    "optimal_sell_by": "2026-01-17T22:30:00Z",
    "price_recommendation": "sell_now"
  },
  
  "alerts": [
    {
      "type": "temperature_rising",
      "severity": "warning",
      "message": "Temperature increased to 12.5°C. Monitor closely.",
      "action_required": false
    }
  ]
}
```

### IoT Device Specifications
- **Processor:** ESP32 with WiFi/Bluetooth
- **Camera:** OV2640 2MP with AI edge processing
- **Sensors:** DHT22 (temp ±0.5°C, humidity ±2%)
- **Power:** 5V USB or 3.7V battery (8-12 hours)
- **Connectivity:** WiFi 802.11 b/g/n
- **Size:** 65mm × 50mm × 30mm (portable)

### Freshness Score Algorithm
```
Freshness Score (0-100) = weighted_average(
  visual_health: 40%,
  temperature_compliance: 30%,
  humidity_compliance: 20%,
  time_decay: 10%
)
```

### Alert Thresholds (Examples)

#### Tomatoes
- **Temperature:** Ideal 10-12°C, Alert if >15°C or <5°C
- **Humidity:** Ideal 85-90%, Alert if <80% or >95%
- **Shelf Life:** Alert when <24 hours remaining

#### Leafy Greens
- **Temperature:** Ideal 0-4°C, Critical if >8°C
- **Humidity:** Ideal 95-98%, Critical if <90%
- **Shelf Life:** Alert when <12 hours remaining

### Integration with Dashboard

#### Mock Data (Current)
```typescript
// No IoT data in mock
interface MarketItem {
  cropName: "Tomatoes",
  price: 150,
  spoilageRisk: "Critical"  // Manually set
}
```

#### Production Data (Backend Connected)
```typescript
// Real IoT data from backend
interface MarketItem {
  cropName: "Tomatoes",
  mandiPrice: 60,
  villagePrice: 20,
  
  // Real-time IoT data
  freshnessScore: 85,
  temperature: 12.5,
  humidity: 68,
  shelfLifeHours: 36,
  lastImageUrl: "https://iot.harvest.in/img/12345.jpg",
  aiHealthStatus: "good",
  spoilageRisk: "Medium"  // Auto-calculated from IoT
}
```

#### UI Components with IoT Data
- **Freshness Badge:** Shows real-time score with color coding
- **Temperature Widget:** Live temp display with threshold alerts
- **Image Preview:** ESP32-CAM snapshot showing crop condition
- **Shelf Life Countdown:** Predicted hours remaining
- **Alert Notifications:** Push alerts when conditions deteriorate

### Urban Agriculture Support

#### Terrace Farmer Use Case
```
Amit (Urban Terrace Farmer, Bandra)
├─ Grows: Organic tomatoes (50kg batch)
├─ Has IoT Kit: ESP32_URBAN_001
├─ Quality Certification: IoT-verified "Excellent" score
└─ Premium Pricing: ₹80/kg (vs ₹60 market) due to IoT proof
```

#### How It Works
1. **Install Device:** Place IoT kit near stored crops
2. **Auto-Monitoring:** Device uploads readings every 5 minutes
3. **Dashboard Display:** Real-time freshness visible to buyers
4. **Quality Badge:** "IoT Certified Fresh - 92/100" on listing
5. **Premium Pricing:** Justify higher price with data proof
6. **Trust Building:** Buyers see live images and sensor data

### Backend API Endpoints for IoT

#### Get Latest Reading
```
GET /api/v1/iot/readings/ESP32_001/latest
```

#### Subscribe to Alerts
```
WebSocket: wss://api.harvest.in/ws/iot/alerts
```

#### Post Sensor Data (Device → Backend)
```
POST /api/v1/iot/readings
{
  "device_id": "ESP32_001",
  "temperature": 12.5,
  "humidity": 68,
  "image_base64": "..."
}
```

### Migration from Mock to IoT Data

#### Phase 1: Visual Indicators Only
- Show IoT badges on farmers who have devices
- Display "Sensor Enabled" tag in UI

#### Phase 2: Real Sensor Data
- Replace `spoilageRisk` with calculated value from IoT
- Add temperature/humidity displays
- Show freshness scores

#### Phase 3: Predictive Features
- AI-recommended sell times
- Price optimization based on freshness
- Spoilage alerts before it happens

---

## Data Update History

- **Initial Creation:** January 16, 2026
- **Last Modified:** January 16, 2026
- **Backend Integration Guide Added:** January 16, 2026
- **Data Source:** `/data/mockData.ts`
- **Backend Source:** FastAPI + LangGraph (see backend repo)
- **IoT Integration:** ESP32 devices + AI model on cloud
- **Total Records:** 42 entities (10 Farmers + 8 Drivers + 12 Market Items + 12 Wholesalers)

---

*This document is auto-generated from the mock data. All prices are in Indian Rupees (₹). All phone numbers and GST numbers are fictional. When backend is connected, IoT sensor data will be live and real-time.*

---

## Quick Reference

### Switching from Mock to Backend

```typescript
// lib/config.ts
export const FEATURE_FLAGS = {
  USE_BACKEND_API: true,  // Change this to connect backend
  ENABLE_IOT_MONITORING: true,
  ENABLE_REAL_TIME_TRACKING: true,
};
```

### Environment Variables Required

```bash
# .env.local
NEXT_PUBLIC_API_URL=https://api.neuralroots.com
NEXT_PUBLIC_WS_URL=wss://api.neuralroots.com/ws
NEXT_PUBLIC_BACKEND_ENV=production
```

### Testing Backend Connection

```bash
# Test API
curl https://api.neuralroots.com/api/v1/prices

# Expected response
{
  "success": true,
  "data": {
    "potatoes": {"mandi": 45.0, "village": 25.0, "unit": "kg"}
  }
}
```

---

## Support

For backend integration questions, see:
- **Full Integration Guide:** [BACKEND_INTEGRATION.md](BACKEND_INTEGRATION.md)
- **Type Definitions:** [types/backend.ts](types/backend.ts)
- **API Configuration:** [lib/config.ts](lib/config.ts)
- **Backend Architecture:** Contact backend team for `ARCHITECTURE.md`
