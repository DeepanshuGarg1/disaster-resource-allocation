"use client"

import { Shield, Info } from "lucide-react"
import { cn } from "@/lib/utils"
import {
  PREDICTED_DEMAND,
  WEATHER_SNAPSHOT,
  DISTRICT_STATIC,
  DISTRICTS,
  SEVERITY_COLORS,
  demandToSeverity,
} from "@/lib/reliefopt-data"

interface Props {
  selectedDistrict?: string | null
}

interface RiskFactor {
  label: string
  value: number
  max: number
  color: string
  detail?: string
}

function getRiskLevel(score: number) {
  if (score <= 0.25) return { label: "Low", color: "text-emerald-400", bg: "from-emerald-600 to-emerald-500" }
  if (score <= 0.50) return { label: "Moderate", color: "text-yellow-400", bg: "from-yellow-600 to-yellow-500" }
  if (score <= 0.75) return { label: "High", color: "text-orange-400", bg: "from-orange-600 to-orange-500" }
  return { label: "Extreme", color: "text-red-400", bg: "from-red-600 to-red-500" }
}

function computeFactors(districtId: string): RiskFactor[] {
  const weather = WEATHER_SNAPSHOT.find((w) => w.district_id === districtId)
  const staticD = DISTRICT_STATIC.find((s) => s.district_id === districtId)

  if (!weather || !staticD) {
    return [
      { label: "Weather Severity", value: 0, max: 10, color: "#6b7280" },
      { label: "Vulnerability Index", value: 0, max: 1, color: "#6b7280" },
      { label: "Rainfall (mm)", value: 0, max: 250, color: "#6b7280" },
      { label: "Wind Speed (km/h)", value: 0, max: 120, color: "#6b7280" },
    ]
  }

  // Composite weather severity (0-10)
  const rainfallNorm = Math.min(weather.rainfall / 250, 1)
  const windNorm = Math.min(weather.wind_speed / 120, 1)
  const pressureStress = Math.max(0, (1013 - weather.pressure) / 25)
  const weatherSev = Math.round((rainfallNorm * 0.4 + windNorm * 0.35 + pressureStress * 0.25) * 100) / 10

  const vulnVal = staticD.vulnerability_index ?? 0.5

  return [
    {
      label: "Weather Severity",
      value: weatherSev,
      max: 10,
      color: weatherSev > 6 ? "#ef4444" : weatherSev > 3 ? "#f97316" : "#22c55e",
      detail: `Pressure: ${weather.pressure.toFixed(0)} hPa, Humidity: ${weather.humidity.toFixed(0)}%`,
    },
    {
      label: "Vulnerability Index",
      value: Math.round(vulnVal * 100) / 10,
      max: 10,
      color: vulnVal > 0.7 ? "#ef4444" : vulnVal > 0.5 ? "#f97316" : "#22c55e",
      detail: `Kachha: ${(staticD.housing_kachha_ratio * 100).toFixed(0)}%, Density: ${staticD.population_density}/km2`,
    },
    {
      label: "Rainfall (mm)",
      value: weather.rainfall,
      max: 250,
      color: weather.rainfall > 150 ? "#ef4444" : weather.rainfall > 80 ? "#f97316" : "#22c55e",
    },
    {
      label: "Wind Speed (km/h)",
      value: weather.wind_speed,
      max: 120,
      color: weather.wind_speed > 60 ? "#ef4444" : weather.wind_speed > 30 ? "#f97316" : "#22c55e",
    },
  ]
}

