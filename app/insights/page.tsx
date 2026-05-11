"use client";

import { motion } from "framer-motion";
import {
  Brain,
  AlertTriangle,
  TrendingUp,
  Shield,
  Target,
  Calendar,
  Sparkles,
  ArrowRight,
  CheckCircle,
  BarChart2,
  Zap,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  Radar,
  Cell,
} from "recharts";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { featureImportance, shapData, aiInsights, retentionStrategies } from "@/data/mockData";

const insightIcons: Record<string, React.ElementType> = {
  alert: AlertTriangle,
  brain: Brain,
  trending: TrendingUp,
  shield: Shield,
  target: Target,
  calendar: Calendar,
};

const insightColors: Record<string, { bg: string; border: string; text: string; icon: string }> = {
  red: { bg: "bg-red-500/8", border: "border-red-500/20", text: "text-red-400", icon: "bg-red-500/15" },
  purple: { bg: "bg-violet-500/8", border: "border-violet-500/20", text: "text-violet-400", icon: "bg-violet-500/15" },
  yellow: { bg: "bg-yellow-500/8", border: "border-yellow-500/20", text: "text-yellow-400", icon: "bg-yellow-500/15" },
  blue: { bg: "bg-blue-500/8", border: "border-blue-500/20", text: "text-blue-400", icon: "bg-blue-500/15" },
  green: { bg: "bg-green-500/8", border: "border-green-500/20", text: "text-green-400", icon: "bg-green-500/15" },
  indigo: { bg: "bg-indigo-500/8", border: "border-indigo-500/20", text: "text-indigo-400", icon: "bg-indigo-500/15" },
};

const impactColors: Record<string, string> = {
  Critical: "bg-red-500/10 text-red-400 border-red-500/20",
  High: "bg-orange-500/10 text-orange-400 border-orange-500/20",
  Medium: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
};

