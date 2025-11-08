import { Users, CheckCircle, Clock, AlertCircle, TrendingUp, Download, Filter } from 'lucide-react';
import { CPButton } from '../design-system/CPButton';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Progress } from '../ui/progress';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';

interface AdminDashboardProps {
  onNavigate: (page: string, issueId?: string) => void;
  allIssues: any[];
}

export function AdminDashboard({ onNavigate, allIssues }: AdminDashboardProps) {
  const kpis = [
    { label: 'Total Issues', value: allIssues.length, change: '+12%', trend: 'up', icon: AlertCircle, color: '#0076FF' },
    { label: 'Resolved', value: allIssues.filter(i => i.status === 'Resolved').length, change: '+8%', trend: 'up', icon: CheckCircle, color: '#24A148' },
    { label: 'In Progress', value: allIssues.filter(i => i.status === 'In Progress').length, change: '-5%', trend: 'down', icon: Clock, color: '#FFB400' },
    { label: 'Active Citizens', value: '35,234', change: '+15%', trend: 'up', icon: Users, color: '#0076FF' },
  ];

  const categoryData = [
    { name: 'Potholes', value: 35, color: '#0076FF' },
    { name: 'Streetlights', value: 25, color: '#24A148' },
    { name: 'Garbage', value: 20, color: '#FFB400' },
    { name: 'Water Leaks', value: 15, color: '#EF4444' },
    { name: 'Other', value: 5, color: '#8B5CF6' },
  ];

  const weeklyData = [
    { day: 'Mon', reports: 45, resolved: 32 },
    { day: 'Tue', reports: 52, resolved: 28 },
    { day: 'Wed', reports: 48, resolved: 35 },
    { day: 'Thu', reports: 61, resolved: 42 },
    { day: 'Fri', reports: 55, resolved: 38 },
    { day: 'Sat', reports: 38, resolved: 30 },
    { day: 'Sun', reports: 42, resolved: 34 },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Resolved':
        return 'bg-[#24A148]/10 text-[#24A148] border-[#24A148]/20';
      case 'In Progress':
        return 'bg-[#0076FF]/10 text-[#0076FF] border-[#0076FF]/20';
      case 'Pending':
        return 'bg-[#FFB400]/10 text-[#FFB400] border-[#FFB400]/20';
      default:
        return 'bg-[#E5E7EB] text-[#6B7280] border-[#E5E7EB]';
    }
  };

  return (
    <div className="min-h-screen bg-[#F9FAFB] py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl text-[#111827] mb-2">Admin Dashboard</h1>
            <p className="text-[#6B7280]">Monitor and manage civic issues across the city</p>
          </div>
          <div className="flex gap-3">
            <CPButton variant="outline" size="md">
              <Filter size={18} className="mr-2" />
              Filters
            </CPButton>
            <CPButton variant="primary" size="md" onClick={() => onNavigate('impact-reports')}>
              <Download size={18} className="mr-2" />
              Export Report
            </CPButton>
          </div>
        </div>

        {/* KPIs */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          {kpis.map((kpi, index) => (
            <Card key={index} className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div
                  className="w-12 h-12 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: `${kpi.color}20` }}
                >
                  <kpi.icon size={24} style={{ color: kpi.color }} />
                </div>
                <Badge className={`${
                  kpi.trend === 'up' 
                    ? 'bg-[#24A148]/10 text-[#24A148]' 
                    : 'bg-[#EF4444]/10 text-[#EF4444]'
                }`} variant="outline">
                  {kpi.change}
                </Badge>
              </div>
              <div className="text-3xl text-[#111827] mb-1">{kpi.value}</div>
              <div className="text-sm text-[#6B7280]">{kpi.label}</div>
            </Card>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-8">
          {/* Charts */}
          <Card className="lg:col-span-2 p-6">
            <h2 className="text-xl text-[#111827] mb-6">Weekly Overview</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="day" stroke="#6B7280" />
                <YAxis stroke="#6B7280" />
                <Tooltip />
                <Bar dataKey="reports" fill="#0076FF" radius={[4, 4, 0, 0]} />
                <Bar dataKey="resolved" fill="#24A148" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
            <div className="flex justify-center gap-6 mt-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-[#0076FF] rounded-full" />
                <span className="text-sm text-[#6B7280]">Reports</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-[#24A148] rounded-full" />
                <span className="text-sm text-[#6B7280]">Resolved</span>
              </div>
            </div>
          </Card>

          {/* Category Breakdown */}
          <Card className="p-6">
            <h2 className="text-xl text-[#111827] mb-6">Issues by Category</h2>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-2 mt-4">
              {categoryData.map((item, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-sm text-[#6B7280]">{item.name}</span>
                  </div>
                  <span className="text-sm text-[#111827]">{item.value}%</span>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Issue Heatmap */}
        <Card className="p-6 mb-8">
          <h2 className="text-xl text-[#111827] mb-4">City Heatmap</h2>
          <div className="border-2 border-[#E5E7EB] rounded-lg overflow-hidden">
            <div className="relative h-96 bg-gradient-to-br from-blue-100 to-green-100">
              <div className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage: 'linear-gradient(rgba(0,0,0,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.1) 1px, transparent 1px)',
                  backgroundSize: '40px 40px'
                }}
              />
              {/* Heatmap zones */}
              {[
                { x: 30, y: 40, size: 80, intensity: 0.7 },
                { x: 60, y: 30, size: 60, intensity: 0.5 },
                { x: 50, y: 70, size: 100, intensity: 0.9 },
                { x: 75, y: 50, size: 50, intensity: 0.4 },
              ].map((zone, i) => (
                <div
                  key={i}
                  className="absolute rounded-full"
                  style={{
                    left: `${zone.x}%`,
                    top: `${zone.y}%`,
                    width: `${zone.size}px`,
                    height: `${zone.size}px`,
                    backgroundColor: `rgba(239, 68, 68, ${zone.intensity})`,
                    transform: 'translate(-50%, -50%)',
                    filter: 'blur(20px)',
                  }}
                />
              ))}
            </div>
          </div>
          <div className="flex items-center justify-center gap-4 mt-4 text-sm">
            <span className="text-[#6B7280]">Low Activity</span>
            <div className="flex gap-1">
              {[0.2, 0.4, 0.6, 0.8, 1].map((opacity, i) => (
                <div
                  key={i}
                  className="w-8 h-4 rounded"
                  style={{ backgroundColor: `rgba(239, 68, 68, ${opacity})` }}
                />
              ))}
            </div>
            <span className="text-[#6B7280]">High Activity</span>
          </div>
        </Card>

        {/* Issue Table */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl text-[#111827]">Recent Issues</h2>
            <CPButton variant="outline" size="sm">
              View All
            </CPButton>
          </div>
          
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Issue</TableHead>
                  <TableHead>Location</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Priority</TableHead>
                  <TableHead>Reported</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {allIssues.slice(0, 5).map((issue) => (
                  <TableRow key={issue.id} className="hover:bg-[#F9FAFB]">
                    <TableCell className="font-mono text-sm">#{issue.id}</TableCell>
                    <TableCell className="max-w-xs truncate">{issue.title}</TableCell>
                    <TableCell className="text-[#6B7280]">{issue.location}</TableCell>
                    <TableCell>
                      <Badge className={`${getStatusColor(issue.status)}`} variant="outline">
                        {issue.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge className="bg-[#EF4444]/10 text-[#EF4444]">High</Badge>
                    </TableCell>
                    <TableCell className="text-[#6B7280]">{issue.timestamp}</TableCell>
                    <TableCell>
                      <CPButton
                        variant="ghost"
                        size="sm"
                        onClick={() => onNavigate('issue-detail', issue.id)}
                      >
                        View
                      </CPButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </Card>
      </div>
    </div>
  );
}
