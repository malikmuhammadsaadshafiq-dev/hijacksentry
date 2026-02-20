"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import DashboardSidebar from "@/components/DashboardSidebar";
import {
  Shield,
  AlertTriangle,
  TrendingUp,
  Clock,
  Search,
  Filter,
  MoreHorizontal,
  FileText,
  Send,
  Ban,
  ChevronRight,
  Activity,
  Package,
  DollarSign,
} from "lucide-react";

// Mock data for the dashboard
const mockASINs = [
  {
    id: "B08N5WRWNW",
    name: "Premium Kitchen Knife Set",
    status: "hijacked",
    buyBoxPercentage: 45,
    lastChecked: "2 min ago",
    hijacker: "FastShip Deals",
    riskScore: 85,
    revenueImpact: "$1,240",
  },
  {
    id: "B08N5M7S6K",
    name: "Organic Cotton Sheets",
    status: "at_risk",
    buyBoxPercentage: 78,
    lastChecked: "5 min ago",
    hijacker: null,
    riskScore: 65,
    revenueImpact: "$0",
  },
  {
    id: "B08N5WRWNX",
    name: "Bluetooth Speaker Pro",
    status: "protected",
    buyBoxPercentage: 100,
    lastChecked: "3 min ago",
    hijacker: null,
    riskScore: 15,
    revenueImpact: "$0",
  },
  {
    id: "B08N5M7S6L",
    name: "Yoga Mat Premium",
    status: "protected",
    buyBoxPercentage: 98,
    lastChecked: "1 min ago",
    hijacker: null,
    riskScore: 25,
    revenueImpact: "$0",
  },
  {
    id: "B08N5WRWNY",
    name: "Stainless Steel Water Bottle",
    status: "at_risk",
    buyBoxPercentage: 82,
    lastChecked: "4 min ago",
    hijacker: "Global Mart Inc",
    riskScore: 72,
    revenueImpact: "$340",
  },
];

const timelineEvents = [
  {
    time: "2:34 PM",
    asin: "B08N5WRWNW",
    event: "Buy Box Lost",
    detail: "Lost to FastShip Deals (-55% ownership)",
    type: "negative",
  },
  {
    time: "2:15 PM",
    asin: "B08N5WRWNW",
    event: "New Hijacker Detected",
    detail: "FastShip Deals (Risk Score: 85/100)",
    type: "warning",
  },
  {
    time: "1:48 PM",
    asin: "B08N5M7S6K",
    event: "Price Drop Alert",
    detail: "Competitor lowered price by 12%",
    type: "neutral",
  },
  {
    time: "12:30 PM",
    asin: "B08N5WRWNX",
    event: "Buy Box Won",
    detail: "Regained 100% ownership",
    type: "positive",
  },
  {
    time: "11:15 AM",
    asin: "B08N5WRWNW",
    event: "Cease & Desist Sent",
    detail: "To: counterfeitseller@email.com",
    type: "action",
  },
];

const threatAnalytics = [
  { name: "FastShip Deals", inventory: "1,240 units", rating: "3.2★", age: "2 months", risk: 85 },
  { name: "Global Mart Inc", inventory: "450 units", rating: "4.1★", age: "8 months", risk: 72 },
  { name: "Quick Deals LLC", inventory: "89 units", rating: "2.8★", age: "3 weeks", risk: 91 },
];

