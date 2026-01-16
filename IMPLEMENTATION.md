# Implementation Guide - NEURAL ROOTS 🌱

## Table of Contents
1. [Project Setup](#project-setup)
2. [Component Implementation](#component-implementation)
3. [State Management](#state-management)
4. [Map Integration](#map-integration)
5. [Data Flow](#data-flow)
6. [Common Patterns](#common-patterns)
7. [Troubleshooting](#troubleshooting)

---

## Project Setup

### Prerequisites
```bash
Node.js >= 18.17.0
npm >= 9.0.0
```

### Installation
```bash
# Clone and install
cd frontend
npm install

# Start development server
npm run dev

# Access application
http://localhost:3000
```

### Dependencies Breakdown

#### Core Framework
```json
"next": "^15.5.9",
"react": "^18.3.1",
"react-dom": "^18.3.1",
"typescript": "^5.7.2"
```

#### UI & Styling
```json
"tailwindcss": "^3.4.17",
"@radix-ui/react-*": "Multiple UI primitives",
"lucide-react": "^0.468.0" (icons)
```

#### Mapping
```json
"leaflet": "^1.9.4"
```

#### Utilities
```json
"clsx": "^2.1.1",
"tailwind-merge": "^2.6.0"
```

---

## Component Implementation

### 1. Main Application Router (app/page.tsx)

#### Core Structure
```typescript
export default function Home() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('command');
  const [farmers, setFarmers] = useLocalStorage<Farmer[]>('farmers', farmersData);
  const [drivers, setDrivers] = useLocalStorage<Driver[]>('drivers', driversData);
  const [marketItems, setMarketItems] = useLocalStorage<MarketItem[]>('marketItems', marketItemsData);

  // Conditional rendering based on activeTab
  return (
    <main className="flex h-screen bg-zinc-950">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <div className="flex-1 flex flex-col">
        <Header title={pageTitles[activeTab]} />
        {activeTab === 'command' && <CommandCenter {...props} />}
        {activeTab === 'fleet' && <FleetModule {...props} />}
        {/* ... other tabs */}
      </div>
      <SimulationOverlay {...props} />
    </main>
  );
}
```

#### Key Implementation Details
- **Type Safety:** All state typed with interfaces from mockData.ts
- **Persistence:** useLocalStorage hook for farmers, drivers, marketItems
- **Centralized State:** All child components receive state via props
- **Controlled Tabs:** activeTab determines which module renders

---

### 2. Command Center (Live Dashboard)

#### Animation System
```typescript
const [animatedRevenue, setAnimatedRevenue] = useState(0);
const [isLive, setIsLive] = useState(true);

useEffect(() => {
  // Number counting animation
  const duration = 1000;
  const steps = 30;
  const stepDuration = duration / steps;
  
  let currentStep = 0;
  const interval = setInterval(() => {
    currentStep++;
    const progress = currentStep / steps;
    setAnimatedRevenue(Math.floor(totalRevenue * progress));
    
    if (currentStep >= steps) {
      clearInterval(interval);
      setAnimatedRevenue(totalRevenue);
    }
  }, stepDuration);
  
  return () => clearInterval(interval);
}, [totalRevenue]);

// Live indicator pulsing
useEffect(() => {
  const liveInterval = setInterval(() => {
    setIsLive(prev => !prev);
  }, 2000);
  return () => clearInterval(liveInterval);
}, []);
```

#### Stat Card with Live Indicator
```typescript
<Card className="relative overflow-hidden">
  <div className={`absolute top-2 right-2 w-2 h-2 rounded-full 
    ${isLive ? 'bg-emerald-500' : 'bg-emerald-500/30'} 
    transition-all duration-300`}
  />
  <CardContent>
    <p className="text-3xl font-bold text-emerald-500 transition-all duration-300">
      ₹{(animatedRevenue / 100000).toFixed(1)}L
    </p>
  </CardContent>
</Card>
```

#### Top Performers with Male Icons
```typescript
{farmers
  .sort((a, b) => b.totalEarnings - a.totalEarnings)
  .slice(0, 5)
  .map((farmer, index) => (
    <div key={farmer.id} className="flex items-center gap-3">
      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-500 to-emerald-700">
        #{index + 1}
      </div>
      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500/30 to-emerald-500/30">
        👨‍🌾
      </div>
      {/* ... farmer details */}
    </div>
  ))
}
```

---

### 3. Fleet Module (Driver Tracking)

#### Component Structure
```typescript
export default function FleetModule({ drivers, onUpdateDrivers }: FleetModuleProps) {
  const [selectedDriver, setSelectedDriver] = useState<Driver | null>(null);
  
  // Simulate driver movement every 2 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      onUpdateDrivers(
        drivers.map((driver) => ({
          ...driver,
          lat: driver.lat + (Math.random() - 0.5) * 0.001,
          lng: driver.lng + (Math.random() - 0.5) * 0.001,
        }))
      );
    }, 2000);
    return () => clearInterval(interval);
  }, [drivers, onUpdateDrivers]);
  
  return (
    <div className="flex h-[calc(100vh-120px)]">
      <div className="w-[30%]">{/* Driver list */}</div>
      <div className="w-[70%]">
        <LeafletMap drivers={drivers} selectedDriver={selectedDriver} />
      </div>
    </div>
  );
}
```

#### Dynamic Import (Critical for SSR)
```typescript
const LeafletMap = dynamic<{ drivers: Driver[]; selectedDriver: Driver | null }>(
  () => import('./LeafletMap'),
  {
    ssr: false,
    loading: () => (
      <div className="flex items-center justify-center h-full bg-zinc-900">
        <p className="text-zinc-400">Loading map...</p>
      </div>
    ),
  }
);
```

---

### 4. Leaflet Map (Raw Implementation)

#### Why Manual Leaflet?
- **Problem:** react-leaflet causes "Map container already initialized" errors
- **Solution:** Use raw Leaflet API with useRef to maintain single instance

#### Implementation
```typescript
export default function LeafletMap({ drivers, selectedDriver }: LeafletMapProps) {
  const mapRef = useRef<L.Map | null>(null);
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const markersRef = useRef<L.Marker[]>([]);

  // Initialize map ONCE
  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    mapRef.current = L.map(mapContainerRef.current, {
      center: [19.0760, 72.8777],
      zoom: 10,
    });

    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; OpenStreetMap',
    }).addTo(mapRef.current);

    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, []);

  // Update markers when drivers change
  useEffect(() => {
    if (!mapRef.current) return;

    // Clear old markers
    markersRef.current.forEach(marker => marker.remove());
    markersRef.current = [];

    // Add new markers
    drivers.forEach((driver) => {
      const icon = createCustomIcon(driver.status);
      const marker = L.marker([driver.lat, driver.lng], { icon })
        .bindPopup(`<div>${driver.name}</div>`)
        .addTo(mapRef.current!);
      markersRef.current.push(marker);
    });
  }, [drivers]);

  // Fly to selected driver
  useEffect(() => {
    if (!mapRef.current || !selectedDriver) return;
    mapRef.current.flyTo([selectedDriver.lat, selectedDriver.lng], 14, {
      duration: 1.5,
    });
  }, [selectedDriver]);

  return <div ref={mapContainerRef} style={{ height: '100%', width: '100%' }} />;
}
```

#### Custom Icon Creation
```typescript
const createCustomIcon = (status: 'Available' | 'Busy') => {
  const color = status === 'Available' ? '#10b981' : '#ef4444';
  return L.divIcon({
    html: `<div style="background-color: ${color}; width: 32px; height: 32px; 
      border-radius: 50%; display: flex; align-items: center; 
      justify-content: center; border: 3px solid white; 
      box-shadow: 0 2px 8px rgba(0,0,0,0.4);">
      <span style="font-size: 18px;">🚚</span>
    </div>`,
    className: '',
    iconSize: [32, 32],
    iconAnchor: [16, 16],
  });
};
```

---

### 5. Farmers Module (Drill-Down Pattern)

#### Sheet Implementation (Shadcn UI)
```typescript
const [selectedFarmer, setSelectedFarmer] = useState<Farmer | null>(null);
const [isSheetOpen, setIsSheetOpen] = useState(false);

const handleRowClick = (farmer: Farmer) => {
  setSelectedFarmer(farmer);
  setIsSheetOpen(true);
};

return (
  <>
    <Table>
      <TableBody>
        {farmers.map((farmer) => (
          <TableRow 
            key={farmer.id} 
            onClick={() => handleRowClick(farmer)}
            className="cursor-pointer hover:bg-zinc-800/50"
          >
            {/* ... table cells */}
          </TableRow>
        ))}
      </TableBody>
    </Table>

    <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
      <SheetContent className="w-[500px] overflow-y-auto">
        {selectedFarmer && (
          <>
            <div className="w-16 h-16 rounded-full bg-gradient-to-br 
              from-emerald-500/20 to-blue-500/20 
              flex items-center justify-center text-3xl">
              <img src={selectedFarmer.photoUrl} alt="" className="w-12 h-12" />
            </div>
            <SheetTitle>{selectedFarmer.name}</SheetTitle>
            {/* Performance stats and transaction history */}
          </>
        )}
      </SheetContent>
    </Sheet>
  </>
);
```

---

### 5b. Wholesalers Module (Complete Middleman System)

#### Comprehensive Business Profile Management
```typescript
const [selectedWholesaler, setSelectedWholesaler] = useState<Wholesaler | null>(null);
const [isSheetOpen, setIsSheetOpen] = useState(false);

const handleRowClick = (wholesaler: Wholesaler) => {
  setSelectedWholesaler(wholesaler);
  setIsSheetOpen(true);
};

return (
  <>
    <Table>
      <TableBody>
        {wholesalers.map((wholesaler) => (
          <TableRow 
            key={wholesaler.id} 
            onClick={() => handleRowClick(wholesaler)}
            className="cursor-pointer hover:bg-zinc-800/50"
          >
            <TableCell>
              <img src={wholesaler.photoUrl} className="w-8 h-8 inline" />
              <div>
                <div className="font-medium">{wholesaler.name}</div>
                <div className="text-xs text-zinc-500">{wholesaler.businessName}</div>
              </div>
            </TableCell>
            <TableCell>{wholesaler.location}</TableCell>
            <TableCell>₹{(wholesaler.creditLimit / 100000).toFixed(1)}L</TableCell>
            <TableCell>
              {wholesaler.specialization.map(s => (
                <Badge key={s}>{s}</Badge>
              ))}
            </TableCell>
            {/* ... more cells */}
          </TableRow>
        ))}
      </TableBody>
    </Table>

    <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
      <SheetContent className="w-[600px] overflow-y-auto">
        {selectedWholesaler && (
          <>
            {/* Business Profile Section */}
            <div className="space-y-4">
              <img src={selectedWholesaler.photoUrl} className="w-16 h-16" />
              <SheetTitle>{selectedWholesaler.businessName}</SheetTitle>
              <p className="text-zinc-400">{selectedWholesaler.name}</p>
              
              {/* Key Metrics Grid */}
              <div className="grid grid-cols-2 gap-4">
                <StatCard label="Total Volume" value={`${selectedWholesaler.totalVolume} tons`} />
                <StatCard label="Credit Limit" value={`₹${(selectedWholesaler.creditLimit/100000).toFixed(1)}L`} />
                <StatCard label="Active Orders" value={selectedWholesaler.activeOrders} />
                <StatCard label="Rating" value={selectedWholesaler.rating} />
              </div>

              {/* Purchase History */}
              <div>
                <h4>Purchase History (From Farmers)</h4>
                {selectedWholesaler.purchases.map(purchase => (
                  <PurchaseCard 
                    date={purchase.date}
                    crop={purchase.crop}
                    quantity={purchase.quantity}
                    boughtFrom={purchase.boughtFrom}
                    cost={purchase.cost}
                    soldTo={purchase.soldTo}
                    revenue={purchase.revenue}
                    status={purchase.status}
                  />
                ))}
              </div>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  </>
);
```

**Key Features:**
- GST verification display
- Credit limit tracking
- Active order counts
- Profit margin calculations: `(revenue - cost) / cost * 100`
- Stock status badges (In Stock/Sold/In Transit)
- Specialization tags (vegetables, fruits, grains)
- Complete transaction chain: Farmer → Wholesaler → Market

---

### 6. Market Terminal (Inline Editing)

#### Editable Price Implementation
```typescript
const [editingId, setEditingId] = useState<string | null>(null);
const [editValue, setEditValue] = useState('');

const handlePriceClick = (item: MarketItem) => {
  setEditingId(item.id);
  setEditValue(item.price.toString());
};

const handlePriceSubmit = (item: MarketItem) => {
  const newPrice = parseFloat(editValue);
  if (isNaN(newPrice) || newPrice <= 0) {
    toast({ title: "❌ Invalid Price" });
    return;
  }

  const oldPrice = item.price;
  const newTrend: 'up' | 'down' = newPrice > oldPrice ? 'up' : 'down';

  const updatedItems = marketItems.map((i) =>
    i.id === item.id ? { ...i, price: newPrice, trend: newTrend } : i
  );

  onUpdateMarketItems(updatedItems);
  toast({ title: "📢 Price Broadcasted!" });
  setEditingId(null);
};

// Render logic
{editingId === item.id ? (
  <Input
    type="number"
    value={editValue}
    onChange={(e) => setEditValue(e.target.value)}
    onBlur={() => handlePriceSubmit(item)}
    onKeyPress={(e) => e.key === 'Enter' && handlePriceSubmit(item)}
    autoFocus
  />
) : (
  <span onClick={() => handlePriceClick(item)} className="cursor-pointer">
    ₹{item.price}
  </span>
)}
```

---

### 7. Simulation Overlay

#### Notification System
```typescript
useEffect(() => {
  if (!isRunning) return;

  const interval = setInterval(() => {
    const events = [
      '🌾 New harvest: 100kg Onions from Nashik',
      '🚚 Driver assigned to delivery in Pune',
      '💰 Payment processed: ₹25,000',
      '📈 Price updated: Tomatoes ₹180/kg',
    ];
    
    const randomEvent = events[Math.floor(Math.random() * events.length)];
    toast({ title: randomEvent });
  }, 15000); // Every 15 seconds

  return () => clearInterval(interval);
}, [isRunning, toast]);
```

---

## State Management

### useLocalStorage Hook
```typescript
export function useLocalStorage<T>(key: string, initialValue: T) {
  const [storedValue, setStoredValue] = useState<T>(() => {
    if (typeof window === 'undefined') return initialValue;
    
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.log(error);
      return initialValue;
    }
  });

  const setValue = (value: T | ((val: T) => T)) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      
      if (typeof window !== 'undefined') {
        window.localStorage.setItem(key, JSON.stringify(valueToStore));
      }
    } catch (error) {
      console.log(error);
    }
  };

  return [storedValue, setValue] as const;
}
```

---

## Data Flow

### Update Flow Example (Market Price Change)
```
User clicks price in MarketTerminal
  ↓
setEditingId(item.id) - Local state
  ↓
User enters new price
  ↓
handlePriceSubmit() - Validates input
  ↓
onUpdateMarketItems(updatedItems) - Prop callback
  ↓
page.tsx: setMarketItems(updatedItems) - Central state
  ↓
useLocalStorage saves to localStorage
  ↓
Re-render all components with new marketItems
```

---

## Common Patterns

### 1. Conditional Rendering
```typescript
{activeTab === 'command' && <CommandCenter {...props} />}
{activeTab === 'fleet' && <FleetModule {...props} />}
```

### 2. Prop Callbacks
```typescript
// Parent
<FleetModule 
  drivers={drivers} 
  onUpdateDrivers={setDrivers} 
/>

// Child
onUpdateDrivers(updatedDrivers);
```

### 3. Toast Notifications
```typescript
import { useToast } from '@/hooks/use-toast';

const { toast } = useToast();

toast({
  title: "✅ Success",
  description: "Operation completed",
});
```

### 4. Loading States
```typescript
const Component = dynamic(() => import('./Component'), {
  ssr: false,
  loading: () => <div>Loading...</div>,
});
```

---

## Troubleshooting

### Issue: "Map container already initialized"
**Solution:** Use manual Leaflet with useRef instead of react-leaflet
```typescript
const mapRef = useRef<L.Map | null>(null);
if (mapRef.current) return; // Prevent re-initialization
```

### Issue: Module not found './MapView'
**Solution:** TypeScript module cache issue
```bash
# Restart dev server
npm run dev

# Or reload VS Code window
Cmd + Shift + P > "Reload Window"
```

### Issue: Hydration mismatch
**Solution:** Use dynamic imports with ssr: false
```typescript
const Component = dynamic(() => import('./Component'), { ssr: false });
```

### Issue: localStorage is not defined
**Solution:** Check for window before accessing
```typescript
if (typeof window !== 'undefined') {
  localStorage.getItem('key');
}
```

---

## Performance Tips

1. **Memoize expensive calculations**
```typescript
const sortedFarmers = useMemo(
  () => farmers.sort((a, b) => b.totalEarnings - a.totalEarnings),
  [farmers]
);
```

2. **Debounce rapid updates**
```typescript
const debouncedUpdate = useMemo(
  () => debounce((value) => onUpdate(value), 300),
  [onUpdate]
);
```

3. **Lazy load heavy components**
```typescript
const HeavyComponent = lazy(() => import('./HeavyComponent'));
```

---

## Best Practices

1. ✅ Always cleanup intervals/timeouts in useEffect
2. ✅ Type all props with TypeScript interfaces
3. ✅ Use optional chaining for nullable objects
4. ✅ Validate user input before state updates
5. ✅ Keep components under 300 lines (extract subcomponents)
6. ✅ Use semantic HTML elements
7. ✅ Add ARIA labels for accessibility

---

**Last Updated:** January 14, 2026  
**Implementation Version:** 2.0.0
