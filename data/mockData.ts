export const dashboardStats = {
  totalCustomers: 48291,
  churnRate: 16.8,
  revenueImpact: 2847000,
  retentionRate: 83.2,
  newCustomers: 1243,
  atRiskCustomers: 8113,
};

export const churnTrendData = [
  { month: "Jan", churn: 14.2, retained: 85.8, predicted: 13.8 },
  { month: "Feb", churn: 15.1, retained: 84.9, predicted: 14.9 },
  { month: "Mar", churn: 13.8, retained: 86.2, predicted: 14.2 },
  { month: "Apr", churn: 16.4, retained: 83.6, predicted: 15.8 },
  { month: "May", churn: 17.2, retained: 82.8, predicted: 16.9 },
  { month: "Jun", churn: 15.9, retained: 84.1, predicted: 16.1 },
  { month: "Jul", churn: 18.3, retained: 81.7, predicted: 17.8 },
  { month: "Aug", churn: 16.8, retained: 83.2, predicted: 17.2 },
  { month: "Sep", churn: 19.1, retained: 80.9, predicted: 18.5 },
  { month: "Oct", churn: 17.5, retained: 82.5, predicted: 18.0 },
  { month: "Nov", churn: 16.2, retained: 83.8, predicted: 16.8 },
  { month: "Dec", churn: 16.8, retained: 83.2, predicted: 16.5 },
];

export const revenueData = [
  { month: "Jan", revenue: 2100000, lost: 298000, recovered: 180000 },
  { month: "Feb", revenue: 2250000, lost: 340000, recovered: 210000 },
  { month: "Mar", revenue: 2180000, lost: 301000, recovered: 195000 },
  { month: "Apr", revenue: 2420000, lost: 397000, recovered: 230000 },
  { month: "May", revenue: 2580000, lost: 443000, recovered: 260000 },
  { month: "Jun", revenue: 2350000, lost: 374000, recovered: 245000 },
  { month: "Jul", revenue: 2690000, lost: 492000, recovered: 280000 },
  { month: "Aug", revenue: 2847000, lost: 478000, recovered: 310000 },
  { month: "Sep", revenue: 2920000, lost: 558000, recovered: 295000 },
  { month: "Oct", revenue: 2780000, lost: 486000, recovered: 320000 },
  { month: "Nov", revenue: 2650000, lost: 429000, recovered: 340000 },
  { month: "Dec", revenue: 2847000, lost: 478000, recovered: 360000 },
];

export const segmentData = [
  { name: "Champions", value: 28, color: "#8b5cf6" },
  { name: "Loyal", value: 22, color: "#3b82f6" },
  { name: "At Risk", value: 18, color: "#f59e0b" },
  { name: "Churned", value: 12, color: "#ef4444" },
  { name: "New", value: 20, color: "#10b981" },
];

export const riskDistributionData = [
  { range: "0-20%", count: 18420, label: "Very Low" },
  { range: "20-40%", count: 12380, label: "Low" },
  { range: "40-60%", count: 8940, label: "Medium" },
  { range: "60-80%", count: 5820, label: "High" },
  { range: "80-100%", count: 2731, label: "Critical" },
];

