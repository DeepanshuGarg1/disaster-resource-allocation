"use client"

import { useState } from "react"
import { AppShell } from "@/components/app-shell"
import {
  MapPin,
  Truck,
  Package,
  ClipboardList,
  AlertTriangle,
  ArrowRight,
  Clock,
  CheckCircle2,
  XCircle,
  Search,
  Filter,
  Plus,
} from "lucide-react"
import { cn } from "@/lib/utils"

// --- Disaster Zones ---
interface DisasterZone {
  id: string
  name: string
  state: string
  severity: "low" | "moderate" | "high" | "critical"
  type: string
  populationAffected: number
  resourcesNeeded: number
  resourcesDeployed: number
}

const disasterZones: DisasterZone[] = [
  { id: "DZ-001", name: "Rishikesh", state: "Uttarakhand", severity: "critical", type: "Flood", populationAffected: 45000, resourcesNeeded: 120, resourcesDeployed: 78 },
  { id: "DZ-002", name: "Chennai", state: "Tamil Nadu", severity: "high", type: "Cyclone", populationAffected: 120000, resourcesNeeded: 250, resourcesDeployed: 180 },
  { id: "DZ-003", name: "Wayanad", state: "Kerala", severity: "high", type: "Landslide", populationAffected: 15000, resourcesNeeded: 60, resourcesDeployed: 42 },
  { id: "DZ-004", name: "Jorhat", state: "Assam", severity: "critical", type: "Flood", populationAffected: 280000, resourcesNeeded: 400, resourcesDeployed: 210 },
  { id: "DZ-005", name: "Puri", state: "Odisha", severity: "moderate", type: "Cyclone", populationAffected: 85000, resourcesNeeded: 150, resourcesDeployed: 130 },
]

// --- Supply Routes ---
interface SupplyRoute {
  id: string
  from: string
  to: string
  status: "active" | "blocked" | "delayed"
  eta: string
  cargo: string
  vehicleCount: number
}

const supplyRoutes: SupplyRoute[] = [
  { id: "SR-001", from: "Delhi Warehouse", to: "Rishikesh", status: "active", eta: "4h 30m", cargo: "Medical Supplies", vehicleCount: 8 },
  { id: "SR-002", from: "Kolkata Hub", to: "Jorhat, Assam", status: "delayed", eta: "12h 00m", cargo: "Food & Water", vehicleCount: 15 },
  { id: "SR-003", from: "Chennai Depot", to: "Wayanad", status: "active", eta: "6h 15m", cargo: "Shelter Equipment", vehicleCount: 5 },
  { id: "SR-004", from: "Bhubaneswar Hub", to: "Puri", status: "blocked", eta: "N/A", cargo: "Emergency Kits", vehicleCount: 10 },
  { id: "SR-005", from: "Hyderabad Depot", to: "Chennai", status: "active", eta: "8h 00m", cargo: "Medical Teams", vehicleCount: 6 },
]

// --- Inventory ---
interface InventoryItem {
  id: string
  name: string
  category: string
  inStock: number
  allocated: number
  unit: string
  lastUpdated: string
}

const inventory: InventoryItem[] = [
  { id: "INV-001", name: "Emergency Food Packets", category: "Food", inStock: 45000, allocated: 32000, unit: "packets", lastUpdated: "10 mins ago" },
  { id: "INV-002", name: "Water Purification Tablets", category: "Water", inStock: 120000, allocated: 85000, unit: "tablets", lastUpdated: "25 mins ago" },
  { id: "INV-003", name: "First Aid Kits", category: "Medical", inStock: 8500, allocated: 6200, unit: "kits", lastUpdated: "1 hour ago" },
  { id: "INV-004", name: "Tarpaulin Sheets", category: "Shelter", inStock: 15000, allocated: 12000, unit: "sheets", lastUpdated: "30 mins ago" },
  { id: "INV-005", name: "Blankets", category: "Shelter", inStock: 20000, allocated: 14500, unit: "units", lastUpdated: "45 mins ago" },
  { id: "INV-006", name: "Portable Generators", category: "Equipment", inStock: 200, allocated: 165, unit: "units", lastUpdated: "2 hours ago" },
]

// --- Activity Logs ---
interface ActivityLog {
  id: string
  action: string
  details: string
  user: string
  timestamp: string
  type: "allocation" | "dispatch" | "override" | "alert"
}

const activityLogs: ActivityLog[] = [
  { id: "AL-001", action: "Resource Allocated", details: "500 food packets sent to Rishikesh zone", user: "System (ML)", timestamp: "2 mins ago", type: "allocation" },
  { id: "AL-002", action: "Route Dispatched", details: "8 vehicles en-route from Delhi Warehouse", user: "Cmdr. Sharma", timestamp: "15 mins ago", type: "dispatch" },
  { id: "AL-003", action: "Manual Override", details: "Increased medical team allocation for Assam by 20%", user: "Dr. Patel", timestamp: "45 mins ago", type: "override" },
  { id: "AL-004", action: "Route Blocked", details: "NH-16 to Puri blocked due to flooding", user: "Field Agent", timestamp: "1 hour ago", type: "alert" },
  { id: "AL-005", action: "Resource Allocated", details: "1200 blankets dispatched to Wayanad", user: "System (ML)", timestamp: "2 hours ago", type: "allocation" },
  { id: "AL-006", action: "Inventory Updated", details: "New shipment: 5000 water tablets arrived at Kolkata Hub", user: "Logistics Team", timestamp: "3 hours ago", type: "dispatch" },
]

