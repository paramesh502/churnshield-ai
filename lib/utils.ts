import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(value: number): string {
  if (value >= 1000000) {
    return `$${(value / 1000000).toFixed(1)}M`;
  }
  if (value >= 1000) {
    return `$${(value / 1000).toFixed(0)}K`;
  }
  return `$${value.toFixed(0)}`;
}

export function formatNumber(value: number): string {
  if (value >= 1000000) {
    return `${(value / 1000000).toFixed(1)}M`;
  }
  if (value >= 1000) {
    return `${(value / 1000).toFixed(1)}K`;
  }
  return value.toString();
}

export function getRiskColor(risk: string): string {
  switch (risk.toLowerCase()) {
    case "critical": return "text-red-400";
    case "high": return "text-orange-400";
    case "medium": return "text-yellow-400";
    case "low": return "text-green-400";
    default: return "text-gray-400";
  }
}

export function getRiskBg(risk: string): string {
  switch (risk.toLowerCase()) {
    case "critical": return "bg-red-500/10 border-red-500/20 text-red-400";
    case "high": return "bg-orange-500/10 border-orange-500/20 text-orange-400";
    case "medium": return "bg-yellow-500/10 border-yellow-500/20 text-yellow-400";
    case "low": return "bg-green-500/10 border-green-500/20 text-green-400";
    default: return "bg-gray-500/10 border-gray-500/20 text-gray-400";
  }
}

export function predictChurn(inputs: {
  tenure: number;
  satisfaction: number;
  cashback: number;
  complaints: number;
  orderCount: number;
  daysSinceLastPurchase: number;
}): {
  probability: number;
  riskLevel: string;
  confidence: number;
  topFactors: { factor: string; impact: string; direction: "positive" | "negative" }[];
} {
  // Weighted scoring model (fake but realistic-looking)
  let score = 0;

  // Tenure impact (longer = lower churn)
  if (inputs.tenure < 6) score += 30;
  else if (inputs.tenure < 12) score += 20;
  else if (inputs.tenure < 24) score += 10;
  else score -= 10;

  // Satisfaction impact
  if (inputs.satisfaction < 2) score += 35;
  else if (inputs.satisfaction < 3) score += 20;
  else if (inputs.satisfaction < 4) score += 5;
  else score -= 15;

  // Cashback impact (higher cashback = lower churn)
  if (inputs.cashback < 50) score += 20;
  else if (inputs.cashback < 200) score += 10;
  else if (inputs.cashback < 500) score -= 5;
  else score -= 15;

  // Complaints impact
  score += inputs.complaints * 12;

  // Order count impact
  if (inputs.orderCount < 5) score += 25;
  else if (inputs.orderCount < 20) score += 10;
  else if (inputs.orderCount < 50) score -= 5;
  else score -= 15;

  // Days since last purchase
  if (inputs.daysSinceLastPurchase > 60) score += 30;
  else if (inputs.daysSinceLastPurchase > 30) score += 15;
  else if (inputs.daysSinceLastPurchase > 14) score += 5;
  else score -= 10;

  // Normalize to 0-100
  const probability = Math.min(Math.max(score + 20, 2), 97);

  let riskLevel = "Low";
  if (probability >= 75) riskLevel = "Critical";
  else if (probability >= 55) riskLevel = "High";
  else if (probability >= 35) riskLevel = "Medium";

  const topFactors = [];

  if (inputs.daysSinceLastPurchase > 30) {
    topFactors.push({ factor: "Long inactivity period", impact: "High", direction: "negative" as const });
  }
  if (inputs.satisfaction < 3) {
    topFactors.push({ factor: "Low satisfaction score", impact: "High", direction: "negative" as const });
  }
  if (inputs.complaints > 2) {
    topFactors.push({ factor: "Multiple complaints filed", impact: "Medium", direction: "negative" as const });
  }
  if (inputs.cashback > 300) {
    topFactors.push({ factor: "High cashback engagement", impact: "Medium", direction: "positive" as const });
  }
  if (inputs.tenure > 24) {
    topFactors.push({ factor: "Long-term customer", impact: "Medium", direction: "positive" as const });
  }
  if (inputs.orderCount > 50) {
    topFactors.push({ factor: "High purchase frequency", impact: "High", direction: "positive" as const });
  }

  return {
    probability,
    riskLevel,
    confidence: Math.floor(Math.random() * 8) + 89,
    topFactors: topFactors.slice(0, 4),
  };
}
