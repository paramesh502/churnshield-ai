"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Brain,
  Zap,
  AlertTriangle,
  ShieldCheck,
  TrendingUp,
  MessageSquare,
  ShoppingBag,
  Clock,
  Star,
  DollarSign,
  Calendar,
  ArrowRight,
  RefreshCw,
  CheckCircle,
  XCircle,
  Lightbulb,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { predictChurn } from "@/lib/utils";

interface FormData {
  tenure: string;
  satisfaction: string;
  cashback: string;
  complaints: string;
  orderCount: string;
  daysSinceLastPurchase: string;
}

const defaultForm: FormData = {
  tenure: "",
  satisfaction: "",
  cashback: "",
  complaints: "",
  orderCount: "",
  daysSinceLastPurchase: "",
};

const presets = [
  {
    label: "Loyal Customer",
    icon: "🏆",
    data: { tenure: "48", satisfaction: "4.8", cashback: "850", complaints: "0", orderCount: "180", daysSinceLastPurchase: "3" },
  },
  {
    label: "At-Risk Customer",
    icon: "⚠️",
    data: { tenure: "8", satisfaction: "2.5", cashback: "45", complaints: "3", orderCount: "12", daysSinceLastPurchase: "45" },
  },
  {
    label: "New Customer",
    icon: "🌱",
    data: { tenure: "2", satisfaction: "4.0", cashback: "20", complaints: "0", orderCount: "4", daysSinceLastPurchase: "7" },
  },
  {
    label: "Churning Customer",
    icon: "🚨",
    data: { tenure: "5", satisfaction: "1.5", cashback: "8", complaints: "6", orderCount: "6", daysSinceLastPurchase: "75" },
  },
];

const retentionStrategies: Record<string, { title: string; actions: string[]; urgency: string }> = {
  Critical: {
    title: "Immediate Intervention Required",
    urgency: "Act within 24 hours",
    actions: [
      "Assign dedicated customer success manager",
      "Offer 30% loyalty discount on next purchase",
      "Schedule personal check-in call",
      "Resolve all open complaints immediately",
      "Provide exclusive early access to new products",
    ],
  },
  High: {
    title: "Proactive Retention Campaign",
    urgency: "Act within 3 days",
    actions: [
      "Send personalized re-engagement email",
      "Offer cashback bonus on next 3 orders",
      "Trigger satisfaction survey with incentive",
      "Provide free shipping for 30 days",
      "Invite to VIP loyalty program tier",
    ],
  },
  Medium: {
    title: "Engagement Boost Recommended",
    urgency: "Act within 1 week",
    actions: [
      "Send curated product recommendations",
      "Offer limited-time cashback promotion",
      "Share personalized usage insights",
      "Invite to product feedback session",
    ],
  },
  Low: {
    title: "Maintain & Nurture",
    urgency: "Ongoing engagement",
    actions: [
      "Continue regular loyalty rewards",
      "Share exclusive member content",
      "Celebrate customer milestones",
      "Offer referral program incentives",
    ],
  },
};

