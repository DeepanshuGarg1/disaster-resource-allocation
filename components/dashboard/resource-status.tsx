"use client"

import { Package, Truck, Users, Building2, HeartPulse } from "lucide-react"
import { cn } from "@/lib/utils"

interface Resource {
  label: string
  icon: typeof Package
  available: number
  total: number
  unit: string
  status: "good" | "low" | "critical"
}

const resources: Resource[] = [
  { label: "Medical Teams", icon: HeartPulse, available: 34, total: 50, unit: "teams", status: "good" },
  { label: "Relief Vehicles", icon: Truck, available: 12, total: 40, unit: "vehicles", status: "critical" },
  { label: "Shelter Capacity", icon: Building2, available: 18500, total: 25000, unit: "people", status: "good" },
  { label: "Food Supplies", icon: Package, available: 45000, total: 100000, unit: "kg", status: "low" },
  { label: "Rescue Personnel", icon: Users, available: 280, total: 500, unit: "personnel", status: "low" },
]

const statusColors: Record<string, { bar: string; text: string }> = {
  good: { bar: "bg-emerald-500", text: "text-emerald-400" },
  low: { bar: "bg-amber-500", text: "text-amber-400" },
  critical: { bar: "bg-red-500", text: "text-red-400" },
}

export function ResourceStatus() {
  return (
    <div className="rounded-xl border border-border/50 bg-card/60 backdrop-blur-sm">
      <div className="flex items-center justify-between border-b border-border/50 p-4">
        <div className="flex items-center gap-2">
          <Package className="h-4 w-4 text-emerald-400" />
          <h3 className="text-sm font-bold text-emerald-50">Resource Status</h3>
        </div>
      </div>
      <div className="divide-y divide-border/30">
        {resources.map((res) => {
          const pct = Math.round((res.available / res.total) * 100)
          const colors = statusColors[res.status]
          return (
            <div key={res.label} className="px-4 py-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-7 w-7 items-center justify-center rounded-md bg-slate-800/50">
                    <res.icon className="h-3.5 w-3.5 text-slate-400" />
                  </div>
                  <span className="text-sm text-slate-300">{res.label}</span>
                </div>
                <div className="text-right">
                  <span className={cn("text-sm font-bold", colors.text)}>
                    {res.available.toLocaleString()}
                  </span>
                  <span className="text-xs text-slate-500"> / {res.total.toLocaleString()} {res.unit}</span>
                </div>
              </div>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-800">
                <div
                  className={cn("h-full rounded-full transition-all duration-500", colors.bar)}
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
