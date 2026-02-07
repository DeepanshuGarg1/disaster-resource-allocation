"use client"

import { useState } from "react"
import { AppShell } from "@/components/app-shell"
import {
  Search,
  Brain,
  Newspaper,
  CloudRain,
  Shield,
  TrendingUp,
  AlertTriangle,
  ExternalLink,
  Globe,
  Thermometer,
  Wind,
  Droplets,
  Eye,
  Clock,
} from "lucide-react"
import { cn } from "@/lib/utils"

// --- News Intelligence ---
interface NewsItem {
  id: string
  title: string
  source: string
  publishedAt: string
  severity: "info" | "warning" | "critical"
  region: string
  summary: string
  url: string
  aiConfidence: number
}

const newsItems: NewsItem[] = [
  {
    id: "N-001",
    title: "IMD Issues Red Alert for Uttarakhand, Heavy Rainfall Expected",
    source: "India Meteorological Department",
    publishedAt: "30 mins ago",
    severity: "critical",
    region: "Uttarakhand",
    summary: "The India Meteorological Department has issued a red alert for 5 districts in Uttarakhand. Extremely heavy rainfall (>204mm) expected in next 48 hours.",
    url: "#",
    aiConfidence: 0.95,
  },
  {
    id: "N-002",
    title: "Cyclone Formation in Bay of Bengal - Category 3 Expected",
    source: "NOAA / IMD",
    publishedAt: "2 hours ago",
    severity: "critical",
    region: "Bay of Bengal",
    summary: "A deep depression in the Bay of Bengal is expected to intensify into a severe cyclonic storm within 24 hours. Likely to make landfall on Odisha-Andhra coast.",
    url: "#",
    aiConfidence: 0.88,
  },
  {
    id: "N-003",
    title: "Seismic Activity Detected Near Kutch Region",
    source: "National Seismological Bureau",
    publishedAt: "5 hours ago",
    severity: "warning",
    region: "Gujarat",
    summary: "Series of micro-earthquakes (2.5-3.8 on Richter) detected. No tsunami risk. Monitoring continues.",
    url: "#",
    aiConfidence: 0.72,
  },
  {
    id: "N-004",
    title: "Brahmaputra River Levels Rising Above Danger Mark",
    source: "Central Water Commission",
    publishedAt: "8 hours ago",
    severity: "warning",
    region: "Assam",
    summary: "Water levels at multiple monitoring stations exceeding danger marks. Flood alerts issued for 12 districts.",
    url: "#",
    aiConfidence: 0.91,
  },
  {
    id: "N-005",
    title: "Air Quality Index Deteriorating Across NCR",
    source: "CPCB",
    publishedAt: "12 hours ago",
    severity: "info",
    region: "Delhi NCR",
    summary: "AQI reaching 'poor' category. Health advisory issued for sensitive groups. No disaster-level intervention required.",
    url: "#",
    aiConfidence: 0.65,
  },
]

// --- Forecast ---
interface ForecastEntry {
  region: string
  date: string
  rainfall: number
  windSpeed: number
  temperature: number
  humidity: number
  disasterRisk: "low" | "moderate" | "high" | "extreme"
  prediction: string
}

const forecasts: ForecastEntry[] = [
  { region: "Uttarakhand", date: "Feb 8, 2026", rainfall: 180, windSpeed: 45, temperature: 12, humidity: 92, disasterRisk: "extreme", prediction: "Flash floods likely in Rishikesh-Haridwar belt" },
  { region: "Odisha Coast", date: "Feb 9, 2026", rainfall: 220, windSpeed: 120, temperature: 28, humidity: 88, disasterRisk: "extreme", prediction: "Cyclone landfall expected, Category 3-4" },
  { region: "Assam Plains", date: "Feb 8, 2026", rainfall: 95, windSpeed: 25, temperature: 26, humidity: 85, disasterRisk: "high", prediction: "River flooding in low-lying areas" },
  { region: "Kerala Hills", date: "Feb 10, 2026", rainfall: 140, windSpeed: 30, temperature: 22, humidity: 90, disasterRisk: "high", prediction: "Landslide risk in Wayanad, Idukki" },
  { region: "Gujarat", date: "Feb 8, 2026", rainfall: 5, windSpeed: 15, temperature: 32, humidity: 40, disasterRisk: "moderate", prediction: "Seismic monitoring, no major event predicted" },
  { region: "Delhi NCR", date: "Feb 8, 2026", rainfall: 0, windSpeed: 8, temperature: 18, humidity: 65, disasterRisk: "low", prediction: "Poor AQI, no disaster-level event" },
]

