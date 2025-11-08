import { useState } from 'react';
import { Header } from './components/layout/Header';
import { LandingPage } from './components/pages/LandingPage';
import { MapPage } from './components/pages/MapPage';
import { ReportFlowModal } from './components/pages/ReportFlowModal';
import { IssueDetailPage } from './components/pages/IssueDetailPage';
import { CitizenDashboard } from './components/pages/CitizenDashboard';
import { AdminDashboard } from './components/pages/AdminDashboard';
import { LoginPage } from './components/pages/LoginPage';
import { SignupPage } from './components/pages/SignupPage';
import { ImpactReportsPage } from './components/pages/ImpactReportsPage';
import { StyleGuidePage } from './components/pages/StyleGuidePage';
import { toast } from 'sonner@2.0.3';
import { Toaster } from './components/ui/sonner';

interface Issue {
  id: string;
  title: string;
  description?: string;
  status: 'Pending' | 'In Progress' | 'Resolved';
  location: string;
  timestamp: string;
  image: string;
  votes?: number;
  trending?: boolean;
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<string>('landing');
  const [selectedIssueId, setSelectedIssueId] = useState<string | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userRole, setUserRole] = useState<'citizen' | 'admin' | null>(null);
  const [reportModalOpen, setReportModalOpen] = useState(false);

  // Mock data for all issues
  const [allIssues, setAllIssues] = useState<Issue[]>([
    {
      id: '1',
      title: 'Large pothole on MG Road causing traffic issues',
      description: 'Deep pothole approximately 2 feet wide affecting vehicle movement',
      status: 'In Progress',
      location: 'Margao, Goa',
      timestamp: '2 hours ago',
      image: 'https://images.unsplash.com/photo-1709934730506-fba12664d4e4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3Rob2xlJTIwcm9hZCUyMGRhbWFnZXxlbnwxfHx8fDE3NjI1ODE4NDN8MA&ixlib=rb-4.1.0&q=80&w=1080',
      votes: 45,
      trending: true,
    },
    {
      id: '2',
      title: 'Broken streetlight at Park Avenue junction',
      description: 'Streetlight not working for past 3 days, creating safety concerns',
      status: 'Pending',
      location: 'Panaji, Goa',
      timestamp: '5 hours ago',
      image: 'https://images.unsplash.com/photo-1675196395051-cea90e1642b2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicm9rZW4lMjBzdHJlZXRsaWdodHxlbnwxfHx8fDE3NjI1OTAzMTB8MA&ixlib=rb-4.1.0&q=80&w=1080',
      votes: 23,
    },
    {
      id: '3',
      title: 'Garbage overflow near Municipal Market',
      description: 'Bins overflowing for 2 days, needs immediate attention',
      status: 'Resolved',
      location: 'Vasco, Goa',
      timestamp: '1 day ago',
      image: 'https://images.unsplash.com/photo-1762187547870-83fbeef1afcf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYXJiYWdlJTIwb3ZlcmZsb3clMjB0cmFzaHxlbnwxfHx8fDE3NjI1OTI4OTR8MA&ixlib=rb-4.1.0&q=80&w=1080',
      votes: 12,
    },
    {
      id: '4',
      title: 'Water leak on Main Street pipeline',
      description: 'Continuous water leak wasting resources',
      status: 'Pending',
      location: 'Mapusa, Goa',
      timestamp: '3 hours ago',
      image: 'https://images.unsplash.com/photo-1720889589894-497c4f4f569e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3YXRlciUyMGxlYWslMjBwaXBlfGVufDF8fHx8MTc2MjU5Mjg5NXww&ixlib=rb-4.1.0&q=80&w=1080',
      votes: 34,
      trending: true,
    },
    {
      id: '5',
      title: 'Damaged sidewalk near St. Xavier School',
      description: 'Cracked pavement posing risk to pedestrians',
      status: 'In Progress',
      location: 'Ponda, Goa',
      timestamp: '6 hours ago',
      image: 'https://images.unsplash.com/photo-1713831211206-48dcd6aeafd9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaXR5JTIwc3RyZWV0JTIwdXJiYW58ZW58MXx8fHwxNzYyNTcwNTk3fDA&ixlib=rb-4.1.0&q=80&w=1080',
      votes: 18,
    },
  ]);

  // User's reported issues (for demo, showing first 3 issues as user's)
  const userIssues = allIssues.slice(0, 3);

  const handleNavigate = (page: string, issueId?: string) => {
    setCurrentPage(page);
    if (issueId) {
      setSelectedIssueId(issueId);
    }

    // Check if page requires authentication
    const protectedPages = ['citizen-dashboard', 'admin-dashboard', 'map', 'impact-reports'];
    if (protectedPages.includes(page) && !isAuthenticated) {
      setCurrentPage('login');
      toast.error('Please sign in to access this page');
      return;
    }

    // Special handling for report page
    if (page === 'report') {
      if (!isAuthenticated) {
        setCurrentPage('login');
        toast.error('Please sign in to report an issue');
        return;
      }
      setReportModalOpen(true);
      return;
    }
  };

  const handleLogin = (role: 'citizen' | 'admin') => {
    setIsAuthenticated(true);
    setUserRole(role);
    toast.success('Successfully signed in!');
    
    // Redirect based on role
    if (role === 'admin') {
      setCurrentPage('admin-dashboard');
    } else {
      setCurrentPage('citizen-dashboard');
    }
  };

  const handleSignup = () => {
    setIsAuthenticated(true);
    setUserRole('citizen');
    toast.success('Account created successfully!');
    setCurrentPage('citizen-dashboard');
  };

  const handleReportSubmit = (newReport: any) => {
    const issue: Issue = {
      id: Date.now().toString(),
      title: newReport.title,
      description: newReport.description,
      status: 'Pending',
      location: newReport.location.name,
      timestamp: 'Just now',
      image: newReport.image || 'https://images.unsplash.com/photo-1713831211206-48dcd6aeafd9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaXR5JTIwc3RyZWV0JTIwdXJiYW58ZW58MXx8fHwxNzYyNTcwNTk3fDA&ixlib=rb-4.1.0&q=80&w=1080',
      votes: 0,
    };
    
    setAllIssues([issue, ...allIssues]);
    setReportModalOpen(false);
    
    toast.success('Issue reported successfully!', {
      description: 'Local authorities have been notified.',
    });
    
    // Navigate to the new issue detail page
    setTimeout(() => {
      handleNavigate('issue-detail', issue.id);
    }, 1000);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'landing':
        return <LandingPage onNavigate={handleNavigate} />;
      
      case 'map':
        return <MapPage onNavigate={handleNavigate} issues={allIssues} />;
      
      case 'issue-detail':
        return (
          <IssueDetailPage
            issueId={selectedIssueId || allIssues[0].id}
            onNavigate={handleNavigate}
            issues={allIssues}
          />
        );
      
      case 'citizen-dashboard':
        return (
          <CitizenDashboard
            onNavigate={handleNavigate}
            userIssues={userIssues}
            allIssues={allIssues}
          />
        );
      
      case 'admin-dashboard':
        return <AdminDashboard onNavigate={handleNavigate} allIssues={allIssues} />;
      
      case 'impact-reports':
        return <ImpactReportsPage onNavigate={handleNavigate} />;
      
      case 'login':
        return <LoginPage onNavigate={handleNavigate} onLogin={handleLogin} />;
      
      case 'signup':
        return <SignupPage onNavigate={handleNavigate} onSignup={handleSignup} />;
      
      case 'style-guide':
        return <StyleGuidePage />;
      
      default:
        return <LandingPage onNavigate={handleNavigate} />;
    }
  };

  const showHeader = !['login', 'signup'].includes(currentPage);

  return (
    <div className="min-h-screen bg-white">
      <Toaster position="top-right" />
      
      {showHeader && (
        <Header
          onNavigate={handleNavigate}
          currentPage={currentPage}
          isAuthenticated={isAuthenticated}
          userRole={userRole}
        />
      )}

      {renderPage()}

      {/* Report Flow Modal */}
      <ReportFlowModal
        isOpen={reportModalOpen}
        onClose={() => setReportModalOpen(false)}
        onSubmit={handleReportSubmit}
      />

      {/* Quick Access to Style Guide (Dev Only) */}
      {process.env.NODE_ENV === 'development' && (
        <button
          onClick={() => handleNavigate('style-guide')}
          className="fixed bottom-4 left-4 bg-purple-600 text-white px-4 py-2 rounded-lg shadow-lg hover:bg-purple-700 transition-colors text-sm z-50"
          title="View Style Guide"
        >
          📋 Style Guide
        </button>
      )}
    </div>
  );
}