export const customers = [
  { id: 1, name: "Sarah Johnson", email: "sarah.j@email.com", riskLevel: "High", riskScore: 78, satisfaction: 3.2, purchaseFreq: 2.1, cashback: 145.50, lastActive: "2 days ago", tenure: 18, orders: 24, complaints: 3 },
  { id: 2, name: "Michael Chen", email: "m.chen@email.com", riskLevel: "Low", riskScore: 22, satisfaction: 4.7, purchaseFreq: 8.3, cashback: 892.30, lastActive: "Today", tenure: 48, orders: 156, complaints: 0 },
  { id: 3, name: "Emma Williams", email: "emma.w@email.com", riskLevel: "Critical", riskScore: 91, satisfaction: 2.1, purchaseFreq: 0.8, cashback: 23.10, lastActive: "3 weeks ago", tenure: 6, orders: 8, complaints: 5 },
  { id: 4, name: "James Rodriguez", email: "j.rod@email.com", riskLevel: "Medium", riskScore: 54, satisfaction: 3.8, purchaseFreq: 4.2, cashback: 312.80, lastActive: "5 days ago", tenure: 24, orders: 67, complaints: 1 },
  { id: 5, name: "Olivia Davis", email: "o.davis@email.com", riskLevel: "Low", riskScore: 15, satisfaction: 4.9, purchaseFreq: 12.1, cashback: 1240.60, lastActive: "Today", tenure: 60, orders: 289, complaints: 0 },
  { id: 6, name: "William Brown", email: "w.brown@email.com", riskLevel: "High", riskScore: 72, satisfaction: 2.9, purchaseFreq: 1.5, cashback: 67.20, lastActive: "1 week ago", tenure: 12, orders: 18, complaints: 4 },
  { id: 7, name: "Sophia Martinez", email: "s.mart@email.com", riskLevel: "Medium", riskScore: 48, satisfaction: 4.1, purchaseFreq: 5.7, cashback: 445.90, lastActive: "3 days ago", tenure: 30, orders: 89, complaints: 1 },
  { id: 8, name: "Liam Anderson", email: "l.and@email.com", riskLevel: "Critical", riskScore: 88, satisfaction: 1.8, purchaseFreq: 0.5, cashback: 12.40, lastActive: "1 month ago", tenure: 4, orders: 5, complaints: 7 },
  { id: 9, name: "Ava Thompson", email: "a.thom@email.com", riskLevel: "Low", riskScore: 18, satisfaction: 4.6, purchaseFreq: 9.8, cashback: 978.50, lastActive: "Yesterday", tenure: 54, orders: 198, complaints: 0 },
  { id: 10, name: "Noah Garcia", email: "n.gar@email.com", riskLevel: "High", riskScore: 65, satisfaction: 3.1, purchaseFreq: 2.8, cashback: 189.70, lastActive: "4 days ago", tenure: 15, orders: 31, complaints: 2 },
  { id: 11, name: "Isabella Wilson", email: "i.wil@email.com", riskLevel: "Low", riskScore: 28, satisfaction: 4.4, purchaseFreq: 7.2, cashback: 723.40, lastActive: "Today", tenure: 42, orders: 134, complaints: 0 },
  { id: 12, name: "Mason Lee", email: "m.lee@email.com", riskLevel: "Medium", riskScore: 51, satisfaction: 3.6, purchaseFreq: 3.9, cashback: 267.30, lastActive: "6 days ago", tenure: 22, orders: 58, complaints: 2 },
  { id: 13, name: "Charlotte Harris", email: "c.har@email.com", riskLevel: "Critical", riskScore: 94, satisfaction: 1.5, purchaseFreq: 0.3, cashback: 8.90, lastActive: "6 weeks ago", tenure: 3, orders: 3, complaints: 8 },
  { id: 14, name: "Ethan Clark", email: "e.cla@email.com", riskLevel: "Low", riskScore: 12, satisfaction: 4.8, purchaseFreq: 11.4, cashback: 1089.20, lastActive: "Today", tenure: 58, orders: 245, complaints: 0 },
  { id: 15, name: "Amelia Lewis", email: "a.lew@email.com", riskLevel: "High", riskScore: 69, satisfaction: 2.7, purchaseFreq: 1.9, cashback: 98.60, lastActive: "10 days ago", tenure: 9, orders: 14, complaints: 3 },
  { id: 16, name: "Alexander Walker", email: "a.wal@email.com", riskLevel: "Medium", riskScore: 43, satisfaction: 4.0, purchaseFreq: 5.1, cashback: 389.10, lastActive: "2 days ago", tenure: 28, orders: 76, complaints: 1 },
  { id: 17, name: "Mia Hall", email: "m.hall@email.com", riskLevel: "Low", riskScore: 25, satisfaction: 4.5, purchaseFreq: 8.7, cashback: 834.70, lastActive: "Yesterday", tenure: 46, orders: 167, complaints: 0 },
  { id: 18, name: "Benjamin Young", email: "b.you@email.com", riskLevel: "High", riskScore: 76, satisfaction: 2.4, purchaseFreq: 1.2, cashback: 45.30, lastActive: "2 weeks ago", tenure: 8, orders: 11, complaints: 5 },
  { id: 19, name: "Harper King", email: "h.kin@email.com", riskLevel: "Medium", riskScore: 57, satisfaction: 3.5, purchaseFreq: 3.4, cashback: 234.80, lastActive: "7 days ago", tenure: 20, orders: 48, complaints: 2 },
  { id: 20, name: "Elijah Scott", email: "e.sco@email.com", riskLevel: "Low", riskScore: 19, satisfaction: 4.7, purchaseFreq: 10.2, cashback: 1023.50, lastActive: "Today", tenure: 52, orders: 212, complaints: 0 },
];