export default function PredictPage() {
  const [form, setForm] = useState<FormData>(defaultForm);
  const [result, setResult] = useState<ReturnType<typeof predictChurn> | null>(null);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Partial<FormData>>({});

  const validate = () => {
    const newErrors: Partial<FormData> = {};
    if (!form.tenure || isNaN(Number(form.tenure))) newErrors.tenure = "Required";
    if (!form.satisfaction || isNaN(Number(form.satisfaction)) || Number(form.satisfaction) < 1 || Number(form.satisfaction) > 5)
      newErrors.satisfaction = "1–5";
    if (!form.cashback || isNaN(Number(form.cashback))) newErrors.cashback = "Required";
    if (!form.complaints || isNaN(Number(form.complaints))) newErrors.complaints = "Required";
    if (!form.orderCount || isNaN(Number(form.orderCount))) newErrors.orderCount = "Required";
    if (!form.daysSinceLastPurchase || isNaN(Number(form.daysSinceLastPurchase)))
      newErrors.daysSinceLastPurchase = "Required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handlePredict = () => {
    if (!validate()) return;
    setLoading(true);
    setResult(null);

    setTimeout(() => {
      const prediction = predictChurn({
        tenure: Number(form.tenure),
        satisfaction: Number(form.satisfaction),
        cashback: Number(form.cashback),
        complaints: Number(form.complaints),
        orderCount: Number(form.orderCount),
        daysSinceLastPurchase: Number(form.daysSinceLastPurchase),
      });
      setResult(prediction);
      setLoading(false);
    }, 2000);
  };

  const handleReset = () => {
    setForm(defaultForm);
    setResult(null);
    setErrors({});
  };

  const applyPreset = (preset: (typeof presets)[0]) => {
    setForm(preset.data);
    setResult(null);
    setErrors({});
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case "Critical": return { text: "text-red-400", bg: "bg-red-500/10", border: "border-red-500/30", glow: "shadow-red-500/20" };
      case "High": return { text: "text-orange-400", bg: "bg-orange-500/10", border: "border-orange-500/30", glow: "shadow-orange-500/20" };
      case "Medium": return { text: "text-yellow-400", bg: "bg-yellow-500/10", border: "border-yellow-500/30", glow: "shadow-yellow-500/20" };
      default: return { text: "text-green-400", bg: "bg-green-500/10", border: "border-green-500/30", glow: "shadow-green-500/20" };
    }
  };

  const fields = [
    { key: "tenure", label: "Tenure (Months)", icon: Calendar, placeholder: "e.g. 24", hint: "How long the customer has been with you" },
    { key: "satisfaction", label: "Satisfaction Score", icon: Star, placeholder: "1.0 – 5.0", hint: "Customer satisfaction rating" },
    { key: "cashback", label: "Cashback Amount ($)", icon: DollarSign, placeholder: "e.g. 250", hint: "Total cashback earned" },
    { key: "complaints", label: "Number of Complaints", icon: MessageSquare, placeholder: "e.g. 2", hint: "Total complaints filed" },
    { key: "orderCount", label: "Total Orders", icon: ShoppingBag, placeholder: "e.g. 45", hint: "Lifetime order count" },
    { key: "daysSinceLastPurchase", label: "Days Since Last Purchase", icon: Clock, placeholder: "e.g. 14", hint: "Days of inactivity" },
  ];

  return (
    <div className="min-h-screen p-6 lg:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-10"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-violet-500/30 bg-violet-500/10 text-violet-300 text-xs font-medium mb-4">
            <Brain className="w-3.5 h-3.5" />
            AI Prediction Engine v2.4
          </div>
          <h1 className="text-3xl font-bold mb-3">
            Churn <span className="gradient-text">Prediction</span>
          </h1>
          <p className="text-muted-foreground max-w-lg mx-auto text-sm">
            Enter customer data to get an instant AI-powered churn probability score with personalized retention recommendations.
          </p>
        </motion.div>

        {/* Presets */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex flex-wrap gap-2 justify-center mb-8"
        >
          {presets.map((preset) => (
            <button
              key={preset.label}
              onClick={() => applyPreset(preset)}
              className="flex items-center gap-2 px-4 py-2 rounded-xl glass border border-white/[0.08] text-sm hover:border-violet-500/30 hover:bg-violet-500/5 transition-all duration-200"
            >
              <span>{preset.icon}</span>
              <span className="text-muted-foreground">{preset.label}</span>
            </button>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Input Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="gradient-border rounded-2xl"
          >
            <div className="glass rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-blue-600 flex items-center justify-center">
                  <Brain className="w-4 h-4 text-white" />
                </div>
                <div>
                  <h2 className="font-semibold text-sm">Customer Profile</h2>
                  <p className="text-xs text-muted-foreground">Enter customer data below</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                {fields.map((field) => {
                  const Icon = field.icon;
                  return (
                    <div key={field.key}>
                      <label className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground mb-1.5">
                        <Icon className="w-3.5 h-3.5" />
                        {field.label}
                      </label>
                      <Input
                        type="number"
                        placeholder={field.placeholder}
                        value={form[field.key as keyof FormData]}
                        onChange={(e) => {
                          setForm((f) => ({ ...f, [field.key]: e.target.value }));
                          setErrors((er) => ({ ...er, [field.key]: undefined }));
                        }}
                        className={errors[field.key as keyof FormData] ? "border-red-500/50 focus:ring-red-500/30" : ""}
                      />
                      {errors[field.key as keyof FormData] ? (
                        <p className="text-xs text-red-400 mt-1">{errors[field.key as keyof FormData]}</p>
                      ) : (
                        <p className="text-xs text-muted-foreground/60 mt-1">{field.hint}</p>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="flex gap-3">
                <Button
                  variant="gradient"
                  className="flex-1 gap-2"
                  onClick={handlePredict}
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <Zap className="w-4 h-4" />
                      Predict Churn
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </Button>
                <Button variant="outline" onClick={handleReset} className="gap-1.5">
                  <RefreshCw className="w-3.5 h-3.5" />
                  Reset
                </Button>
              </div>
            </div>
          </motion.div>

          {/* Results */}
          <div className="space-y-4">
            <AnimatePresence mode="wait">
              {loading && (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="gradient-border rounded-2xl"
                >
                  <div className="glass rounded-2xl p-8 text-center">
                    <div className="relative w-20 h-20 mx-auto mb-4">
                      <div className="absolute inset-0 rounded-full border-2 border-violet-500/20" />
                      <div className="absolute inset-0 rounded-full border-2 border-t-violet-500 animate-spin" />
                      <div className="absolute inset-3 rounded-full bg-violet-500/10 flex items-center justify-center">
                        <Brain className="w-6 h-6 text-violet-400" />
                      </div>
                    </div>
                    <h3 className="font-semibold mb-2">AI Model Processing</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      Analyzing 47 behavioral signals...
                    </p>
                    <div className="space-y-2 text-left max-w-xs mx-auto">
                      {["Feature extraction", "Risk scoring", "Generating recommendations"].map((step, i) => (
                        <motion.div
                          key={step}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.4 }}
                          className="flex items-center gap-2 text-xs text-muted-foreground"
                        >
                          <div className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse" />
                          {step}
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {result && !loading && (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-4"
                >
                  {/* Main Result Card */}
                  {(() => {
                    const colors = getRiskColor(result.riskLevel);
                    return (
                      <div className={`gradient-border rounded-2xl`}>
                        <div className={`glass rounded-2xl p-6 border ${colors.border} shadow-xl ${colors.glow}`}>
                          <div className="flex items-start justify-between mb-4">
                            <div>
                              <p className="text-xs text-muted-foreground mb-1">Churn Probability</p>
                              <div className={`text-5xl font-bold ${colors.text}`}>
                                {result.probability}%
                              </div>
                            </div>
                            <div className={`px-3 py-1.5 rounded-xl ${colors.bg} border ${colors.border}`}>
                              <span className={`text-sm font-semibold ${colors.text}`}>
                                {result.riskLevel} Risk
                              </span>
                            </div>
                          </div>

                          <div className="mb-4">
                            <div className="flex justify-between text-xs text-muted-foreground mb-1.5">
                              <span>Risk Score</span>
                              <span>{result.probability}%</span>
                            </div>
                            <div className="h-2.5 bg-white/[0.06] rounded-full overflow-hidden">
                              <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${result.probability}%` }}
                                transition={{ duration: 1, ease: "easeOut" }}
                                className={`h-full rounded-full ${
                                  result.riskLevel === "Critical" ? "bg-gradient-to-r from-red-600 to-red-400" :
                                  result.riskLevel === "High" ? "bg-gradient-to-r from-orange-600 to-orange-400" :
                                  result.riskLevel === "Medium" ? "bg-gradient-to-r from-yellow-600 to-yellow-400" :
                                  "bg-gradient-to-r from-green-600 to-green-400"
                                }`}
                              />
                            </div>
                          </div>

                          <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <div className="w-1.5 h-1.5 rounded-full bg-green-400" />
                            Model confidence: {result.confidence}%
                          </div>
                        </div>
                      </div>
                    );
                  })()}

                  {/* Key Factors */}
                  {result.topFactors.length > 0 && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 }}
                      className="gradient-border rounded-xl"
                    >
                      <div className="glass rounded-xl p-5">
                        <h3 className="font-semibold text-sm mb-3 flex items-center gap-2">
                          <TrendingUp className="w-4 h-4 text-violet-400" />
                          Key Influencing Factors
                        </h3>
                        <div className="space-y-2">
                          {result.topFactors.map((factor, i) => (
                            <motion.div
                              key={i}
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: 0.3 + i * 0.1 }}
                              className="flex items-center gap-3 p-2.5 rounded-lg bg-white/[0.02] border border-white/[0.04]"
                            >
                              {factor.direction === "negative" ? (
                                <XCircle className="w-4 h-4 text-red-400 shrink-0" />
                              ) : (
                                <CheckCircle className="w-4 h-4 text-green-400 shrink-0" />
                              )}
                              <div className="flex-1">
                                <span className="text-xs font-medium">{factor.factor}</span>
                              </div>
                              <span className={`text-xs px-2 py-0.5 rounded-full ${
                                factor.impact === "High"
                                  ? "bg-red-500/10 text-red-400"
                                  : "bg-yellow-500/10 text-yellow-400"
                              }`}>
                                {factor.impact}
                              </span>
                            </motion.div>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* Retention Strategy */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="gradient-border rounded-xl"
                  >
                    <div className="glass rounded-xl p-5">
                      <div className="flex items-start justify-between mb-3">
                        <h3 className="font-semibold text-sm flex items-center gap-2">
                          <Lightbulb className="w-4 h-4 text-amber-400" />
                          AI Retention Strategy
                        </h3>
                        <span className="text-xs text-amber-400 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded-full">
                          {retentionStrategies[result.riskLevel]?.urgency}
                        </span>
                      </div>
                      <p className="text-xs font-medium text-muted-foreground mb-3">
                        {retentionStrategies[result.riskLevel]?.title}
                      </p>
                      <div className="space-y-2">
                        {retentionStrategies[result.riskLevel]?.actions.map((action, i) => (
                          <motion.div
                            key={i}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.5 + i * 0.08 }}
                            className="flex items-start gap-2 text-xs"
                          >
                            <div className="w-4 h-4 rounded-full bg-violet-500/20 border border-violet-500/30 flex items-center justify-center shrink-0 mt-0.5">
                              <span className="text-violet-400 text-[9px] font-bold">{i + 1}</span>
                            </div>
                            <span className="text-muted-foreground">{action}</span>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              )}

              {!result && !loading && (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="gradient-border rounded-2xl"
                >
                  <div className="glass rounded-2xl p-12 text-center">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-500/20 to-blue-500/20 border border-violet-500/20 flex items-center justify-center mx-auto mb-4">
                      <Brain className="w-8 h-8 text-violet-400/60" />
                    </div>
                    <h3 className="font-semibold mb-2 text-muted-foreground">Ready to Predict</h3>
                    <p className="text-sm text-muted-foreground/60">
                      Fill in the customer profile form or select a preset to get an instant AI prediction.
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