// --- Risk Assessment ---
interface RiskAssessmentData {
  category: string
  score: number
  maxScore: number
  icon: typeof Shield
  factors: string[]
}

const riskAssessments: RiskAssessmentData[] = [
  { category: "Flood Risk", score: 8.2, maxScore: 10, icon: Droplets, factors: ["Heavy rainfall forecast", "River levels above danger mark", "Saturated soil conditions"] },
  { category: "Cyclone Risk", score: 7.5, maxScore: 10, icon: Wind, factors: ["Bay of Bengal depression", "Warm sea surface temp", "Wind shear favorable"] },
  { category: "Earthquake Risk", score: 3.8, maxScore: 10, icon: TrendingUp, factors: ["Micro-seismic activity in Zone V", "No major plate movement", "Historical pattern analysis"] },
  { category: "Landslide Risk", score: 6.9, maxScore: 10, icon: AlertTriangle, factors: ["Heavy rainfall in Western Ghats", "Deforestation impact", "Steep slope conditions"] },
]

const newsSeverityColors: Record<string, string> = {
  info: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  warning: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  critical: "bg-red-500/10 text-red-400 border-red-500/20",
}

const riskColors: Record<string, string> = {
  low: "text-emerald-400",
  moderate: "text-yellow-400",
  high: "text-orange-400",
  extreme: "text-red-400",
}

const riskBgColors: Record<string, string> = {
  low: "bg-emerald-500",
  moderate: "bg-yellow-500",
  high: "bg-orange-500",
  extreme: "bg-red-500",
}

type IntelTab = "news" | "forecast" | "risk"

