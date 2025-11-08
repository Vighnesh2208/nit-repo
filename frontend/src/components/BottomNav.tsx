import { Home, MapPin, User } from 'lucide-react';

interface BottomNavProps {
  activeTab: 'home' | 'report' | 'profile';
  onTabChange: (tab: 'home' | 'report' | 'profile') => void;
}

export function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 safe-area-bottom">
      <div className="max-w-md mx-auto flex justify-around items-center h-16">
        <button
          onClick={() => onTabChange('home')}
          className={`flex flex-col items-center justify-center flex-1 h-full transition-colors ${
            activeTab === 'home' ? 'text-[#007BFF]' : 'text-gray-500'
          }`}
        >
          <Home size={24} />
          <span className="text-xs mt-1">Home</span>
        </button>
        
        <button
          onClick={() => onTabChange('report')}
          className={`flex flex-col items-center justify-center flex-1 h-full transition-colors ${
            activeTab === 'report' ? 'text-[#007BFF]' : 'text-gray-500'
          }`}
        >
          <MapPin size={24} />
          <span className="text-xs mt-1">Report</span>
        </button>
        
        <button
          onClick={() => onTabChange('profile')}
          className={`flex flex-col items-center justify-center flex-1 h-full transition-colors ${
            activeTab === 'profile' ? 'text-[#007BFF]' : 'text-gray-500'
          }`}
        >
          <User size={24} />
          <span className="text-xs mt-1">Profile</span>
        </button>
      </div>
    </div>
  );
}