const sevColors: Record<string, string> = {
  low: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  moderate: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
  high: "bg-orange-500/10 text-orange-400 border-orange-500/20",
  critical: "bg-red-500/10 text-red-400 border-red-500/20",
}

const routeStatusColors: Record<string, { bg: string; icon: typeof CheckCircle2 }> = {
  active: { bg: "text-emerald-400", icon: CheckCircle2 },
  delayed: { bg: "text-amber-400", icon: Clock },
  blocked: { bg: "text-red-400", icon: XCircle },
}

const logTypeColors: Record<string, string> = {
  allocation: "bg-emerald-500/10 text-emerald-400",
  dispatch: "bg-blue-500/10 text-blue-400",
  override: "bg-amber-500/10 text-amber-400",
  alert: "bg-red-500/10 text-red-400",
}

type Tab = "zones" | "routes" | "inventory" | "logs"

export default function ResourceAllocationPage() {
  const [activeTab, setActiveTab] = useState<Tab>("zones")
  const [searchQuery, setSearchQuery] = useState("")

  const tabs: { id: Tab; label: string; icon: typeof MapPin }[] = [
    { id: "zones", label: "Disaster Zones", icon: MapPin },
    { id: "routes", label: "Supply Routes", icon: Truck },
    { id: "inventory", label: "Inventory", icon: Package },
    { id: "logs", label: "Activity Logs", icon: ClipboardList },
  ]

  return (
    <AppShell>
      <div className="space-y-6">
        {/* Tabs + Search */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex gap-1 rounded-lg border border-border/50 bg-card/60 p-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-all",
                  activeTab === tab.id
                    ? "bg-emerald-600/15 text-emerald-400 shadow-[inset_0_0_0_1px_hsl(160,84%,39%,0.2)]"
                    : "text-slate-400 hover:bg-slate-800/50 hover:text-slate-200"
                )}
              >
                <tab.icon className="h-4 w-4" />
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-2 rounded-lg border border-border/50 bg-card/60 px-3 py-2">
              <Search className="h-4 w-4 text-slate-500" />
              <input
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-transparent text-sm text-emerald-50 placeholder:text-slate-500 focus:outline-none"
              />
            </div>
            <button type="button" className="flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-2 text-sm font-medium text-emerald-50 transition-colors hover:bg-emerald-700">
              <Plus className="h-4 w-4" />
              <span className="hidden sm:inline">Add</span>
            </button>
          </div>
        </div>

        {/* Disaster Zones Tab */}
        {activeTab === "zones" && (
          <div className="overflow-hidden rounded-xl border border-border/50 bg-card/60 backdrop-blur-sm">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border/50 text-left">
                    <th className="px-4 py-3 text-xs font-medium uppercase tracking-wider text-slate-500">Zone</th>
                    <th className="px-4 py-3 text-xs font-medium uppercase tracking-wider text-slate-500">Type</th>
                    <th className="px-4 py-3 text-xs font-medium uppercase tracking-wider text-slate-500">Severity</th>
                    <th className="px-4 py-3 text-xs font-medium uppercase tracking-wider text-slate-500">Population</th>
                    <th className="px-4 py-3 text-xs font-medium uppercase tracking-wider text-slate-500">Resources</th>
                    <th className="px-4 py-3 text-xs font-medium uppercase tracking-wider text-slate-500">Coverage</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/30">
                  {disasterZones.filter(z => z.name.toLowerCase().includes(searchQuery.toLowerCase()) || z.state.toLowerCase().includes(searchQuery.toLowerCase())).map((zone) => {
                    const coverage = Math.round((zone.resourcesDeployed / zone.resourcesNeeded) * 100)
                    return (
                      <tr key={zone.id} className="transition-colors hover:bg-slate-800/30">
                        <td className="px-4 py-3">
                          <div>
                            <p className="text-sm font-medium text-emerald-50">{zone.name}</p>
                            <p className="text-xs text-slate-500">{zone.state}</p>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-sm text-slate-300">{zone.type}</td>
                        <td className="px-4 py-3">
                          <span className={cn("rounded-full border px-2 py-0.5 text-[10px] font-medium uppercase", sevColors[zone.severity])}>
                            {zone.severity}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-sm text-slate-300">{zone.populationAffected.toLocaleString()}</td>
                        <td className="px-4 py-3 text-sm text-slate-300">
                          {zone.resourcesDeployed}/{zone.resourcesNeeded}
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <div className="h-1.5 w-20 overflow-hidden rounded-full bg-slate-800">
                              <div
                                className={cn("h-full rounded-full", coverage >= 70 ? "bg-emerald-500" : coverage >= 40 ? "bg-amber-500" : "bg-red-500")}
                                style={{ width: `${coverage}%` }}
                              />
                            </div>
                            <span className="text-xs text-slate-400">{coverage}%</span>
                          </div>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Supply Routes Tab */}
        {activeTab === "routes" && (
          <div className="space-y-3">
            {supplyRoutes.filter(r => r.from.toLowerCase().includes(searchQuery.toLowerCase()) || r.to.toLowerCase().includes(searchQuery.toLowerCase())).map((route) => {
              const statusStyle = routeStatusColors[route.status]
              const StatusIcon = statusStyle.icon
              return (
                <div key={route.id} className="flex flex-wrap items-center gap-4 rounded-xl border border-border/50 bg-card/60 p-4 backdrop-blur-sm transition-colors hover:bg-card/80">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-800/50">
                    <Truck className="h-5 w-5 text-slate-400" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2 text-sm font-medium text-emerald-50">
                      <span>{route.from}</span>
                      <ArrowRight className="h-3.5 w-3.5 text-emerald-500" />
                      <span>{route.to}</span>
                    </div>
                    <p className="mt-0.5 text-xs text-slate-500">{route.cargo} - {route.vehicleCount} vehicles</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <StatusIcon className={cn("h-4 w-4", statusStyle.bg)} />
                    <span className={cn("text-sm font-medium capitalize", statusStyle.bg)}>{route.status}</span>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-slate-300">ETA: {route.eta}</p>
                  </div>
                </div>
              )
            })}
          </div>
        )}

        {/* Inventory Tab */}
        {activeTab === "inventory" && (
          <div className="overflow-hidden rounded-xl border border-border/50 bg-card/60 backdrop-blur-sm">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border/50 text-left">
                    <th className="px-4 py-3 text-xs font-medium uppercase tracking-wider text-slate-500">Item</th>
                    <th className="px-4 py-3 text-xs font-medium uppercase tracking-wider text-slate-500">Category</th>
                    <th className="px-4 py-3 text-xs font-medium uppercase tracking-wider text-slate-500">In Stock</th>
                    <th className="px-4 py-3 text-xs font-medium uppercase tracking-wider text-slate-500">Allocated</th>
                    <th className="px-4 py-3 text-xs font-medium uppercase tracking-wider text-slate-500">Available</th>
                    <th className="px-4 py-3 text-xs font-medium uppercase tracking-wider text-slate-500">Updated</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/30">
                  {inventory.filter(i => i.name.toLowerCase().includes(searchQuery.toLowerCase())).map((item) => {
                    const available = item.inStock - item.allocated
                    const pctUsed = Math.round((item.allocated / item.inStock) * 100)
                    return (
                      <tr key={item.id} className="transition-colors hover:bg-slate-800/30">
                        <td className="px-4 py-3">
                          <p className="text-sm font-medium text-emerald-50">{item.name}</p>
                        </td>
                        <td className="px-4 py-3">
                          <span className="rounded-full bg-slate-800/50 px-2 py-0.5 text-xs text-slate-400">{item.category}</span>
                        </td>
                        <td className="px-4 py-3 text-sm text-slate-300">{item.inStock.toLocaleString()} {item.unit}</td>
                        <td className="px-4 py-3 text-sm text-slate-300">{item.allocated.toLocaleString()} {item.unit}</td>
                        <td className="px-4 py-3">
                          <span className={cn("text-sm font-medium", available < item.inStock * 0.2 ? "text-red-400" : "text-emerald-400")}>
                            {available.toLocaleString()} {item.unit}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-xs text-slate-500">{item.lastUpdated}</td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Activity Logs Tab */}
        {activeTab === "logs" && (
          <div className="space-y-2">
            {activityLogs.map((log) => (
              <div key={log.id} className="flex items-start gap-3 rounded-xl border border-border/50 bg-card/60 p-4 backdrop-blur-sm">
                <div className={cn("flex h-8 w-8 shrink-0 items-center justify-center rounded-lg", logTypeColors[log.type])}>
                  {log.type === "allocation" && <Package className="h-4 w-4" />}
                  {log.type === "dispatch" && <Truck className="h-4 w-4" />}
                  {log.type === "override" && <Filter className="h-4 w-4" />}
                  {log.type === "alert" && <AlertTriangle className="h-4 w-4" />}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-medium text-emerald-50">{log.action}</p>
                    <span className={cn("rounded-full px-2 py-0.5 text-[10px] font-medium capitalize", logTypeColors[log.type])}>
                      {log.type}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-slate-400">{log.details}</p>
                  <div className="mt-1 flex items-center gap-3 text-[11px] text-slate-500">
                    <span>{log.user}</span>
                    <span>{log.timestamp}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </AppShell>
  )
}
