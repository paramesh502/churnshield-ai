"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Filter,
  ChevronUp,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Users,
  AlertTriangle,
  TrendingUp,
  Star,
  Calendar,
  ShoppingCart,
  Download,
  Eye,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { customers } from "@/data/mockData";
import { getRiskBg } from "@/lib/utils";

type SortKey = "name" | "riskScore" | "satisfaction" | "purchaseFreq" | "cashback" | "tenure";
type SortDir = "asc" | "desc";

const RISK_FILTERS = ["All", "Critical", "High", "Medium", "Low"];
const PAGE_SIZE = 8;

export default function CustomersPage() {
  const [search, setSearch] = useState("");
  const [riskFilter, setRiskFilter] = useState("All");
  const [sortKey, setSortKey] = useState<SortKey>("riskScore");
  const [sortDir, setSortDir] = useState<SortDir>("desc");
  const [page, setPage] = useState(1);
  const [selectedCustomer, setSelectedCustomer] = useState<number | null>(null);

  const filtered = useMemo(() => {
    let data = [...customers];

    if (search) {
      const q = search.toLowerCase();
      data = data.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.email.toLowerCase().includes(q)
      );
    }

    if (riskFilter !== "All") {
      data = data.filter((c) => c.riskLevel === riskFilter);
    }

    data.sort((a, b) => {
      const aVal = a[sortKey];
      const bVal = b[sortKey];
      if (typeof aVal === "string" && typeof bVal === "string") {
        return sortDir === "asc"
          ? aVal.localeCompare(bVal)
          : bVal.localeCompare(aVal);
      }
      return sortDir === "asc"
        ? (aVal as number) - (bVal as number)
        : (bVal as number) - (aVal as number);
    });

    return data;
  }, [search, riskFilter, sortKey, sortDir]);

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir("desc");
    }
    setPage(1);
  };

  const SortIcon = ({ col }: { col: SortKey }) => {
    if (sortKey !== col) return <ChevronUp className="w-3 h-3 opacity-20" />;
    return sortDir === "asc" ? (
      <ChevronUp className="w-3 h-3 text-violet-400" />
    ) : (
      <ChevronDown className="w-3 h-3 text-violet-400" />
    );
  };

  const getRiskVariant = (risk: string) => {
    switch (risk.toLowerCase()) {
      case "critical": return "critical";
      case "high": return "high";
      case "medium": return "medium";
      case "low": return "low";
      default: return "default";
    }
  };

  const stats = {
    total: customers.length,
    critical: customers.filter((c) => c.riskLevel === "Critical").length,
    high: customers.filter((c) => c.riskLevel === "High").length,
    avgSatisfaction: (customers.reduce((s, c) => s + c.satisfaction, 0) / customers.length).toFixed(1),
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
            <h1 className="text-2xl font-bold">Customer Analytics</h1>
            <p className="text-sm text-muted-foreground mt-0.5">
              Monitor and analyze customer churn risk profiles
            </p>
          </div>
          <Button variant="gradient" size="sm" className="gap-1.5 self-start">
            <Download className="w-3.5 h-3.5" />
            Export CSV
          </Button>
        </motion.div>

        {/* Quick Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6"
        >
          {[
            { label: "Total Customers", value: stats.total, icon: Users, color: "text-violet-400" },
            { label: "Critical Risk", value: stats.critical, icon: AlertTriangle, color: "text-red-400" },
            { label: "High Risk", value: stats.high, icon: TrendingUp, color: "text-orange-400" },
            { label: "Avg Satisfaction", value: stats.avgSatisfaction, icon: Star, color: "text-amber-400" },
          ].map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 + i * 0.05 }}
                className="glass rounded-xl border border-white/[0.06] p-4"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">{s.label}</p>
                    <p className="text-xl font-bold">{s.value}</p>
                  </div>
                  <Icon className={`w-5 h-5 ${s.color}`} />
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass rounded-xl border border-white/[0.06] p-4 mb-5"
        >
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search by name or email..."
                value={search}
                onChange={(e) => { setSearch(e.target.value); setPage(1); }}
                className="pl-9"
              />
            </div>
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-muted-foreground shrink-0" />
              <div className="flex gap-1.5 flex-wrap">
                {RISK_FILTERS.map((f) => (
                  <button
                    key={f}
                    onClick={() => { setRiskFilter(f); setPage(1); }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 ${
                      riskFilter === f
                        ? "bg-violet-500/20 text-violet-300 border border-violet-500/30"
                        : "text-muted-foreground hover:text-foreground hover:bg-white/[0.05] border border-transparent"
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="gradient-border rounded-xl overflow-hidden"
        >
          <div className="glass rounded-xl overflow-hidden">
            {/* Table Header */}
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/[0.06] bg-white/[0.02]">
                    <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground">
                      <button
                        onClick={() => handleSort("name")}
                        className="flex items-center gap-1 hover:text-foreground transition-colors"
                      >
                        Customer <SortIcon col="name" />
                      </button>
                    </th>
                    <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground">
                      <button
                        onClick={() => handleSort("riskScore")}
                        className="flex items-center gap-1 hover:text-foreground transition-colors"
                      >
                        Risk Level <SortIcon col="riskScore" />
                      </button>
                    </th>
                    <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground">
                      <button
                        onClick={() => handleSort("satisfaction")}
                        className="flex items-center gap-1 hover:text-foreground transition-colors"
                      >
                        <Star className="w-3 h-3" /> Satisfaction <SortIcon col="satisfaction" />
                      </button>
                    </th>
                    <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground">
                      <button
                        onClick={() => handleSort("purchaseFreq")}
                        className="flex items-center gap-1 hover:text-foreground transition-colors"
                      >
                        <ShoppingCart className="w-3 h-3" /> Freq/mo <SortIcon col="purchaseFreq" />
                      </button>
                    </th>
                    <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground">
                      <button
                        onClick={() => handleSort("cashback")}
                        className="flex items-center gap-1 hover:text-foreground transition-colors"
                      >
                        Cashback <SortIcon col="cashback" />
                      </button>
                    </th>
                    <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground">
                      <button
                        onClick={() => handleSort("tenure")}
                        className="flex items-center gap-1 hover:text-foreground transition-colors"
                      >
                        <Calendar className="w-3 h-3" /> Tenure <SortIcon col="tenure" />
                      </button>
                    </th>
                    <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground">
                      Last Active
                    </th>
                    <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <AnimatePresence mode="wait">
                    {paginated.map((customer, i) => (
                      <motion.tr
                        key={customer.id}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2, delay: i * 0.03 }}
                        className="border-b border-white/[0.04] hover:bg-white/[0.02] transition-colors group"
                      >
                        <td className="px-4 py-3.5">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500/30 to-blue-500/30 border border-white/[0.08] flex items-center justify-center text-xs font-semibold text-violet-300">
                              {customer.name.split(" ").map((n) => n[0]).join("")}
                            </div>
                            <div>
                              <div className="text-sm font-medium">{customer.name}</div>
                              <div className="text-xs text-muted-foreground">{customer.email}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3.5">
                          <div className="flex items-center gap-2">
                            <Badge variant={getRiskVariant(customer.riskLevel) as any}>
                              {customer.riskLevel}
                            </Badge>
                            <span className="text-xs text-muted-foreground">{customer.riskScore}%</span>
                          </div>
                        </td>
                        <td className="px-4 py-3.5">
                          <div className="flex items-center gap-1.5">
                            <div className="flex gap-0.5">
                              {Array.from({ length: 5 }).map((_, j) => (
                                <div
                                  key={j}
                                  className={`w-1.5 h-1.5 rounded-full ${
                                    j < Math.round(customer.satisfaction)
                                      ? "bg-amber-400"
                                      : "bg-white/10"
                                  }`}
                                />
                              ))}
                            </div>
                            <span className="text-xs font-medium">{customer.satisfaction.toFixed(1)}</span>
                          </div>
                        </td>
                        <td className="px-4 py-3.5">
                          <span className="text-sm">{customer.purchaseFreq.toFixed(1)}</span>
                        </td>
                        <td className="px-4 py-3.5">
                          <span className="text-sm font-medium text-green-400">
                            ${customer.cashback.toFixed(0)}
                          </span>
                        </td>
                        <td className="px-4 py-3.5">
                          <span className="text-sm">{customer.tenure} mo</span>
                        </td>
                        <td className="px-4 py-3.5">
                          <span className="text-xs text-muted-foreground">{customer.lastActive}</span>
                        </td>
                        <td className="px-4 py-3.5">
                          <button
                            onClick={() => setSelectedCustomer(selectedCustomer === customer.id ? null : customer.id)}
                            className="opacity-0 group-hover:opacity-100 transition-opacity p-1.5 rounded-lg hover:bg-violet-500/10 text-violet-400"
                          >
                            <Eye className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </motion.tr>
                    ))}
                  </AnimatePresence>
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-between px-4 py-3 border-t border-white/[0.06]">
              <p className="text-xs text-muted-foreground">
                Showing {(page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, filtered.length)} of {filtered.length} customers
              </p>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="p-1.5 rounded-lg hover:bg-white/[0.05] disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                {Array.from({ length: totalPages }).map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setPage(i + 1)}
                    className={`w-7 h-7 rounded-lg text-xs font-medium transition-all ${
                      page === i + 1
                        ? "bg-violet-500/20 text-violet-300 border border-violet-500/30"
                        : "hover:bg-white/[0.05] text-muted-foreground"
                    }`}
                  >
                    {i + 1}
                  </button>
                ))}
                <button
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                  className="p-1.5 rounded-lg hover:bg-white/[0.05] disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
