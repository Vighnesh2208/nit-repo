import { User, MapPin, TrendingUp, Clock, CheckCircle } from 'lucide-react';
import { CPButton } from '../design-system/CPButton';
import { Card } from '../ui/card';
import { Avatar, AvatarFallback } from '../ui/avatar';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { IssueCard } from '../shared/IssueCard';

interface CitizenDashboardProps {
  onNavigate: (page: string, issueId?: string) => void;
  userIssues: any[];
  allIssues: any[];
}

export function CitizenDashboard({ onNavigate, userIssues, allIssues }: CitizenDashboardProps) {
  const stats = [
    { label: 'Total Reports', value: userIssues.length, icon: MapPin, color: '#0076FF' },
    { label: 'Resolved', value: userIssues.filter(i => i.status === 'Resolved').length, icon: CheckCircle, color: '#24A148' },
    { label: 'In Progress', value: userIssues.filter(i => i.status === 'In Progress').length, icon: Clock, color: '#FFB400' },
    { label: 'Total Votes', value: userIssues.reduce((sum, i) => sum + (i.votes || 0), 0), icon: TrendingUp, color: '#0076FF' },
  ];

  const communityImpact = {
    issuesResolved: 45,
    peopleHelped: 1200,
    rank: 12,
  };

  return (
    <div className="min-h-screen bg-[#F9FAFB] py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Profile Header */}
        <Card className="p-6 mb-8">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
            <Avatar className="w-20 h-20">
              <AvatarFallback className="bg-[#0076FF] text-white text-2xl">
                PS
              </AvatarFallback>
            </Avatar>
            
            <div className="flex-1">
              <h1 className="text-2xl text-[#111827] mb-1">Priya Sharma</h1>
              <p className="text-[#6B7280] mb-3">priya.sharma@example.com</p>
              <div className="flex flex-wrap gap-2">
                <Badge className="bg-[#0076FF]/10 text-[#0076FF] border-[#0076FF]/20">
                  Active Citizen
                </Badge>
                <Badge className="bg-[#24A148]/10 text-[#24A148] border-[#24A148]/20">
                  Top Contributor
                </Badge>
              </div>
            </div>
            
            <CPButton variant="outline" onClick={() => onNavigate('profile')}>
              Edit Profile
            </CPButton>
          </div>
        </Card>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Stats Grid */}
            <div className="grid md:grid-cols-4 gap-4">
              {stats.map((stat, index) => (
                <Card key={index} className="p-4">
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center mb-3"
                    style={{ backgroundColor: `${stat.color}20` }}
                  >
                    <stat.icon size={20} style={{ color: stat.color }} />
                  </div>
                  <div className="text-2xl text-[#111827] mb-1">{stat.value}</div>
                  <div className="text-sm text-[#6B7280]">{stat.label}</div>
                </Card>
              ))}
            </div>

            {/* My Reports */}
            <Card className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl text-[#111827]">My Reports</h2>
                <CPButton variant="primary" size="sm" onClick={() => onNavigate('report')}>
                  New Report
                </CPButton>
              </div>

              <div className="space-y-4">
                {userIssues.length === 0 ? (
                  <div className="text-center py-12">
                    <MapPin size={48} className="text-[#D1D5DB] mx-auto mb-4" />
                    <h3 className="text-lg text-[#111827] mb-2">No Reports Yet</h3>
                    <p className="text-[#6B7280] mb-6">
                      Start making a difference by reporting civic issues in your area
                    </p>
                    <CPButton variant="primary" onClick={() => onNavigate('report')}>
                      Report Your First Issue
                    </CPButton>
                  </div>
                ) : (
                  userIssues.map((issue) => (
                    <IssueCard
                      key={issue.id}
                      {...issue}
                      onClick={() => onNavigate('issue-detail', issue.id)}
                    />
                  ))
                )}
              </div>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Community Impact */}
            <Card className="p-6">
              <h3 className="text-lg text-[#111827] mb-4">Community Impact</h3>
              
              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-[#6B7280]">Issues Resolved</span>
                    <span className="text-sm text-[#111827]">{communityImpact.issuesResolved}</span>
                  </div>
                  <Progress value={75} className="h-2" />
                </div>
                
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-[#6B7280]">People Helped</span>
                    <span className="text-sm text-[#111827]">{communityImpact.peopleHelped}</span>
                  </div>
                  <Progress value={60} className="h-2" />
                </div>
                
                <div className="pt-4 border-t border-[#E5E7EB]">
                  <div className="text-center">
                    <div className="text-3xl text-[#0076FF] mb-1">#{communityImpact.rank}</div>
                    <div className="text-sm text-[#6B7280]">City Rank</div>
                  </div>
                </div>
              </div>
            </Card>

            {/* Quick Actions */}
            <Card className="p-6">
              <h3 className="text-lg text-[#111827] mb-4">Quick Actions</h3>
              <div className="space-y-2">
                <CPButton variant="outline" size="md" fullWidth onClick={() => onNavigate('map')}>
                  <MapPin size={18} className="mr-2" />
                  View Map
                </CPButton>
                <CPButton variant="outline" size="md" fullWidth onClick={() => onNavigate('impact-reports')}>
                  <TrendingUp size={18} className="mr-2" />
                  Impact Reports
                </CPButton>
              </div>
            </Card>

            {/* Map Mini View */}
            <Card className="p-4">
              <h3 className="text-sm text-[#111827] mb-3">My Reports Map</h3>
              <div className="border-2 border-[#E5E7EB] rounded-lg overflow-hidden">
                <div className="relative h-48 bg-gradient-to-br from-blue-100 to-green-100">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <MapPin size={40} className="text-[#0076FF]" />
                  </div>
                  <div className="absolute inset-0 opacity-10"
                    style={{
                      backgroundImage: 'linear-gradient(rgba(0,0,0,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.1) 1px, transparent 1px)',
                      backgroundSize: '20px 20px'
                    }}
                  />
                  {/* Mock markers */}
                  {[1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className="absolute w-3 h-3 bg-[#0076FF] rounded-full border-2 border-white"
                      style={{
                        left: `${30 + i * 20}%`,
                        top: `${40 + i * 10}%`,
                      }}
                    />
                  ))}
                </div>
              </div>
              <CPButton variant="outline" size="sm" className="w-full mt-3" onClick={() => onNavigate('map')}>
                View Full Map
              </CPButton>
            </Card>

            {/* Trending Issues */}
            <Card className="p-4">
              <h3 className="text-sm text-[#111827] mb-4">Trending in Your Area</h3>
              <div className="space-y-3">
                {allIssues.slice(0, 3).map((issue) => (
                  <div
                    key={issue.id}
                    className="p-3 border border-[#E5E7EB] rounded-lg hover:border-[#0076FF] cursor-pointer transition-colors"
                    onClick={() => onNavigate('issue-detail', issue.id)}
                  >
                    <p className="text-sm text-[#111827] line-clamp-2 mb-1">{issue.title}</p>
                    <p className="text-xs text-[#6B7280]">{issue.votes || 0} supports</p>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
