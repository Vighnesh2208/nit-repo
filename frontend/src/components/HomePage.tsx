import { Clock, MapPin as MapPinIcon, Plus } from 'lucide-react';
import { Badge } from './ui/badge';
import { Card } from './ui/card';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface Issue {
  id: string;
  title: string;
  status: 'Pending' | 'In Progress' | 'Resolved';
  location: string;
  timestamp: string;
  image: string;
}

interface HomePageProps {
  onReportClick: () => void;
  issues: Issue[];
}

export function HomePage({ onReportClick, issues }: HomePageProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Resolved':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'In Progress':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'Pending':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      {/* Header */}
      <div className="bg-[#007BFF] text-white p-6 shadow-md">
        <h1 className="text-center">CityPulse – City Reports</h1>
      </div>

      {/* Issues List */}
      <div className="p-4 space-y-4 max-w-md mx-auto">
        {issues.map((issue) => (
          <Card key={issue.id} className="overflow-hidden hover:shadow-lg transition-shadow">
            <div className="flex gap-4 p-4">
              {/* Image Thumbnail */}
              <div className="flex-shrink-0">
                <ImageWithFallback
                  src={issue.image}
                  alt={issue.title}
                  className="w-20 h-20 object-cover rounded-lg"
                />
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <h3 className="truncate mb-2">{issue.title}</h3>
                
                <Badge className={`mb-2 ${getStatusColor(issue.status)}`} variant="outline">
                  {issue.status}
                </Badge>
                
                <div className="flex items-center gap-1 text-gray-600 text-sm mb-1">
                  <MapPinIcon size={14} />
                  <span className="truncate">{issue.location}</span>
                </div>
                
                <div className="flex items-center gap-1 text-gray-500 text-xs">
                  <Clock size={12} />
                  <span>{issue.timestamp}</span>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Floating Action Button */}
      <button
        onClick={onReportClick}
        className="fixed bottom-20 right-6 bg-[#007BFF] text-white rounded-full p-4 shadow-lg hover:bg-[#0056b3] transition-colors flex items-center gap-2"
      >
        <Plus size={24} />
        <span className="pr-2">Report Issue</span>
      </button>
    </div>
  );
}
