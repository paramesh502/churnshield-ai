"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  Shield,
  Brain,
  TrendingUp,
  Users,
  Zap,
  ArrowRight,
  CheckCircle,
  BarChart3,
  Target,
  Sparkles,
  ChevronRight,
  Star,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import AnimatedCounter from "@/components/shared/AnimatedCounter";

const features = [
  {
    icon: Brain,
    title: "AI-Powered Predictions",
    description: "Advanced ML models trained on millions of customer interactions to predict churn with 94% accuracy.",
    color: "from-violet-500 to-purple-600",
    glow: "shadow-violet-500/20",
  },
  {
    icon: Target,
    title: "Real-Time Risk Scoring",
    description: "Every customer gets a dynamic risk score updated in real-time based on behavioral signals.",
    color: "from-blue-500 to-cyan-600",
    glow: "shadow-blue-500/20",
  },
  {
    icon: Zap,
    title: "Instant Interventions",
    description: "Automated retention workflows triggered the moment a customer enters the at-risk zone.",
    color: "from-amber-500 to-orange-600",
    glow: "shadow-amber-500/20",
  },
  {
    icon: BarChart3,
    title: "Revenue Intelligence",
    description: "Quantify the exact revenue impact of churn and measure ROI of every retention action.",
    color: "from-green-500 to-emerald-600",
    glow: "shadow-green-500/20",
  },
  {
    icon: Users,
    title: "Customer Segmentation",
    description: "Automatically segment customers by behavior, value, and risk for targeted campaigns.",
    color: "from-pink-500 to-rose-600",
    glow: "shadow-pink-500/20",
  },
  {
    icon: TrendingUp,
    title: "Predictive Analytics",
    description: "Forecast future churn trends and revenue impact up to 90 days in advance.",
    color: "from-indigo-500 to-violet-600",
    glow: "shadow-indigo-500/20",
  },
];

const stats = [
  { value: 94, suffix: "%", label: "Prediction Accuracy", decimals: 0 },
  { value: 2.8, suffix: "x", label: "Retention Improvement", decimals: 1 },
  { value: 48, prefix: "$", suffix: "M+", label: "Revenue Protected", decimals: 0 },
  { value: 500, suffix: "+", label: "Businesses Trust Us", decimals: 0 },
];

const testimonials = [
  {
    name: "Priya Sharma",
    role: "Head of Growth, ShopNow",
    text: "ChurnShield AI reduced our churn by 34% in the first quarter. The AI recommendations are incredibly actionable.",
    rating: 5,
  },
  {
    name: "Marcus Chen",
    role: "CTO, RetailEdge",
    text: "The prediction accuracy is unreal. We now intervene before customers even think about leaving.",
    rating: 5,
  },
  {
    name: "Aisha Patel",
    role: "VP Customer Success, Bazaar",
    text: "Best investment we made this year. The ROI was visible within 6 weeks of deployment.",
    rating: 5,
  },
];