export const featureImportance = [
  { feature: "Days Since Last Purchase", importance: 0.284, direction: "negative" },
  { feature: "Satisfaction Score", importance: 0.231, direction: "positive" },
  { feature: "Number of Complaints", importance: 0.198, direction: "negative" },
  { feature: "Order Count", importance: 0.156, direction: "positive" },
  { feature: "Cashback Amount", importance: 0.134, direction: "positive" },
  { feature: "Tenure (Months)", importance: 0.118, direction: "positive" },
  { feature: "Purchase Frequency", importance: 0.097, direction: "positive" },
  { feature: "Avg Order Value", importance: 0.082, direction: "positive" },
];

export const shapData = [
  { feature: "Days Since Purchase", low: -0.28, high: 0.31 },
  { feature: "Satisfaction Score", low: -0.24, high: 0.22 },
  { feature: "Complaints", low: -0.19, high: 0.21 },
  { feature: "Order Count", low: -0.15, high: 0.18 },
  { feature: "Cashback", low: -0.13, high: 0.14 },
  { feature: "Tenure", low: -0.11, high: 0.12 },
];

export const aiInsights = [
  {
    id: 1,
    title: "High-Risk Cohort Detected",
    description: "847 customers with tenure < 12 months and 0 cashback usage show 3.2x higher churn probability.",
    impact: "High",
    action: "Launch targeted cashback campaign",
    icon: "alert",
    color: "red",
  },
  {
    id: 2,
    title: "Satisfaction Score Correlation",
    description: "Customers with satisfaction score below 3.0 are 4.1x more likely to churn within 30 days.",
    impact: "Critical",
    action: "Trigger proactive support outreach",
    icon: "brain",
    color: "purple",
  },
  {
    id: 3,
    title: "Purchase Frequency Drop",
    description: "1,203 previously active customers show 60%+ decline in purchase frequency over last 45 days.",
    impact: "Medium",
    action: "Send personalized re-engagement offers",
    icon: "trending",
    color: "yellow",
  },
  {
    id: 4,
    title: "Complaint Resolution Impact",
    description: "Customers with unresolved complaints for 7+ days have 89% churn rate vs 12% for resolved cases.",
    impact: "Critical",
    action: "Escalate unresolved tickets immediately",
    icon: "shield",
    color: "blue",
  },
  {
    id: 5,
    title: "Retention Opportunity Window",
    description: "2,341 medium-risk customers are in the optimal intervention window (30-60 day inactivity).",
    impact: "High",
    action: "Deploy win-back automation sequence",
    icon: "target",
    color: "green",
  },
  {
    id: 6,
    title: "Seasonal Churn Pattern",
    description: "Historical data shows 23% spike in churn during Q1. Proactive measures can reduce this by 40%.",
    impact: "Medium",
    action: "Prepare Q1 retention campaign",
    icon: "calendar",
    color: "indigo",
  },
];

export const retentionStrategies = [
  { strategy: "Personalized Cashback Offers", successRate: 78, cost: "Low", timeframe: "Immediate" },
  { strategy: "Proactive Support Outreach", successRate: 65, cost: "Medium", timeframe: "1-3 days" },
  { strategy: "Loyalty Program Upgrade", successRate: 71, cost: "Low", timeframe: "Immediate" },
  { strategy: "Exclusive Product Access", successRate: 58, cost: "Medium", timeframe: "1 week" },
  { strategy: "Satisfaction Survey + Follow-up", successRate: 52, cost: "Low", timeframe: "2-5 days" },
  { strategy: "Win-back Email Sequence", successRate: 43, cost: "Very Low", timeframe: "1-2 weeks" },
];