export default function DashboardPage() {
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState<any>(null);
  const [selectedASIN, setSelectedASIN] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    // Check auth
    const token = localStorage.getItem("hijack_token");
    if (!token) {
      router.push("/auth");
      return;
    }

    const userData = localStorage.getItem("hijack_user");
    if (userData) {
      setUser(JSON.parse(userData));
    }

    // Simulate loading data
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, [router]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "protected":
        return "bg-green-100 text-green-700 border-green-200";
      case "at_risk":
        return "bg-amber-100 text-amber-700 border-amber-200";
      case "hijacked":
        return "bg-red-100 text-red-700 border-red-200";
      default:
        return "bg-slate-100 text-slate-700 border-slate-200";
    }
  };

  const getRiskColor = (score: number) => {
    if (score >= 80) return "bg-red-500";
    if (score >= 60) return "bg-amber-500";
    return "bg-green-500";
  };

  const getTimelineIcon = (type: string) => {
    switch (type) {
      case "positive":
        return <div className="w-2 h-2 rounded-full bg-green-500" />;
      case "negative":
        return <div className="w-2 h-2 rounded-full bg-red-500" />;
      case "warning":
        return <div className="w-2 h-2 rounded-full bg-amber-500" />;
      case "action":
        return <div className="w-2 h-2 rounded-full bg-blue-500" />;
      default:
        return <div className="w-2 h-2 rounded-full bg-slate-400" />;
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-slate-200 border-t-slate-900 rounded-full animate-spin" />
          <p className="text-slate-600 font-medium">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex">
      <DashboardSidebar user={user} />
      
      <main className="flex-1 lg:ml-0 overflow-auto">
        {/* Top Header */}
        <header className="bg-white border-b border-slate-200 px-8 py-4 sticky top-0 z-10">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
              <p className="text-sm text-slate-500">
                Welcome back, {user?.name || "Seller"}
              </p>
            </div>
            <div className="flex items-center gap-4">
              <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">
                <Activity className="w-5 h-5" />
              </button>
              <button className="btn-primary text-sm flex items-center gap-2">
                <Shield className="w-4 h-4" />
                Add ASIN
              </button>
            </div>
          </div>
        </header>

        <div className="p-8">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="card p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="text-slate-500 text-sm font-medium">Active ASINs</div>
                <Package className="w-5 h-5 text-slate-400" />
              </div>
              <div className="text-3xl font-bold text-slate-900">47</div>
              <div className="text-sm text-green-600 mt-1 flex items-center gap-1">
                <TrendingUp className="w-4 h-4" />
                +3 this month
              </div>
            </div>

            <div className="card p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="text-slate-500 text-sm font-medium">Active Threats</div>
                <AlertTriangle className="w-5 h-5 text-red-500" />
              </div>
              <div className="text-3xl font-bold text-slate-900">3</div>
              <div className="text-sm text-red-600 mt-1">Action required</div>
            </div>

            <div className="card p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="text-slate-500 text-sm font-medium">Revenue Protected</div>
                <DollarSign className="w-5 h-5 text-green-500" />
              </div>
              <div className="text-3xl font-bold text-slate-900">$84.2K</div>
              <div className="text-sm text-slate-500 mt-1">This month</div>
            </div>

            <div className="card p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="text-slate-500 text-sm font-medium">Avg Response Time</div>
                <Clock className="w-5 h-5 text-blue-500" />
              </div>
              <div className="text-3xl font-bold text-slate-900">3.2m</div>
              <div className="text-sm text-green-600 mt-1">-12% vs last week</div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content - ASIN Table */}
            <div className="lg:col-span-2 space-y-8">
              {/* ASIN Monitoring Table */}
              <div className="card overflow-hidden">
                <div className="p-6 border-b border-slate-200 flex items-center justify-between">
                  <div>
                    <h2 className="text-lg font-semibold text-slate-900">Monitored ASINs</h2>
                    <p className="text-sm text-slate-500 mt-1">Real-time buy box monitoring</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                      <input
                        type="text"
                        placeholder="Search ASINs..."
                        className="pl-9 pr-4 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-900"
                      />
                    </div>
                    <button className="p-2 border border-slate-300 rounded-lg hover:bg-slate-50">
                      <Filter className="w-4 h-4 text-slate-600" />
                    </button>
                  </div>
                </div>
                
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-slate-50 border-b border-slate-200">
                      <tr>
                        <th className="text-left py-3 px-6 text-xs font-semibold text-slate-500 uppercase">ASIN</th>
                        <th className="text-left py-3 px-6 text-xs font-semibold text-slate-500 uppercase">Status</th>
                        <th className="text-left py-3 px-6 text-xs font-semibold text-slate-500 uppercase">Buy Box</th>
                        <th className="text-left py-3 px-6 text-xs font-semibold text-slate-500 uppercase">Risk Score</th>
                        <th className="text-left py-3 px-6 text-xs font-semibold text-slate-500 uppercase">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {mockASINs.map((asin) => (
                        <tr
                          key={asin.id}
                          className="hover:bg-slate-50 transition-colors cursor-pointer"
                          onClick={() => setSelectedASIN(asin.id)}
                        >
                          <td className="py-4 px-6">
                            <div>
                              <div className="font-medium text-slate-900">{asin.id}</div>
                              <div className="text-sm text-slate-500">{asin.name}</div>
                            </div>
                          </td>
                          <td className="py-4 px-6">
                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStatusColor(asin.status)}`}>
                              {asin.status === "hijacked" && <AlertTriangle className="w-3 h-3 mr-1" />}
                              {asin.status.replace("_", " ").toUpperCase()}
                            </span>
                          </td>
                          <td className="py-4 px-6">
                            <div className="flex items-center gap-2">
                              <div className="w-16 h-2 bg-slate-200 rounded-full overflow-hidden">
                                <div
                                  className={`h-full rounded-full ${asin.buyBoxPercentage > 80 ? "bg-green-500" : asin.buyBoxPercentage > 50 ? "bg-amber-500" : "bg-red-500"}`}
                                  style={{ width: `${asin.buyBoxPercentage}%` }}
                                />
                              </div>
                              <span className="text-sm font-medium text-slate-700">{asin.buyBoxPercentage}%</span>
                            </div>
                          </td>
                          <td className="py-4 px-6">
                            <div className="flex items-center gap-2">
                              <div className={`w-2 h-2 rounded-full ${getRiskColor(asin.riskScore)}`} />
                              <span className="text-sm font-medium text-slate-700">{asin.riskScore}/100</span>
                            </div>
                          </td>
                          <td className="py-4 px-6">
                            <div className="flex items-center gap-2">
                              {asin.status === "hijacked" && (
                                <>
                                  <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" title="Send C&D">
                                    <FileText className="w-4 h-4" />
                                  </button>
                                  <button className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors" title="Report to Amazon">
                                    <Ban className="w-4 h-4" />
                                  </button>
                                </>
                              )}
                              <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">
                                <MoreHorizontal className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                
                {mockASINs.length === 0 && (
                  <div className="p-12 text-center">
                    <Shield className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-slate-900 mb-2">No ASINs monitored yet</h3>
                    <p className="text-slate-500 mb-4">Add your first ASIN to start protecting your listings</p>
                    <button className="btn-primary">Add ASIN</button>
                  </div>
                )}
              </div>

              {/* Threat Analytics */}
              <div className="card p-6">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-lg font-semibold text-slate-900">Competitor Analytics</h2>
                    <p className="text-sm text-slate-500 mt-1">Hijacker behavior and risk assessment</p>
                  </div>
                  <button className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1">
                    View All <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
                
                <div className="space-y-4">
                  {threatAnalytics.map((threat, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-slate-50 rounded-lg border border-slate-200">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-slate-200 rounded-full flex items-center justify-center text-sm font-bold text-slate-600">
                          {threat.name.charAt(0)}
                        </div>
                        <div>
                          <div className="font-medium text-slate-900">{threat.name}</div>
                          <div className="text-sm text-slate-500">Account age: {threat.age}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-6">
                        <div className="text-right">
                          <div className="text-sm font-medium text-slate-900">{threat.inventory}</div>
                          <div className="text-xs text-slate-500">Inventory</div>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-medium text-slate-900">{threat.rating}</div>
                          <div className="text-xs text-slate-500">Rating</div>
                        </div>
                        <div className="text-right">
                          <div className={`text-sm font-bold ${threat.risk >= 80 ? "text-red-600" : "text-amber-600"}`}>
                            {threat.risk}/100
                          </div>
                          <div className="text-xs text-slate-500">Risk Score</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              {/* Buy Box Timeline */}
              <div className="card p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-lg font-semibold text-slate-900">Activity Timeline</h2>
                  <span className="text-xs text-slate-500">Live updates</span>
                </div>
                
                <div className="space-y-6">
                  {timelineEvents.map((event, index) => (
                    <div key={index} className="relative pl-6 pb-6 last:pb-0">
                      {/* Timeline line */}
                      {index !== timelineEvents.length - 1 && (
                        <div className="absolute left-[9px] top-6 bottom-0 w-px bg-slate-200" />
                      )}
                      {/* Timeline dot */}
                      <div className="absolute left-0 top-1 w-5 h-5 rounded-full bg-white border-2 border-slate-200 flex items-center justify-center">
                        {getTimelineIcon(event.type)}
                      </div>
                      
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs font-medium text-slate-500">{event.time}</span>
                          <span className="text-xs font-mono text-slate-400">{event.asin}</span>
                        </div>
                        <div className="font-medium text-slate-900 text-sm">{event.event}</div>
                        <div className="text-sm text-slate-600 mt-0.5">{event.detail}</div>
                      </div>
                    </div>
                  ))}
                </div>
                
                <button className="w-full mt-6 py-2 text-sm text-slate-600 hover:text-slate-900 font-medium border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors">
                  View Full History
                </button>
              </div>

              {/* Quick Actions */}
              <div className="card p-6">
                <h2 className="text-lg font-semibold text-slate-900 mb-4">Quick Actions</h2>
                <div className="space-y-3">
                  <button className="w-full flex items-center gap-3 p-3 text-left hover:bg-slate-50 rounded-lg transition-colors border border-transparent hover:border-slate-200">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Send className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <div className="font-medium text-slate-900">Send C&D Letter</div>
                      <div className="text-sm text-slate-500">Auto-generated legal notice</div>
                    </div>
                  </button>
                  
                  <button className="w-full flex items-center gap-3 p-3 text-left hover:bg-slate-50 rounded-lg transition-colors border border-transparent hover:border-slate-200">
                    <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                      <Ban className="w-5 h-5 text-red-600" />
                    </div>
                    <div>
                      <div className="font-medium text-slate-900">Report Violation</div>
                      <div className="text-sm text-slate-500">Submit to Brand Registry</div>
                    </div>
                  </button>
                  
                  <button className="w-full flex items-center gap-3 p-3 text-left hover:bg-slate-50 rounded-lg transition-colors border border-transparent hover:border-slate-200">
                    <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                      <FileText className="w-5 h-5 text-green-600" />
                    </div>
                    <div>
                      <div className="font-medium text-slate-900">Export Report</div>
                      <div className="text-sm text-slate-500">Download threat analysis</div>
                    </div>
                  </button>
                </div>
              </div>

              {/* System Status */}
              <div className="card p-6">
                <h2 className="text-lg font-semibold text-slate-900 mb-4">System Status</h2>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                      <span className="text-sm text-slate-600">SP-API Connection</span>
                    </div>
                    <span className="text-xs font-medium text-green-600">Active</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-green-500" />
                      <span className="text-sm text-slate-600">Email Service</span>
                    </div>
                    <span className="text-xs font-medium text-green-600">Operational</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-green-500" />
                      <span className="text-sm text-slate-600">Image Hashing</span>
                    </div>
                    <span className="text-xs font-medium text-green-600">Active</span>
                  </div>
                  <div className="pt-4 border-t border-slate-200">
                    <div className="text-xs text-slate-500">
                      Last scan: 2 minutes ago
                    </div>
                    <div className="text-xs text-slate-500 mt-1">
                      Next scan: In 3 minutes
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
