"use client"

import { AppShell } from "@/components/app-shell"
import { StatCard } from "@/components/stat-card"
import { DisasterMap } from "@/components/dashboard/disaster-map"
import { ActiveIncidents } from "@/components/dashboard/active-incidents"
import { RiskAssessment } from "@/components/dashboard/risk-assessment"
import { ResourceStatus } from "@/components/dashboard/resource-status"
import { AlertTriangle, Users, Package, Activity } from "lucide-react"

export default function DashboardPage() {
  return (
    <AppShell>
      <div className="space-y-6">
        {/* Stats Row */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            title="Active Incidents"
            value={12}
            subtitle="3 critical, 5 high severity"
            icon={AlertTriangle}
            variant="danger"
            trend={{ value: "2 new today", positive: false }}
          />
          <StatCard
            title="Population Affected"
            value="4.6L"
            subtitle="Across 8 districts"
            icon={Users}
            variant="warning"
          />
          <StatCard
            title="Resources Deployed"
            value="68%"
            subtitle="342 of 500 units deployed"
            icon={Package}
            variant="success"
          />
          <StatCard
            title="ML Predictions"
            value="94.2%"
            subtitle="Model accuracy (last 30d)"
            icon={Activity}
            trend={{ value: "1.3% improvement", positive: true }}
          />
        </div>

        {/* Map + Risk Assessment */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2" style={{ minHeight: 500 }}>
            <DisasterMap />
          </div>
          <div>
            <RiskAssessment />
          </div>
        </div>

        {/* Incidents + Resource Status */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <ActiveIncidents />
          <ResourceStatus />
        </div>
      </div>
    </AppShell>
  )
}
