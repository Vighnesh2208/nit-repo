import { useState } from 'react';
import { Search, Menu, X, User, Bell } from 'lucide-react';
import { CPButton } from '../design-system/CPButton';
import { CPInput } from '../design-system/CPInput';
import { Avatar, AvatarFallback } from '../ui/avatar';

interface HeaderProps {
  onNavigate: (page: string) => void;
  currentPage: string;
  isAuthenticated?: boolean;
  userRole?: 'citizen' | 'admin' | null;
}

export function Header({ onNavigate, currentPage, isAuthenticated = false, userRole = null }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const navItems = isAuthenticated 
    ? [
        { label: 'Home', page: 'landing' },
        { label: 'Map', page: 'map' },
        { label: 'Reports', page: 'impact-reports' },
        { label: userRole === 'admin' ? 'Dashboard' : 'My Dashboard', page: userRole === 'admin' ? 'admin-dashboard' : 'citizen-dashboard' },
      ]
    : [
        { label: 'Home', page: 'landing' },
        { label: 'Features', page: 'landing' },
        { label: 'About', page: 'landing' },
      ];

  return (
    <header className="bg-white border-b border-[#E5E7EB] sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => onNavigate('landing')}>
            <div className="w-10 h-10 bg-gradient-to-br from-[#0076FF] to-[#0056DD] rounded-lg flex items-center justify-center">
              <span className="text-white text-xl">📍</span>
            </div>
            <span className="text-xl text-[#111827]">CityPulse</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <button
                key={item.page}
                onClick={() => onNavigate(item.page)}
                className={`text-sm transition-colors hover:text-[#0076FF] ${
                  currentPage === item.page ? 'text-[#0076FF]' : 'text-[#6B7280]'
                }`}
                aria-label={`Navigate to ${item.label}`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-3">
            {/* Search */}
            {isAuthenticated && (
              <>
                <button 
                  onClick={() => setSearchOpen(!searchOpen)}
                  className="p-2 text-[#6B7280] hover:text-[#0076FF] hover:bg-[#F9FAFB] rounded-lg transition-colors"
                  aria-label="Search"
                >
                  <Search size={20} />
                </button>
                
                {/* Notifications */}
                <button 
                  className="p-2 text-[#6B7280] hover:text-[#0076FF] hover:bg-[#F9FAFB] rounded-lg transition-colors relative"
                  aria-label="Notifications"
                >
                  <Bell size={20} />
                  <span className="absolute top-1 right-1 w-2 h-2 bg-[#EF4444] rounded-full"></span>
                </button>

                {/* Avatar */}
                <Avatar className="cursor-pointer" onClick={() => onNavigate(userRole === 'admin' ? 'admin-dashboard' : 'citizen-dashboard')}>
                  <AvatarFallback className="bg-[#0076FF] text-white">
                    <User size={18} />
                  </AvatarFallback>
                </Avatar>
              </>
            )}
            
            {!isAuthenticated && (
              <>
                <CPButton variant="ghost" size="sm" onClick={() => onNavigate('login')}>
                  Sign In
                </CPButton>
                <CPButton variant="primary" size="sm" onClick={() => onNavigate('signup')}>
                  Get Started
                </CPButton>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-[#6B7280] hover:text-[#0076FF] rounded-lg"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Search Bar (Desktop) */}
        {searchOpen && isAuthenticated && (
          <div className="hidden md:block pb-4">
            <CPInput
              type="search"
              placeholder="Search issues, locations..."
              className="max-w-md"
            />
          </div>
        )}
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#E5E7EB] bg-white">
          <nav className="px-4 py-4 space-y-3">
            {navItems.map((item) => (
              <button
                key={item.page}
                onClick={() => {
                  onNavigate(item.page);
                  setMobileMenuOpen(false);
                }}
                className={`block w-full text-left px-4 py-2 rounded-lg transition-colors ${
                  currentPage === item.page 
                    ? 'bg-[#E5EAF0] text-[#0076FF]' 
                    : 'text-[#6B7280] hover:bg-[#F9FAFB]'
                }`}
              >
                {item.label}
              </button>
            ))}
            
            {!isAuthenticated && (
              <div className="pt-3 space-y-2 border-t border-[#E5E7EB]">
                <CPButton variant="outline" size="md" fullWidth onClick={() => onNavigate('login')}>
                  Sign In
                </CPButton>
                <CPButton variant="primary" size="md" fullWidth onClick={() => onNavigate('signup')}>
                  Get Started
                </CPButton>
              </div>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