export default function LandingPage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center pt-16">
        {/* Animated grid background */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(139,92,246,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(139,92,246,0.5) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />

        {/* Glow effects */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-violet-600/15 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute top-1/3 left-1/4 w-[300px] h-[300px] bg-blue-600/10 rounded-full blur-[80px] pointer-events-none" />

        <motion.div
          style={{ y: heroY, opacity: heroOpacity }}
          className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-violet-500/30 bg-violet-500/10 text-violet-300 text-sm font-medium mb-8"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Powered by Advanced Machine Learning
            <ChevronRight className="w-3.5 h-3.5" />
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-6 leading-[1.1]"
          >
            Stop Losing Customers
            <br />
            <span className="gradient-text">Before It Happens</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            ChurnShield AI predicts which customers are about to leave — with 94% accuracy —
            and automatically deploys personalized retention strategies to keep them.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
          >
            <Link href="/dashboard">
              <Button variant="gradient" size="lg" className="gap-2 text-base px-8 h-12 shadow-xl shadow-violet-500/20">
                <Zap className="w-4 h-4" />
                View Live Dashboard
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
            <Link href="/predict">
              <Button variant="glow" size="lg" className="gap-2 text-base px-8 h-12">
                <Brain className="w-4 h-4" />
                Try AI Prediction
              </Button>
            </Link>
          </motion.div>

          {/* Trust indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground"
          >
            {["No credit card required", "Setup in 5 minutes", "SOC 2 Compliant"].map((item) => (
              <div key={item} className="flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-green-400" />
                {item}
              </div>
            ))}
          </motion.div>

          {/* Floating Dashboard Preview */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-20 relative"
          >
            <div className="relative mx-auto max-w-4xl">
              {/* Glow behind dashboard */}
              <div className="absolute inset-0 bg-gradient-to-t from-violet-600/20 to-transparent rounded-2xl blur-2xl" />

              {/* Dashboard mockup */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="relative glass rounded-2xl border border-white/[0.08] overflow-hidden shadow-2xl shadow-black/40"
              >
                {/* Mockup header */}
                <div className="flex items-center gap-2 px-4 py-3 border-b border-white/[0.06] bg-white/[0.02]">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500/60" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
                    <div className="w-3 h-3 rounded-full bg-green-500/60" />
                  </div>
                  <div className="flex-1 flex justify-center">
                    <div className="px-4 py-1 rounded-md bg-white/[0.04] text-xs text-muted-foreground">
                      churnshield.ai/dashboard
                    </div>
                  </div>
                </div>

                {/* Mockup content */}
                <div className="p-6 bg-gradient-to-br from-[#0d0d1a] to-[#0a0a14]">
                  {/* Stats row */}
                  <div className="grid grid-cols-4 gap-3 mb-4">
                    {[
                      { label: "Total Customers", value: "48.2K", color: "violet" },
                      { label: "Churn Rate", value: "16.8%", color: "red" },
                      { label: "Revenue Impact", value: "$2.8M", color: "blue" },
                      { label: "Retention Rate", value: "83.2%", color: "green" },
                    ].map((stat) => (
                      <div key={stat.label} className="glass rounded-lg p-3">
                        <div className="text-xs text-muted-foreground mb-1">{stat.label}</div>
                        <div className={`text-lg font-bold text-${stat.color}-400`}>{stat.value}</div>
                      </div>
                    ))}
                  </div>

                  {/* Chart mockup */}
                  <div className="glass rounded-lg p-4 mb-3">
                    <div className="text-xs text-muted-foreground mb-3">Churn Trend — Last 12 Months</div>
                    <div className="flex items-end gap-1 h-20">
                      {[40, 55, 45, 65, 70, 60, 75, 68, 80, 72, 65, 68].map((h, i) => (
                        <div key={i} className="flex-1 flex flex-col justify-end">
                          <div
                            className="rounded-sm bg-gradient-to-t from-violet-600 to-violet-400 opacity-80"
                            style={{ height: `${h}%` }}
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Risk indicators */}
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { label: "Critical Risk", count: "2.7K", color: "red" },
                      { label: "High Risk", count: "5.8K", color: "orange" },
                      { label: "Medium Risk", count: "8.9K", color: "yellow" },
                    ].map((item) => (
                      <div key={item.label} className={`glass rounded-lg p-2.5 border border-${item.color}-500/20`}>
                        <div className={`text-xs text-${item.color}-400 mb-0.5`}>{item.label}</div>
                        <div className="text-sm font-semibold">{item.count}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="py-20 relative">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl font-bold gradient-text mb-2">
                  <AnimatedCounter
                    value={stat.value}
                    prefix={stat.prefix}
                    suffix={stat.suffix}
                    decimals={stat.decimals}
                  />
                </div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 relative">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-violet-500/20 bg-violet-500/5 text-violet-400 text-xs font-medium mb-4">
              <Sparkles className="w-3 h-3" />
              Everything you need
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Built for modern{" "}
              <span className="gradient-text">e-commerce teams</span>
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              From prediction to action — ChurnShield AI gives you the complete toolkit to understand, predict, and prevent customer churn.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((feature, i) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  whileHover={{ y: -4, transition: { duration: 0.2 } }}
                  className="gradient-border rounded-xl group cursor-pointer"
                >
                  <div className="glass rounded-xl p-6 h-full">
                    <div
                      className={`w-11 h-11 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 shadow-lg ${feature.glow} group-hover:scale-110 transition-transform duration-200`}
                    >
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="font-semibold text-base mb-2">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 relative">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold mb-3">
              Trusted by <span className="gradient-text">growth teams</span>
            </h2>
            <p className="text-muted-foreground">See what our customers are saying</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="gradient-border rounded-xl"
              >
                <div className="glass rounded-xl p-6">
                  <div className="flex gap-0.5 mb-4">
                    {Array.from({ length: t.rating }).map((_, j) => (
                      <Star key={j} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                    &ldquo;{t.text}&rdquo;
                  </p>
                  <div>
                    <div className="font-medium text-sm">{t.name}</div>
                    <div className="text-xs text-muted-foreground">{t.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-violet-600/20 via-blue-600/20 to-violet-600/20 rounded-3xl blur-2xl" />
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative glass rounded-3xl border border-violet-500/20 p-12"
            >
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-500 to-blue-600 flex items-center justify-center mx-auto mb-6 shadow-xl shadow-violet-500/30">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                Ready to shield your revenue?
              </h2>
              <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
                Join 500+ e-commerce businesses using ChurnShield AI to protect their customer base and grow revenue.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link href="/dashboard">
                  <Button variant="gradient" size="lg" className="gap-2 px-8 h-12 shadow-xl shadow-violet-500/20">
                    <LayoutDashboard className="w-4 h-4" />
                    Explore Dashboard
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
                <Link href="/predict">
                  <Button variant="outline" size="lg" className="gap-2 px-8 h-12">
                    <Brain className="w-4 h-4" />
                    Try Prediction
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/[0.06] py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-md bg-gradient-to-br from-violet-500 to-blue-600 flex items-center justify-center">
                <Shield className="w-3 h-3 text-white" />
              </div>
              <span className="font-semibold text-sm gradient-text">ChurnShield AI</span>
            </div>
            <p className="text-xs text-muted-foreground">
              © 2025 ChurnShield AI. Built for the future of e-commerce.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function LayoutDashboard({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect width="7" height="9" x="3" y="3" rx="1" />
      <rect width="7" height="5" x="14" y="3" rx="1" />
      <rect width="7" height="9" x="14" y="12" rx="1" />
      <rect width="7" height="5" x="3" y="16" rx="1" />
    </svg>
  );
}
