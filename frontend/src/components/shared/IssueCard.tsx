import { MapPin, ThumbsUp, Clock, TrendingUp } from 'lucide-react';
import { Badge } from '../ui/badge';
import { Card } from '../ui/card';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface IssueCardProps {
  id: string;
  title: string;
  description?: string;
  status: 'Pending' | 'In Progress' | 'Resolved';
  location: string;
  timestamp: string;
  image: string;
  votes?: number;
  trending?: boolean;
  onClick?: () => void;
}

export function IssueCard({
  id,
  title,
  description,
  status,
  location,
  timestamp,
  image,
  votes = 0,
  trending = false,
  onClick,
}: IssueCardProps) {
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
    <Card
      className="overflow-hidden hover:shadow-lg transition-all duration-200 cursor-pointer border border-[#E5E7EB]"
      onClick={onClick}
      role="button"
      tabIndex={0}
      aria-label={`Issue: ${title}`}
    >
      <div className="flex gap-4 p-4">
        {/* Image Thumbnail */}
        <div className="flex-shrink-0 relative">
          <ImageWithFallback
            src={image}
            alt={title}
            className="w-24 h-24 object-cover rounded-lg"
          />
          {trending && (
            <div className="absolute -top-2 -right-2 bg-[#EF4444] text-white rounded-full p-1">
              <TrendingUp size={14} />
            </div>
          )}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-2">
            <h3 className="line-clamp-2 text-[#111827]">{title}</h3>
            <Badge className={`${getStatusColor(status)} text-xs whitespace-nowrap`} variant="outline">
              {status}
            </Badge>
          </div>
          
          {description && (
            <p className="text-sm text-[#6B7280] line-clamp-2 mb-2">{description}</p>
          )}
          
          <div className="flex items-center gap-3 text-sm text-[#6B7280]">
            <div className="flex items-center gap-1">
              <MapPin size={14} />
              <span className="truncate">{location}</span>
            </div>
            
            <div className="flex items-center gap-1">
              <Clock size={14} />
              <span className="whitespace-nowrap">{timestamp}</span>
            </div>
          </div>
          
          {votes > 0 && (
            <div className="flex items-center gap-1 mt-2 text-[#0076FF]">
              <ThumbsUp size={14} />
              <span className="text-sm">{votes} supports</span>
            </div>
          )}
        </div>
      </div>
    </Card>
  );
}