export default function DisasterIntelligencePage() {
  const [activeTab, setActiveTab] = useState<IntelTab>("news")
  const [searchQuery, setSearchQuery] = useState("")

  const tabs: { id: IntelTab; label: string; icon: typeof Brain }[] = [
    { id: "news", label: "News Intelligence", icon: Newspaper },
    { id: "forecast", label: "Forecast", icon: CloudRain },
    { id: "risk", label: "Risk Assessment", icon: Shield },
  ]

  return (
    <AppShell>
      <div className="space-y-6">
        {/* Search Bar */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-1 items-center gap-2 rounded-xl border border-border/50 bg-card/60 px-4 py-3 backdrop-blur-sm">
            <Search className="h-5 w-5 text-emerald-500" />
            <input
              type="text"
              placeholder="Search disaster intelligence... (e.g., Cyclone, Uttarakhand, Flood)"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 bg-transparent text-sm text-emerald-50 placeholder:text-slate-500 focus:outline-none"
            />
            <button type="button" className="rounded-lg bg-emerald-600 px-4 py-1.5 text-sm font-medium text-emerald-50 transition-colors hover:bg-emerald-700">
              Analyze
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 rounded-lg border border-border/50 bg-card/60 p-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "flex items-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition-all",
                activeTab === tab.id
                  ? "bg-emerald-600/15 text-emerald-400 shadow-[inset_0_0_0_1px_hsl(160,84%,39%,0.2)]"
                  : "text-slate-400 hover:bg-slate-800/50 hover:text-slate-200"
              )}
            >
              <tab.icon className="h-4 w-4" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* News Intelligence */}
        {activeTab === "news" && (
          <div className="space-y-3">
            {newsItems
              .filter((n) => n.title.toLowerCase().includes(searchQuery.toLowerCase()) || n.region.toLowerCase().includes(searchQuery.toLowerCase()))
              .map((news) => (
                <div key={news.id} className="rounded-xl border border-border/50 bg-card/60 p-5 backdrop-blur-sm transition-colors hover:bg-card/80">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className={cn("rounded-full border px-2 py-0.5 text-[10px] font-medium uppercase", newsSeverityColors[news.severity])}>
                          {news.severity}
                        </span>
                        <span className="flex items-center gap-1 text-[11px] text-slate-500">
                          <Globe className="h-3 w-3" />
                          {news.region}
                        </span>
                        <span className="flex items-center gap-1 text-[11px] text-slate-500">
                          <Clock className="h-3 w-3" />
                          {news.publishedAt}
                        </span>
                      </div>
                      <h4 className="mt-2 text-sm font-bold text-emerald-50">{news.title}</h4>
                      <p className="mt-1 text-xs leading-relaxed text-slate-400">{news.summary}</p>
                      <div className="mt-3 flex items-center gap-4">
                        <span className="text-[11px] text-slate-500">Source: {news.source}</span>
                        <div className="flex items-center gap-1.5">
                          <Brain className="h-3 w-3 text-emerald-500" />
                          <span className="text-[11px] text-emerald-400">AI Confidence: {(news.aiConfidence * 100).toFixed(0)}%</span>
                        </div>
                      </div>
                    </div>
                    <button type="button" className="shrink-0 rounded-lg p-2 text-slate-500 transition-colors hover:bg-slate-800/50 hover:text-slate-300">
                      <ExternalLink className="h-4 w-4" />
                      <span className="sr-only">Open link</span>
                    </button>
                  </div>
                </div>
              ))}
          </div>
        )}

        {/* Forecast */}
        {activeTab === "forecast" && (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {forecasts
              .filter((f) => f.region.toLowerCase().includes(searchQuery.toLowerCase()))
              .map((forecast) => (
                <div key={forecast.region} className="rounded-xl border border-border/50 bg-card/60 p-5 backdrop-blur-sm">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-bold text-emerald-50">{forecast.region}</h4>
                    <span className={cn("text-xs font-bold uppercase", riskColors[forecast.disasterRisk])}>
                      {forecast.disasterRisk}
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] text-slate-500">{forecast.date}</p>

                  <div className="mt-4 grid grid-cols-2 gap-3">
                    <div className="flex items-center gap-2">
                      <Droplets className="h-4 w-4 text-blue-400" />
                      <div>
                        <p className="text-xs text-slate-500">Rainfall</p>
                        <p className="text-sm font-bold text-slate-200">{forecast.rainfall}mm</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Wind className="h-4 w-4 text-slate-400" />
                      <div>
                        <p className="text-xs text-slate-500">Wind</p>
                        <p className="text-sm font-bold text-slate-200">{forecast.windSpeed}km/h</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Thermometer className="h-4 w-4 text-orange-400" />
                      <div>
                        <p className="text-xs text-slate-500">Temp</p>
                        <p className="text-sm font-bold text-slate-200">{forecast.temperature}°C</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Eye className="h-4 w-4 text-emerald-400" />
                      <div>
                        <p className="text-xs text-slate-500">Humidity</p>
                        <p className="text-sm font-bold text-slate-200">{forecast.humidity}%</p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 rounded-lg bg-slate-800/50 px-3 py-2">
                    <p className="text-[11px] font-medium text-slate-400">
                      <Brain className="mr-1 inline h-3 w-3 text-emerald-500" />
                      ML Prediction: <span className="text-slate-300">{forecast.prediction}</span>
                    </p>
                  </div>

                  <div className="mt-3">
                    <div className="h-1.5 overflow-hidden rounded-full bg-slate-800">
                      <div
                        className={cn("h-full rounded-full", riskBgColors[forecast.disasterRisk])}
                        style={{ width: forecast.disasterRisk === "extreme" ? "90%" : forecast.disasterRisk === "high" ? "70%" : forecast.disasterRisk === "moderate" ? "45%" : "20%" }}
                      />
                    </div>
                  </div>
                </div>
              ))}
          </div>
        )}

        {/* Risk Assessment */}
        {activeTab === "risk" && (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {riskAssessments.map((assessment) => {
              const pct = (assessment.score / assessment.maxScore) * 100
              const color = pct >= 70 ? "bg-red-500" : pct >= 50 ? "bg-orange-500" : pct >= 30 ? "bg-yellow-500" : "bg-emerald-500"
              const textColor = pct >= 70 ? "text-red-400" : pct >= 50 ? "text-orange-400" : pct >= 30 ? "text-yellow-400" : "text-emerald-400"
              return (
                <div key={assessment.category} className="rounded-xl border border-border/50 bg-card/60 p-5 backdrop-blur-sm">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-800/50">
                        <assessment.icon className="h-4 w-4 text-slate-400" />
                      </div>
                      <h4 className="text-sm font-bold text-emerald-50">{assessment.category}</h4>
                    </div>
                    <span className={cn("text-2xl font-bold", textColor)}>{assessment.score.toFixed(1)}</span>
                  </div>
                  <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-800">
                    <div className={cn("h-full rounded-full transition-all duration-500", color)} style={{ width: `${pct}%` }} />
                  </div>
                  <div className="mt-3 space-y-1.5">
                    {assessment.factors.map((factor) => (
                      <div key={factor} className="flex items-center gap-2 text-xs text-slate-400">
                        <span className="h-1 w-1 shrink-0 rounded-full bg-slate-600" />
                        {factor}
                      </div>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </AppShell>
  )
}
