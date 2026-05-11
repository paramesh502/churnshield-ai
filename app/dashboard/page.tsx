"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Users,
  TrendingDown,
  DollarSign,
  ShieldCheck,
  AlertTriangle,
  UserPlus,
  RefreshCw,
  Download,
} from "lucide-react";
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { Button } from "@/components/ui/button";
import StatCard from "@/components/shared/StatCard";
import SkeletonCard, { SkeletonChart } from "@/components/shared/SkeletonCard";
import {
  dashboardStats,
  churnTrendData,
  revenueData,
  segmentData,
  riskDistributionData,
} from "@/data/mockData";
import { formatCurrency } from "@/lib/utils";

const SEGMENT_COLORS = ["#8b5cf6", "#3b82f6", "#f59e0b", "#ef4444", "#10b981"];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass rounded-lg border border-white/[0.08] p-3 shadow-xl">
        <p className="text-xs font-medium text-muted-foreground mb-2">{label}</p>
        {payload.map((entry: any, i: number) => (
          <div key={i} className="flex items-center gap-2 text-xs">
            <div className="w-2 h-2 rounded-full" style={{ background: entry.color }} />
            <span className="text-muted-foreground">{entry.name}:</span>
            <span className="font-medium text-foreground">
              {typeof entry.value === "number" && entry.value > 1000
                ? formatCurrency(entry.value)
                : `${entry.value}${entry.name?.includes("rate") || entry.name?.includes("churn") || entry.name?.includes("retained") ? "%" : ""}`}
            </span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export default function DashboardPage() {
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1500);
  };

  return (
    <div className="min-h-screen p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8"
        >
          <div>
            <h1 className="text-2xl font-bold">Analytics Dashboard</h1>
            <p className="text-sm text-muted-foreground mt-0.5">
              Real-time churn intelligence — Last updated just now
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleRefresh}
              className="gap-1.5"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? "animate-spin" : ""}`} />
              Refresh
            </Button>
            <Button variant="gradient" size="sm" className="gap-1.5">
              <Download className="w-3.5 h-3.5" />
              Export
            </Button>
          </div>
        </motion.div>

        {/* Stat Cards */}
        {loading ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {Array.from({ length: 6 }).map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-8">
            <div className="col-span-1">
              <StatCard
                title="Total Customers"
                value={dashboardStats.totalCustomers}
                icon={Users}
                iconColor="text-violet-400"
                change={5.2}
                changeLabel="vs last month"
                delay={0}
              />
            </div>
            <div className="col-span-1">
              <StatCard
                title="Churn Rate"
                value={dashboardStats.churnRate}
                suffix="%"
                decimals={1}
                icon={TrendingDown}
                iconColor="text-red-400"
                change={-1.3}
                changeLabel="vs last month"
                delay={0.05}
              />
            </div>
            <div className="col-span-1">
              <StatCard
                title="Revenue Impact"
                value={dashboardStats.revenueImpact / 1000000}
                prefix="$"
                suffix="M"
                decimals={2}
                icon={DollarSign}
                iconColor="text-blue-400"
                change={8.1}
                changeLabel="vs last month"
                delay={0.1}
              />
            </div>
            <div className="col-span-1">
              <StatCard
                title="Retention Rate"
                value={dashboardStats.retentionRate}
                suffix="%"
                decimals={1}
                icon={ShieldCheck}
                iconColor="text-green-400"
                change={1.3}
                changeLabel="vs last month"
                delay={0.15}
              />
            </div>
            <div className="col-span-1">
              <StatCard
                title="At-Risk Customers"
                value={dashboardStats.atRiskCustomers}
                icon={AlertTriangle}
                iconColor="text-amber-400"
                change={-4.2}
                changeLabel="vs last month"
                delay={0.2}
              />
            </div>
            <div className="col-span-1">
              <StatCard
                title="New Customers"
                value={dashboardStats.newCustomers}
                icon={UserPlus}
                iconColor="text-cyan-400"
                change={12.5}
                changeLabel="vs last month"
                delay={0.25}
              />
            </div>
          </div>
        )}

        {/* Charts Row 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-5">
          {/* Churn Trend */}
          {loading ? (
            <div className="lg:col-span-2">
              <SkeletonChart />
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="lg:col-span-2 gradient-border rounded-xl"
            >
              <div className="glass rounded-xl p-5">
                <div className="flex items-center justify-between mb-5">
                  <div>
                    <h3 className="font-semibold text-sm">Churn Trend Analysis</h3>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      Actual vs AI-predicted churn rate
                    </p>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <div className="flex items-center gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-violet-500" />
                      Actual
                    </div>
                    <div className="flex items-center gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-blue-400" />
                      Predicted
                    </div>
                  </div>
                </div>
                <ResponsiveContainer width="100%" height={220}>
                  <AreaChart data={churnTrendData}>
                    <defs>
                      <linearGradient id="churnGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="predictGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2} />
                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                    <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#6b7280" }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 11, fill: "#6b7280" }} axisLine={false} tickLine={false} tickFormatter={(v) => `${v}%`} />
                    <Tooltip content={<CustomTooltip />} />
                    <Area type="monotone" dataKey="churn" name="Actual churn" stroke="#8b5cf6" strokeWidth={2} fill="url(#churnGrad)" dot={false} />
                    <Area type="monotone" dataKey="predicted" name="Predicted churn" stroke="#3b82f6" strokeWidth={2} strokeDasharray="4 4" fill="url(#predictGrad)" dot={false} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </motion.div>
          )}

          {/* Customer Segments */}
          {loading ? (
            <SkeletonChart />
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              className="gradient-border rounded-xl"
            >
              <div className="glass rounded-xl p-5">
                <div className="mb-5">
                  <h3 className="font-semibold text-sm">Customer Segments</h3>
                  <p className="text-xs text-muted-foreground mt-0.5">Distribution by loyalty tier</p>
                </div>
                <ResponsiveContainer width="100%" height={160}>
                  <PieChart>
                    <Pie
                      data={segmentData}
                      cx="50%"
                      cy="50%"
                      innerRadius={45}
                      outerRadius={70}
                      paddingAngle={3}
                      dataKey="value"
                    >
                      {segmentData.map((entry, index) => (
                        <Cell key={index} fill={SEGMENT_COLORS[index]} />
                      ))}
                    </Pie>
                    <Tooltip
                      formatter={(value: number) => [`${value}%`, ""]}
                      contentStyle={{
                        background: "rgba(10,10,20,0.9)",
                        border: "1px solid rgba(255,255,255,0.08)",
                        borderRadius: "8px",
                        fontSize: "12px",
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
                <div className="space-y-2 mt-2">
                  {segmentData.map((seg, i) => (
                    <div key={seg.name} className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full" style={{ background: SEGMENT_COLORS[i] }} />
                        <span className="text-muted-foreground">{seg.name}</span>
                      </div>
                      <span className="font-medium">{seg.value}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </div>

        {/* Charts Row 2 */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Revenue Chart */}
          {loading ? (
            <div className="lg:col-span-2">
              <SkeletonChart />
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="lg:col-span-2 gradient-border rounded-xl"
            >
              <div className="glass rounded-xl p-5">
                <div className="flex items-center justify-between mb-5">
                  <div>
                    <h3 className="font-semibold text-sm">Revenue Intelligence</h3>
                    <p className="text-xs text-muted-foreground mt-0.5">Monthly revenue, lost & recovered</p>
                  </div>
                </div>
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={revenueData} barGap={2}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                    <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#6b7280" }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 11, fill: "#6b7280" }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${(v / 1000000).toFixed(1)}M`} />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend
                      wrapperStyle={{ fontSize: "11px", paddingTop: "12px" }}
                      formatter={(value) => <span style={{ color: "#9ca3af" }}>{value}</span>}
                    />
                    <Bar dataKey="revenue" name="Revenue" fill="#8b5cf6" radius={[3, 3, 0, 0]} opacity={0.8} />
                    <Bar dataKey="lost" name="Lost" fill="#ef4444" radius={[3, 3, 0, 0]} opacity={0.7} />
                    <Bar dataKey="recovered" name="Recovered" fill="#10b981" radius={[3, 3, 0, 0]} opacity={0.8} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </motion.div>
          )}

          {/* Risk Distribution */}
          {loading ? (
            <SkeletonChart />
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45 }}
              className="gradient-border rounded-xl"
            >
              <div className="glass rounded-xl p-5">
                <div className="mb-5">
                  <h3 className="font-semibold text-sm">Risk Distribution</h3>
                  <p className="text-xs text-muted-foreground mt-0.5">Customers by churn probability</p>
                </div>
                <div className="space-y-3">
                  {riskDistributionData.map((item, i) => {
                    const colors = ["#10b981", "#3b82f6", "#f59e0b", "#f97316", "#ef4444"];
                    const total = riskDistributionData.reduce((s, d) => s + d.count, 0);
                    const pct = ((item.count / total) * 100).toFixed(1);
                    return (
                      <div key={item.range}>
                        <div className="flex items-center justify-between text-xs mb-1.5">
                          <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full" style={{ background: colors[i] }} />
                            <span className="text-muted-foreground">{item.label}</span>
                            <span className="text-muted-foreground/60">{item.range}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="font-medium">{item.count.toLocaleString()}</span>
                            <span className="text-muted-foreground">({pct}%)</span>
                          </div>
                        </div>
                        <div className="h-1.5 bg-white/[0.05] rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${pct}%` }}
                            transition={{ duration: 1, delay: 0.5 + i * 0.1 }}
                            className="h-full rounded-full"
                            style={{ background: colors[i] }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-5 pt-4 border-t border-white/[0.06]">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Total analyzed</span>
                    <span className="font-semibold">
                      {riskDistributionData.reduce((s, d) => s + d.count, 0).toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
