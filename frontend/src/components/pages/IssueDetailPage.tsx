import { useState } from 'react';
import { ArrowLeft, MapPin, Clock, ThumbsUp, Share2, CheckCircle, AlertCircle, MessageSquare, Calendar } from 'lucide-react';
import { CPButton } from '../design-system/CPButton';
import { CPInput } from '../design-system/CPInput';
import { Badge } from '../ui/badge';
import { Card } from '../ui/card';
import { Avatar, AvatarFallback } from '../ui/avatar';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { Separator } from '../ui/separator';

interface IssueDetailPageProps {
  issueId: string;
  onNavigate: (page: string) => void;
  issues: any[];
}

export function IssueDetailPage({ issueId, onNavigate, issues }: IssueDetailPageProps) {
  const [comment, setComment] = useState('');
  const [hasVoted, setHasVoted] = useState(false);
  
  const issue = issues.find(i => i.id === issueId) || issues[0];
  
  const timeline = [
    { date: 'Nov 8, 2025', status: 'Reported', description: 'Issue reported by citizen', icon: AlertCircle, color: '#FFB400' },
    { date: 'Nov 8, 2025', status: 'Acknowledged', description: 'Report received by authorities', icon: CheckCircle, color: '#0076FF' },
    { date: 'Nov 7, 2025', status: 'In Progress', description: 'Repair team assigned', icon: Clock, color: '#0076FF' },
    { date: 'Nov 6, 2025', status: 'Scheduled', description: 'Scheduled for repair', icon: Calendar, color: '#24A148' },
  ];

  const comments = [
    {
      id: '1',
      author: 'Priya Sharma',
      avatar: 'P',
      text: 'This has been an issue for weeks! Glad someone finally reported it.',
      timestamp: '2 hours ago',
    },
    {
      id: '2',
      author: 'Raj Kumar',
      avatar: 'R',
      text: 'I almost had an accident here yesterday. This needs urgent attention.',
      timestamp: '5 hours ago',
    },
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
    <div className="min-h-screen bg-[#F9FAFB]">
      {/* Header */}
      <div className="bg-white border-b border-[#E5E7EB]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <button
            onClick={() => onNavigate('map')}
            className="flex items-center gap-2 text-[#6B7280] hover:text-[#0076FF] transition-colors"
          >
            <ArrowLeft size={20} />
            <span>Back to Map</span>
          </button>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Issue Header */}
            <Card className="p-6">
              <div className="flex items-start justify-between gap-4 mb-4">
                <h1 className="text-2xl text-[#111827]">{issue.title}</h1>
                <Badge className={`${getStatusColor(issue.status)} whitespace-nowrap`} variant="outline">
                  {issue.status}
                </Badge>
              </div>

              <div className="flex flex-wrap items-center gap-4 text-sm text-[#6B7280] mb-6">
                <div className="flex items-center gap-1">
                  <MapPin size={16} />
                  <span>{issue.location}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock size={16} />
                  <span>{issue.timestamp}</span>
                </div>
              </div>

              {/* Description */}
              {issue.description && (
                <div className="mb-6">
                  <h3 className="text-sm text-[#6B7280] mb-2">Description</h3>
                  <p className="text-[#111827]">{issue.description}</p>
                </div>
              )}

              {/* Photo Carousel */}
              <div className="mb-6">
                <h3 className="text-sm text-[#6B7280] mb-3">Photos</h3>
                <div className="grid grid-cols-2 gap-4">
                  <ImageWithFallback
                    src={issue.image}
                    alt={issue.title}
                    className="w-full h-64 object-cover rounded-lg"
                  />
                  <ImageWithFallback
                    src={issue.image}
                    alt={`${issue.title} - angle 2`}
                    className="w-full h-64 object-cover rounded-lg opacity-50"
                  />
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-3">
                <CPButton
                  variant={hasVoted ? 'primary' : 'outline'}
                  size="md"
                  onClick={() => setHasVoted(!hasVoted)}
                >
                  <ThumbsUp size={18} className="mr-2" />
                  {hasVoted ? 'Supported' : 'Support'} ({(issue.votes || 0) + (hasVoted ? 1 : 0)})
                </CPButton>
                <CPButton variant="outline" size="md">
                  <Share2 size={18} className="mr-2" />
                  Share
                </CPButton>
              </div>
            </Card>

            {/* Timeline */}
            <Card className="p-6">
              <h2 className="text-xl text-[#111827] mb-6">Timeline</h2>
              <div className="space-y-4">
                {timeline.map((event, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div
                        className="w-10 h-10 rounded-full flex items-center justify-center"
                        style={{ backgroundColor: `${event.color}20`, color: event.color }}
                      >
                        <event.icon size={20} />
                      </div>
                      {index < timeline.length - 1 && (
                        <div className="w-0.5 h-full bg-[#E5E7EB] my-2" />
                      )}
                    </div>
                    <div className="flex-1 pb-4">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="text-[#111827]">{event.status}</h4>
                        <span className="text-sm text-[#6B7280]">{event.date}</span>
                      </div>
                      <p className="text-sm text-[#6B7280]">{event.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Comments */}
            <Card className="p-6">
              <h2 className="text-xl text-[#111827] mb-6">Comments ({comments.length})</h2>
              
              <div className="space-y-4 mb-6">
                {comments.map((comment) => (
                  <div key={comment.id} className="flex gap-3">
                    <Avatar>
                      <AvatarFallback className="bg-[#E5EAF0] text-[#0076FF]">
                        {comment.avatar}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm text-[#111827]">{comment.author}</span>
                        <span className="text-xs text-[#6B7280]">{comment.timestamp}</span>
                      </div>
                      <p className="text-sm text-[#6B7280]">{comment.text}</p>
                    </div>
                  </div>
                ))}
              </div>

              <Separator className="my-6" />

              <div className="flex gap-3">
                <Avatar>
                  <AvatarFallback className="bg-[#0076FF] text-white">
                    U
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <CPInput
                    placeholder="Add a comment..."
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                  />
                  <CPButton
                    variant="primary"
                    size="sm"
                    className="mt-2"
                    disabled={!comment}
                  >
                    <MessageSquare size={16} className="mr-2" />
                    Post Comment
                  </CPButton>
                </div>
              </div>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Map Snippet */}
            <Card className="p-4">
              <h3 className="text-sm text-[#111827] mb-3">Location</h3>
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
                </div>
              </div>
              <p className="text-sm text-[#6B7280] mt-3">{issue.location}</p>
              <CPButton variant="outline" size="sm" className="w-full mt-3">
                View on Map
              </CPButton>
            </Card>

            {/* Issue Details */}
            <Card className="p-4">
              <h3 className="text-sm text-[#111827] mb-4">Issue Details</h3>
              <div className="space-y-3 text-sm">
                <div>
                  <span className="text-[#6B7280]">Category:</span>
                  <p className="text-[#111827]">Road Infrastructure</p>
                </div>
                <div>
                  <span className="text-[#6B7280]">Priority:</span>
                  <Badge className="ml-2 bg-[#EF4444] text-white">High</Badge>
                </div>
                <div>
                  <span className="text-[#6B7280]">Reported by:</span>
                  <p className="text-[#111827]">Anonymous Citizen</p>
                </div>
                <div>
                  <span className="text-[#6B7280]">Issue ID:</span>
                  <p className="text-[#111827] font-mono text-xs">#{issue.id}</p>
                </div>
              </div>
            </Card>

            {/* Related Issues */}
            <Card className="p-4">
              <h3 className="text-sm text-[#111827] mb-4">Related Issues Nearby</h3>
              <div className="space-y-3">
                {issues.slice(1, 4).map((relatedIssue) => (
                  <div
                    key={relatedIssue.id}
                    className="p-3 border border-[#E5E7EB] rounded-lg hover:border-[#0076FF] cursor-pointer transition-colors"
                    onClick={() => onNavigate('issue-detail', relatedIssue.id)}
                  >
                    <p className="text-sm text-[#111827] line-clamp-2 mb-1">{relatedIssue.title}</p>
                    <p className="text-xs text-[#6B7280]">{relatedIssue.location}</p>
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