const radarData = [
  { subject: "Recency", A: 85, fullMark: 100 },
  { subject: "Frequency", A: 62, fullMark: 100 },
  { subject: "Monetary", A: 74, fullMark: 100 },
  { subject: "Satisfaction", A: 45, fullMark: 100 },
  { subject: "Engagement", A: 58, fullMark: 100 },
  { subject: "Support", A: 38, fullMark: 100 },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass rounded-lg border border-white/[0.08] p-3 shadow-xl text-xs">
        <p className="font-medium mb-1">{label}</p>
        {payload.map((entry: any, i: number) => (
          <div key={i} className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full" style={{ background: entry.fill || entry.color }} />
            <span className="text-muted-foreground">{entry.name}:</span>
            <span className="font-medium">{typeof entry.value === "number" ? entry.value.toFixed(3) : entry.value}</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export default function InsightsPage() {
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
            <div className="flex items-center gap-2 mb-1">
              <div className="w-6 h-6 rounded-md bg-gradient-to-br from-violet-500 to-blue-600 flex items-center justify-center">
                <Brain className="w-3.5 h-3.5 text-white" />
              </div>
              <span className="text-xs text-violet-400 font-medium">AI-Powered Analysis</span>
            </div>
            <h1 className="text-2xl font-bold">AI Insights</h1>
            <p className="text-sm text-muted-foreground mt-0.5">
              Deep learning insights from 48K+ customer behavioral patterns
            </p>
          </div>
          <Button variant="gradient" size="sm" className="gap-1.5 self-start">
            <Sparkles className="w-3.5 h-3.5" />
            Generate Report
          </Button>
        </motion.div>

        {/* AI Insight Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4 flex items-center gap-2">
            <Zap className="w-4 h-4 text-violet-400" />
            Live AI Alerts
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {aiInsights.map((insight, i) => {
              const Icon = insightIcons[insight.icon] || Brain;
              const colors = insightColors[insight.color];
              return (
                <motion.div
                  key={insight.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.07 }}
                  whileHover={{ y: -3, transition: { duration: 0.2 } }}
                  className={`rounded-xl border ${colors.border} ${colors.bg} p-5 cursor-pointer group`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className={`w-9 h-9 rounded-xl ${colors.icon} flex items-center justify-center`}>
                      <Icon className={`w-4.5 h-4.5 ${colors.text}`} />
                    </div>
                    <span className={`text-xs px-2 py-0.5 rounded-full border ${impactColors[insight.impact] || "bg-gray-500/10 text-gray-400 border-gray-500/20"}`}>
                      {insight.impact}
                    </span>
                  </div>
                  <h3 className="font-semibold text-sm mb-1.5">{insight.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed mb-3">
                    {insight.description}
                  </p>
                  <button className={`flex items-center gap-1.5 text-xs font-medium ${colors.text} group-hover:gap-2.5 transition-all`}>
                    {insight.action}
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-5">
          {/* Feature Importance */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="gradient-border rounded-xl"
          >
            <div className="glass rounded-xl p-5">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <h3 className="font-semibold text-sm flex items-center gap-2">
                    <BarChart2 className="w-4 h-4 text-violet-400" />
                    Feature Importance
                  </h3>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Top predictors of customer churn
                  </p>
                </div>
              </div>
              <ResponsiveContainer width="100%" height={240}>
                <BarChart
                  data={featureImportance}
                  layout="vertical"
                  margin={{ left: 0, right: 20 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" horizontal={false} />
                  <XAxis
                    type="number"
                    tick={{ fontSize: 10, fill: "#6b7280" }}
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={(v) => v.toFixed(2)}
                  />
                  <YAxis
                    type="category"
                    dataKey="feature"
                    tick={{ fontSize: 10, fill: "#9ca3af" }}
                    axisLine={false}
                    tickLine={false}
                    width={160}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="importance" name="Importance" radius={[0, 4, 4, 0]}>
                    {featureImportance.map((entry, index) => (
                      <Cell
                        key={index}
                        fill={entry.direction === "negative" ? "#ef4444" : "#8b5cf6"}
                        opacity={0.8}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
              <div className="flex items-center gap-4 mt-3 text-xs text-muted-foreground">
                <div className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-sm bg-violet-500" />
                  Positive (reduces churn)
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-sm bg-red-500" />
                  Negative (increases churn)
                </div>
              </div>
            </div>
          </motion.div>

          {/* SHAP-style chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="gradient-border rounded-xl"
          >
            <div className="glass rounded-xl p-5">
              <div className="mb-5">
                <h3 className="font-semibold text-sm flex items-center gap-2">
                  <Brain className="w-4 h-4 text-blue-400" />
                  SHAP Value Analysis
                </h3>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Feature impact direction and magnitude
                </p>
              </div>
              <div className="space-y-3">
                {shapData.map((item, i) => (
                  <motion.div
                    key={item.feature}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + i * 0.07 }}
                  >
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="text-muted-foreground w-36 truncate">{item.feature}</span>
                      <div className="flex items-center gap-2 text-muted-foreground/60">
                        <span className="text-red-400">{item.low.toFixed(2)}</span>
                        <span>/</span>
                        <span className="text-green-400">+{item.high.toFixed(2)}</span>
                      </div>
                    </div>
                    <div className="relative h-3 bg-white/[0.04] rounded-full overflow-hidden">
                      {/* Center line */}
                      <div className="absolute left-1/2 top-0 bottom-0 w-px bg-white/10" />
                      {/* Negative bar */}
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${Math.abs(item.low) * 100}%` }}
                        transition={{ duration: 0.8, delay: 0.5 + i * 0.07 }}
                        className="absolute right-1/2 top-0 bottom-0 bg-gradient-to-l from-red-500/60 to-red-500/20 rounded-l-full"
                      />
                      {/* Positive bar */}
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${item.high * 100}%` }}
                        transition={{ duration: 0.8, delay: 0.5 + i * 0.07 }}
                        className="absolute left-1/2 top-0 bottom-0 bg-gradient-to-r from-green-500/60 to-green-500/20 rounded-r-full"
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
              <div className="flex items-center justify-between mt-4 text-xs text-muted-foreground">
                <div className="flex items-center gap-1.5">
                  <div className="w-2.5 h-1.5 rounded-sm bg-red-500/60" />
                  Increases churn risk
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-2.5 h-1.5 rounded-sm bg-green-500/60" />
                  Reduces churn risk
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* Radar Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="gradient-border rounded-xl"
          >
            <div className="glass rounded-xl p-5">
              <div className="mb-4">
                <h3 className="font-semibold text-sm">Customer Health Radar</h3>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Average scores across key health dimensions
                </p>
              </div>
              <ResponsiveContainer width="100%" height={220}>
                <RadarChart data={radarData}>
                  <PolarGrid stroke="rgba(255,255,255,0.06)" />
                  <PolarAngleAxis
                    dataKey="subject"
                    tick={{ fontSize: 11, fill: "#9ca3af" }}
                  />
                  <Radar
                    name="Health Score"
                    dataKey="A"
                    stroke="#8b5cf6"
                    fill="#8b5cf6"
                    fillOpacity={0.15}
                    strokeWidth={2}
                  />
                  <Tooltip
                    contentStyle={{
                      background: "rgba(10,10,20,0.9)",
                      border: "1px solid rgba(255,255,255,0.08)",
                      borderRadius: "8px",
                      fontSize: "12px",
                    }}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Retention Strategies */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45 }}
            className="gradient-border rounded-xl"
          >
            <div className="glass rounded-xl p-5">
              <div className="mb-4">
                <h3 className="font-semibold text-sm flex items-center gap-2">
                  <Target className="w-4 h-4 text-green-400" />
                  Retention Strategy Effectiveness
                </h3>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Success rates from historical campaigns
                </p>
              </div>
              <div className="space-y-3">
                {retentionStrategies.map((strategy, i) => (
                  <motion.div
                    key={strategy.strategy}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + i * 0.07 }}
                  >
                    <div className="flex items-center justify-between text-xs mb-1.5">
                      <div className="flex items-center gap-2">
                        <CheckCircle className="w-3 h-3 text-green-400 shrink-0" />
                        <span className="text-muted-foreground">{strategy.strategy}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-muted-foreground/60">{strategy.cost}</span>
                        <span className="font-semibold text-green-400">{strategy.successRate}%</span>
                      </div>
                    </div>
                    <div className="h-1.5 bg-white/[0.05] rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${strategy.successRate}%` }}
                        transition={{ duration: 0.8, delay: 0.6 + i * 0.07 }}
                        className="h-full rounded-full bg-gradient-to-r from-green-600 to-emerald-400"
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
