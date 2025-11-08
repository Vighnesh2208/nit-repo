import { User as UserIcon, LogOut } from 'lucide-react';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Avatar, AvatarFallback } from './ui/avatar';

interface UserIssue {
  id: string;
  title: string;
  status: 'Pending' | 'In Progress' | 'Resolved';
}

interface ProfilePageProps {
  user: {
    name: string;
    email: string;
  };
  userIssues: UserIssue[];
  onLogout: () => void;
}

export function ProfilePage({ user, userIssues, onLogout }: ProfilePageProps) {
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
        <h1 className="text-center">Your Profile</h1>
      </div>

      <div className="p-6 space-y-6 max-w-md mx-auto">
        {/* Profile Section */}
        <Card className="p-6">
          <div className="flex flex-col items-center text-center space-y-4">
            <Avatar className="w-20 h-20">
              <AvatarFallback className="bg-[#007BFF] text-white text-2xl">
                {user.name.charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            
            <div>
              <h2 className="mb-1">{user.name}</h2>
              <p className="text-gray-600 text-sm">{user.email}</p>
            </div>
          </div>
        </Card>

        {/* Reports Stats */}
        <Card className="p-6">
          <div className="text-center">
            <p className="text-gray-600 mb-2">Total Reports Made</p>
            <p className="text-[#007BFF]">{userIssues.length}</p>
          </div>
        </Card>

        {/* Your Reports Section */}
        <div>
          <h3 className="mb-4">Your Reports</h3>
          <div className="space-y-3">
            {userIssues.length === 0 ? (
              <Card className="p-6">
                <p className="text-center text-gray-500 text-sm">
                  You haven't reported any issues yet.
                </p>
              </Card>
            ) : (
              userIssues.map((issue) => (
                <Card key={issue.id} className="p-4">
                  <div className="flex items-center justify-between gap-3">
                    <p className="flex-1 truncate text-sm">{issue.title}</p>
                    <Badge className={`${getStatusColor(issue.status)} text-xs`} variant="outline">
                      {issue.status}
                    </Badge>
                  </div>
                </Card>
              ))
            )}
          </div>
        </div>

        {/* Logout Button */}
        <Button
          onClick={onLogout}
          variant="outline"
          className="w-full border-red-300 text-red-600 hover:bg-red-50"
        >
          <LogOut size={18} className="mr-2" />
          Logout
        </Button>
      </div>
    </div>
  );
}