export function RiskAssessment({ selectedDistrict }: Props) {
  const districtId = selectedDistrict || "D05" // default to highest-risk
  const demand = PREDICTED_DEMAND.find((p) => p.district_id === districtId)
  const districtGeo = DISTRICTS.find((d) => d.district_id === districtId)
  const score = demand?.predicted_demand_score ?? 0
  const displayScore = Math.round(score * 100) / 10
  const risk = getRiskLevel(score)
  const severity = demandToSeverity(score)
  const factors = computeFactors(districtId)

  const statusMessages: Record<string, string> = {
    low: "Conditions are safe. Normal activities can proceed.",
    moderate: "Some risk factors elevated. Monitor conditions and prepare contingency plans.",
    high: "Significant risk detected. Activate response teams and pre-position resources.",
    extreme: "CRITICAL: Immediate action required. Deploy all resources and initiate evacuations.",
  }

  return (
    <div className="rounded-xl border border-border/50 bg-card/60 p-5 backdrop-blur-sm">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-600/15">
            <Shield className="h-4 w-4 text-emerald-400" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-emerald-50">Disaster Risk Assessment</h3>
            {districtGeo && (
              <p className="text-[10px] text-slate-500">
                {districtGeo.name}, {districtGeo.state}
              </p>
            )}
          </div>
        </div>
        <button
          type="button"
          className="rounded-lg p-1.5 text-slate-500 transition-colors hover:bg-slate-800/50 hover:text-slate-300"
        >
          <Info className="h-4 w-4" />
          <span className="sr-only">Risk info</span>
        </button>
      </div>

      {/* Risk Score */}
      <div className={cn("mt-4 rounded-xl bg-gradient-to-r p-5 text-center", risk.bg)}>
        <p className="text-xs font-medium text-white/80">Sentinel Demand Score</p>
        <div className="mt-1 flex items-baseline justify-center gap-2">
          <span className="text-4xl font-bold text-white">{displayScore.toFixed(1)}</span>
          <div className="text-left">
            <span className="text-lg font-bold text-white">{risk.label}</span>
            <p className="text-[10px] text-white/60">out of 10</p>
          </div>
        </div>
        {demand && (
          <p className="mt-2 text-xs text-white/70">
            Est. displaced: <span className="font-bold text-white">{demand.estimated_displaced_pop.toLocaleString()}</span>
            {" | "}Driver: <span className="font-bold text-white">{demand.dominant_driver}</span>
          </p>
        )}
      </div>

      {/* Risk Factors */}
      <div className="mt-5 space-y-4">
        {factors.map((factor) => (
          <div key={factor.label}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full" style={{ background: factor.color }} />
                <span className="text-sm text-slate-300">{factor.label}</span>
              </div>
              <span className="text-sm font-bold text-slate-200">
                {factor.value < 100 ? factor.value.toFixed(1) : factor.value.toFixed(0)}
              </span>
            </div>
            <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-slate-800">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{
                  width: `${Math.min((factor.value / factor.max) * 100, 100)}%`,
                  background: factor.color,
                }}
              />
            </div>
            {factor.detail && (
              <p className="mt-0.5 text-[10px] text-slate-500">{factor.detail}</p>
            )}
          </div>
        ))}
      </div>

      {/* Severity Slider */}
      <div className="mt-5">
        <div className="flex items-center justify-between text-[11px] text-slate-500">
          <span>Low</span>
          <span>Moderate</span>
          <span>High</span>
          <span>Extreme</span>
        </div>
        <div className="mt-1 h-2 overflow-hidden rounded-full bg-gradient-to-r from-emerald-500 via-yellow-500 via-60% to-red-500">
          <div className="relative h-full" style={{ width: `${score * 100}%` }}>
            <div className="absolute right-0 top-1/2 h-4 w-4 -translate-y-1/2 translate-x-1/2 rounded-full border-2 border-white bg-slate-700 shadow-lg" />
          </div>
        </div>
      </div>

      {/* Status Message */}
      <div
        className={cn(
          "mt-4 rounded-lg px-4 py-2.5",
          severity === "extreme"
            ? "bg-red-950/40 shadow-[inset_0_0_0_1px_hsl(0,72%,51%,0.2)]"
            : severity === "high"
              ? "bg-orange-950/40 shadow-[inset_0_0_0_1px_hsl(25,95%,53%,0.2)]"
              : severity === "moderate"
                ? "bg-yellow-950/40 shadow-[inset_0_0_0_1px_hsl(48,96%,53%,0.15)]"
                : "bg-emerald-950/40 shadow-[inset_0_0_0_1px_hsl(160,84%,39%,0.15)]"
        )}
      >
        <p
          className={cn(
            "text-xs",
            severity === "extreme"
              ? "text-red-400"
              : severity === "high"
                ? "text-orange-400"
                : severity === "moderate"
                  ? "text-yellow-400"
                  : "text-emerald-400"
          )}
        >
          {statusMessages[severity]}
        </p>
      </div>
    </div>
  )
}
