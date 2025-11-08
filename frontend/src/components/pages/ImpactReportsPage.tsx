import { Download, TrendingUp, Users, CheckCircle, Calendar } from 'lucide-react';
import { CPButton } from '../design-system/CPButton';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, AreaChart, Area } from 'recharts';

interface ImpactReportsPageProps {
  onNavigate: (page: string) => void;
}

export function ImpactReportsPage({ onNavigate }: ImpactReportsPageProps) {
  const monthlyData = [
    { month: 'Jan', reported: 245, resolved: 198, inProgress: 32 },
    { month: 'Feb', reported: 289, resolved: 234, inProgress: 38 },
    { month: 'Mar', reported: 312, resolved: 276, inProgress: 24 },
    { month: 'Apr', reported: 298, resolved: 267, inProgress: 19 },
    { month: 'May', reported: 334, resolved: 301, inProgress: 22 },
    { month: 'Jun', reported: 356, resolved: 318, inProgress: 28 },
    { month: 'Jul', reported: 378, resolved: 342, inProgress: 25 },
    { month: 'Aug', reported: 392, resolved: 358, inProgress: 21 },
    { month: 'Sep', reported: 401, resolved: 371, inProgress: 18 },
    { month: 'Oct', reported: 423, resolved: 389, inProgress: 24 },
    { month: 'Nov', reported: 445, resolved: 412, inProgress: 20 },
  ];

  const categoryPerformance = [
    { category: 'Potholes', avgResolution: 4.2, totalResolved: 892 },
    { category: 'Streetlights', avgResolution: 3.1, totalResolved: 645 },
    { category: 'Garbage', avgResolution: 2.8, totalResolved: 523 },
    { category: 'Water Leaks', avgResolution: 5.5, totalResolved: 387 },
    { category: 'Other', avgResolution: 6.2, totalResolved: 234 },
  ];

  const topContributors = [
    { name: 'Priya Sharma', reports: 45, rank: 1 },
    { name: 'Raj Kumar', reports: 38, rank: 2 },
    { name: 'Anjali Patel', reports: 34, rank: 3 },
    { name: 'Vikram Singh', reports: 29, rank: 4 },
    { name: 'Neha Gupta', reports: 26, rank: 5 },
  ];

  const handleDownloadReport = (format: string) => {
    alert(`Downloading report as ${format.toUpperCase()}...`);
  };

  return (
    <div className="min-h-screen bg-[#F9FAFB] py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl text-[#111827] mb-2">Impact Reports</h1>
            <p className="text-[#6B7280]">Track the positive change happening in your city</p>
          </div>
          
          <div className="flex flex-wrap gap-3">
            <Select defaultValue="2025">
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="2025">2025</SelectItem>
                <SelectItem value="2024">2024</SelectItem>
                <SelectItem value="2023">2023</SelectItem>
              </SelectContent>
            </Select>
            
            <Select defaultValue="pdf" onValueChange={handleDownloadReport}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Download as..." />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="pdf">
                  <Download size={16} className="inline mr-2" />
                  PDF Report
                </SelectItem>
                <SelectItem value="excel">
                  <Download size={16} className="inline mr-2" />
                  Excel Sheet
                </SelectItem>
                <SelectItem value="csv">
                  <Download size={16} className="inline mr-2" />
                  CSV Data
                </SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card className="p-6 bg-gradient-to-br from-[#0076FF] to-[#0056DD] text-white">
            <CheckCircle size={32} className="mb-3" />
            <div className="text-3xl mb-1">4,127</div>
            <div className="text-blue-100">Total Resolved</div>
            <Badge className="mt-3 bg-white/20 text-white border-white/30">+23% this year</Badge>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-[#24A148] to-[#1a7d35] text-white">
            <TrendingUp size={32} className="mb-3" />
            <div className="text-3xl mb-1">92.7%</div>
            <div className="text-green-100">Resolution Rate</div>
            <Badge className="mt-3 bg-white/20 text-white border-white/30">+5.2% improvement</Badge>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-[#FFB400] to-[#e6a200] text-white">
            <Calendar size={32} className="mb-3" />
            <div className="text-3xl mb-1">3.8 days</div>
            <div className="text-yellow-100">Avg. Response Time</div>
            <Badge className="mt-3 bg-white/20 text-white border-white/30">-1.2 days faster</Badge>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-[#8B5CF6] to-[#7c3aed] text-white">
            <Users size={32} className="mb-3" />
            <div className="text-3xl mb-1">35,234</div>
            <div className="text-purple-100">Active Citizens</div>
            <Badge className="mt-3 bg-white/20 text-white border-white/30">+15% growth</Badge>
          </Card>
        </div>

        {/* Monthly Trends */}
        <Card className="p-6 mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl text-[#111827]">Monthly Trends</h2>
            <div className="flex gap-4 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-[#0076FF] rounded-full" />
                <span className="text-[#6B7280]">Reported</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-[#24A148] rounded-full" />
                <span className="text-[#6B7280]">Resolved</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-[#FFB400] rounded-full" />
                <span className="text-[#6B7280]">In Progress</span>
              </div>
            </div>
          </div>

          <ResponsiveContainer width="100%" height={350}>
            <AreaChart data={monthlyData}>
              <defs>
                <linearGradient id="colorReported" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0076FF" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#0076FF" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorResolved" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#24A148" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#24A148" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis dataKey="month" stroke="#6B7280" />
              <YAxis stroke="#6B7280" />
              <Tooltip />
              <Area type="monotone" dataKey="reported" stroke="#0076FF" fillOpacity={1} fill="url(#colorReported)" />
              <Area type="monotone" dataKey="resolved" stroke="#24A148" fillOpacity={1} fill="url(#colorResolved)" />
              <Area type="monotone" dataKey="inProgress" stroke="#FFB400" fill="#FFB400" fillOpacity={0.1} />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          {/* Category Performance */}
          <Card className="p-6">
            <h2 className="text-xl text-[#111827] mb-6">Category Performance</h2>
            <div className="space-y-4">
              {categoryPerformance.map((cat, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-[#111827]">{cat.category}</span>
                    <div className="text-right">
                      <span className="text-sm text-[#6B7280]">{cat.avgResolution} days avg</span>
                      <span className="text-xs text-[#9CA3AF] ml-3">({cat.totalResolved} resolved)</span>
                    </div>
                  </div>
                  <div className="w-full bg-[#E5E7EB] rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-[#0076FF] to-[#24A148] h-2 rounded-full transition-all duration-500"
                      style={{ width: `${(cat.totalResolved / 892) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Top Contributors */}
          <Card className="p-6">
            <h2 className="text-xl text-[#111827] mb-6">Top Contributors</h2>
            <div className="space-y-4">
              {topContributors.map((contributor, index) => (
                <div key={index} className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white ${
                    index === 0 ? 'bg-[#FFB400]' : 
                    index === 1 ? 'bg-[#9CA3AF]' : 
                    index === 2 ? 'bg-[#D97706]' : 
                    'bg-[#E5E7EB] text-[#6B7280]'
                  }`}>
                    #{contributor.rank}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-[#111827]">{contributor.name}</p>
                    <p className="text-xs text-[#6B7280]">{contributor.reports} reports submitted</p>
                  </div>
                  {index < 3 && (
                    <Badge className="bg-[#0076FF]/10 text-[#0076FF]">
                      🏆 Hero
                    </Badge>
                  )}
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Key Insights */}
        <Card className="p-6">
          <h2 className="text-xl text-[#111827] mb-6">Key Insights</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <h4 className="text-sm text-blue-900 mb-2">Most Active Area</h4>
              <p className="text-2xl text-blue-700 mb-1">Margao</p>
              <p className="text-xs text-blue-600">423 reports this month</p>
            </div>

            <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
              <h4 className="text-sm text-green-900 mb-2">Fastest Resolution</h4>
              <p className="text-2xl text-green-700 mb-1">Garbage</p>
              <p className="text-xs text-green-600">2.8 days average</p>
            </div>

            <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
              <h4 className="text-sm text-purple-900 mb-2">Community Engagement</h4>
              <p className="text-2xl text-purple-700 mb-1">+15%</p>
              <p className="text-xs text-purple-600">Month-over-month growth</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
