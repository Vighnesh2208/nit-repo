import { useState } from 'react';
import { Filter, Plus, X, ChevronDown } from 'lucide-react';
import { CPButton } from '../design-system/CPButton';
import { IssueCard } from '../shared/IssueCard';
import { Badge } from '../ui/badge';
import { Checkbox } from '../ui/checkbox';
import { Label } from '../ui/label';

interface MapPageProps {
  onNavigate: (page: string, issueId?: string) => void;
  issues: any[];
}

export function MapPage({ onNavigate, issues }: MapPageProps) {
  const [filterOpen, setFilterOpen] = useState(true);
  const [selectedStatuses, setSelectedStatuses] = useState<string[]>(['Pending', 'In Progress', 'Resolved']);
  const [selectedCategories, setSelectedCategories] = useState<string[]>(['all']);
  const [hoveredMarker, setHoveredMarker] = useState<string | null>(null);

  const categories = ['All', 'Pothole', 'Streetlight', 'Garbage', 'Water Leak', 'Other'];
  
  const mapMarkers = issues.map((issue, index) => ({
    id: issue.id,
    lat: 15.2993 + (index * 0.01) - 0.02,
    lng: 74.124 + (index * 0.01) - 0.015,
    status: issue.status,
  }));

  const getMarkerColor = (status: string) => {
    switch (status) {
      case 'Resolved':
        return '#24A148';
      case 'In Progress':
        return '#FFB400';
      case 'Pending':
        return '#EF4444';
      default:
        return '#6B7280';
    }
  };

  const toggleStatus = (status: string) => {
    setSelectedStatuses(prev =>
      prev.includes(status) ? prev.filter(s => s !== status) : [...prev, status]
    );
  };

  return (
    <div className="flex h-[calc(100vh-4rem)] overflow-hidden">
      {/* Filters Sidebar */}
      <div className={`bg-white border-r border-[#E5E7EB] transition-all duration-300 ${
        filterOpen ? 'w-80' : 'w-0'
      } overflow-hidden`}>
        <div className="p-4 space-y-6 h-full overflow-y-auto">
          <div className="flex items-center justify-between">
            <h3 className="text-[#111827]">Filters</h3>
            <button
              onClick={() => setFilterOpen(false)}
              className="lg:hidden p-1 hover:bg-[#F9FAFB] rounded"
              aria-label="Close filters"
            >
              <X size={20} />
            </button>
          </div>

          {/* Status Filter */}
          <div>
            <Label className="mb-3 block">Status</Label>
            <div className="space-y-2">
              {['Pending', 'In Progress', 'Resolved'].map((status) => (
                <div key={status} className="flex items-center space-x-2">
                  <Checkbox
                    id={status}
                    checked={selectedStatuses.includes(status)}
                    onCheckedChange={() => toggleStatus(status)}
                  />
                  <label
                    htmlFor={status}
                    className="text-sm text-[#6B7280] cursor-pointer flex items-center gap-2"
                  >
                    <div className={`w-3 h-3 rounded-full`} style={{ backgroundColor: getMarkerColor(status) }} />
                    {status}
                  </label>
                </div>
              ))}
            </div>
          </div>

          {/* Category Filter */}
          <div>
            <Label className="mb-3 block">Category</Label>
            <div className="space-y-2">
              {categories.map((category) => (
                <div key={category} className="flex items-center space-x-2">
                  <Checkbox
                    id={category}
                    checked={selectedCategories.includes(category.toLowerCase())}
                    onCheckedChange={() => {
                      const cat = category.toLowerCase();
                      setSelectedCategories(prev =>
                        prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]
                      );
                    }}
                  />
                  <label htmlFor={category} className="text-sm text-[#6B7280] cursor-pointer">
                    {category}
                  </label>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Issues */}
          <div>
            <Label className="mb-3 block">Recent Reports</Label>
            <div className="space-y-3">
              {issues.slice(0, 3).map((issue) => (
                <div
                  key={issue.id}
                  className="p-3 border border-[#E5E7EB] rounded-lg hover:border-[#0076FF] cursor-pointer transition-colors"
                  onClick={() => onNavigate('issue-detail', issue.id)}
                >
                  <p className="text-sm text-[#111827] line-clamp-2 mb-1">{issue.title}</p>
                  <p className="text-xs text-[#6B7280]">{issue.location}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Map Area */}
      <div className="flex-1 relative">
        {/* Filter Toggle Button (Mobile) */}
        {!filterOpen && (
          <button
            onClick={() => setFilterOpen(true)}
            className="absolute top-4 left-4 z-10 bg-white p-3 rounded-lg shadow-lg border border-[#E5E7EB] hover:bg-[#F9FAFB]"
            aria-label="Open filters"
          >
            <Filter size={20} className="text-[#6B7280]" />
          </button>
        )}

        {/* Mock Map */}
        <div className="w-full h-full bg-gradient-to-br from-blue-50 to-green-50 relative">
          {/* Map Grid Pattern */}
          <div className="absolute inset-0 opacity-20"
            style={{
              backgroundImage: 'linear-gradient(rgba(0,0,0,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.1) 1px, transparent 1px)',
              backgroundSize: '40px 40px'
            }}
          />

          {/* Map Markers */}
          {mapMarkers.map((marker) => (
            <div
              key={marker.id}
              className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group"
              style={{
                left: `${((marker.lng - 74.11) / 0.03) * 100}%`,
                top: `${((15.31 - marker.lat) / 0.03) * 100}%`,
              }}
              onMouseEnter={() => setHoveredMarker(marker.id)}
              onMouseLeave={() => setHoveredMarker(null)}
              onClick={() => {
                const issue = issues.find(i => i.id === marker.id);
                if (issue) onNavigate('issue-detail', issue.id);
              }}
            >
              <div
                className="w-6 h-6 rounded-full border-2 border-white shadow-lg group-hover:scale-125 transition-transform"
                style={{ backgroundColor: getMarkerColor(marker.status) }}
              />
              <div
                className="w-3 h-3 rounded-full absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 animate-ping"
                style={{ backgroundColor: getMarkerColor(marker.status), opacity: 0.5 }}
              />
            </div>
          ))}

          {/* Marker Preview Card */}
          {hoveredMarker && (
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 max-w-md w-full mx-4 z-20">
              {issues.filter(i => i.id === hoveredMarker).map(issue => (
                <IssueCard
                  key={issue.id}
                  {...issue}
                  onClick={() => onNavigate('issue-detail', issue.id)}
                />
              ))}
            </div>
          )}

          {/* Map Legend */}
          <div className="absolute bottom-4 right-4 bg-white p-4 rounded-lg shadow-lg border border-[#E5E7EB]">
            <h4 className="text-sm mb-3 text-[#111827]">Legend</h4>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-[#EF4444]" />
                <span className="text-[#6B7280]">Pending</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-[#FFB400]" />
                <span className="text-[#6B7280]">In Progress</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-[#24A148]" />
                <span className="text-[#6B7280]">Resolved</span>
              </div>
            </div>
          </div>
        </div>

        {/* FAB - Report Issue */}
        <button
          onClick={() => onNavigate('report')}
          className="fixed bottom-8 right-8 bg-[#0076FF] text-white rounded-full p-4 shadow-2xl hover:bg-[#0066DD] transition-all hover:scale-110 flex items-center gap-2 group"
          aria-label="Report new issue"
        >
          <Plus size={24} />
          <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 whitespace-nowrap">
            Report Issue
          </span>
        </button>
      </div>
    </div>
  );
}
