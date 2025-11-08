import { TrendingUp, ThumbsUp, Award, Users } from 'lucide-react';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { Avatar, AvatarFallback } from '../ui/avatar';

export function TrendingIssuesWidget({ issues }: { issues: any[] }) {
  const trendingIssues = issues
    .filter(i => i.votes && i.votes > 0)
    .sort((a, b) => (b.votes || 0) - (a.votes || 0))
    .slice(0, 5);

  return (
    <Card className="p-4">
      <div className="flex items-center gap-2 mb-4">
        <TrendingUp className="text-[#EF4444]" size={20} />
        <h3 className="text-sm text-[#111827]">Trending Issues</h3>
      </div>
      <div className="space-y-3">
        {trendingIssues.map((issue, index) => (
          <div key={issue.id} className="flex items-start gap-3">
            <div className="w-6 h-6 bg-[#EF4444]/10 text-[#EF4444] rounded-full flex items-center justify-center text-xs shrink-0">
              {index + 1}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-[#111827] line-clamp-2">{issue.title}</p>
              <div className="flex items-center gap-2 mt-1">
                <ThumbsUp size={12} className="text-[#6B7280]" />
                <span className="text-xs text-[#6B7280]">{issue.votes} supports</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}

export function LocalHeroesWidget() {
  const heroes = [
    { name: 'Priya S.', reports: 45, initials: 'PS', color: '#0076FF' },
    { name: 'Raj K.', reports: 38, initials: 'RK', color: '#24A148' },
    { name: 'Anjali P.', reports: 34, initials: 'AP', color: '#FFB400' },
  ];

  return (
    <Card className="p-4">
      <div className="flex items-center gap-2 mb-4">
        <Award className="text-[#FFB400]" size={20} />
        <h3 className="text-sm text-[#111827]">Local Heroes</h3>
      </div>
      <div className="space-y-3">
        {heroes.map((hero, index) => (
          <div key={index} className="flex items-center gap-3">
            <Avatar className="w-10 h-10" style={{ backgroundColor: hero.color }}>
              <AvatarFallback className="text-white" style={{ backgroundColor: hero.color }}>
                {hero.initials}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <p className="text-sm text-[#111827]">{hero.name}</p>
              <p className="text-xs text-[#6B7280]">{hero.reports} reports</p>
            </div>
            {index === 0 && (
              <Badge className="bg-[#FFB400] text-white">🏆 Top</Badge>
            )}
          </div>
        ))}
      </div>
    </Card>
  );
}

export function CommunitySupportWidget() {
  const stats = [
    { label: 'Active Members', value: '35K+', icon: Users },
    { label: 'Issues Supported', value: '12K+', icon: ThumbsUp },
    { label: 'Communities', value: '125', icon: TrendingUp },
  ];

  return (
    <Card className="p-4">
      <h3 className="text-sm text-[#111827] mb-4">Community Impact</h3>
      <div className="grid grid-cols-3 gap-3">
        {stats.map((stat, index) => (
          <div key={index} className="text-center">
            <div className="w-10 h-10 bg-[#E5EAF0] rounded-lg flex items-center justify-center mx-auto mb-2">
              <stat.icon size={18} className="text-[#0076FF]" />
            </div>
            <div className="text-sm text-[#111827]">{stat.value}</div>
            <div className="text-xs text-[#6B7280]">{stat.label}</div>
          </div>
        ))}
      </div>
    </Card>
  );
}
