import { ArrowRight, MapPin, Users, TrendingUp, CheckCircle, Clock, BarChart3, MessageSquare, Zap, Shield } from 'lucide-react';
import { CPButton } from '../design-system/CPButton';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface LandingPageProps {
  onNavigate: (page: string) => void;
}

export function LandingPage({ onNavigate }: LandingPageProps) {
  const features = [
    {
      icon: MapPin,
      title: 'Location-Based Reporting',
      description: 'Pin exact locations of civic issues with our integrated map system',
    },
    {
      icon: Clock,
      title: 'Real-Time Tracking',
      description: 'Track the status of your reports from submission to resolution',
    },
    {
      icon: Users,
      title: 'Community Driven',
      description: 'Support issues reported by others and see trending problems',
    },
    {
      icon: BarChart3,
      title: 'Impact Analytics',
      description: 'View detailed reports and metrics on civic improvements',
    },
    {
      icon: Zap,
      title: 'AI-Powered Insights',
      description: 'Automatic categorization and priority suggestions',
    },
    {
      icon: Shield,
      title: 'Secure & Transparent',
      description: 'Your data is protected and actions are publicly trackable',
    },
  ];

  const stats = [
    { value: '12,450+', label: 'Issues Resolved' },
    { value: '35,000+', label: 'Active Citizens' },
    { value: '89%', label: 'Response Rate' },
    { value: '24hr', label: 'Avg. Response Time' },
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#0076FF] to-[#0056DD] text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
            backgroundSize: '40px 40px'
          }} />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl mb-6">
                Empower Your City, One Report at a Time
              </h1>
              <p className="text-lg md:text-xl text-blue-100 mb-8">
                Join thousands of citizens making their communities better. Report civic issues, track progress, and see real change happen.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <CPButton
                  variant="secondary"
                  size="lg"
                  onClick={() => onNavigate('signup')}
                  className="bg-white text-[#0076FF] hover:bg-gray-50"
                >
                  Get Started Free
                  <ArrowRight className="ml-2" size={20} />
                </CPButton>
                <CPButton
                  variant="outline"
                  size="lg"
                  onClick={() => onNavigate('map')}
                  className="border-white text-white hover:bg-white/10"
                >
                  View Live Map
                </CPButton>
              </div>
            </div>
            
            <div className="hidden md:block">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1759850426415-8888ea55b07b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaXR5JTIwc2t5bGluZSUyMG1vZGVybnxlbnwxfHx8fDE3NjI1MDI1OTR8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Modern city skyline"
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* KPI Strip */}
      <section className="bg-[#F9FAFB] border-y border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl text-[#0076FF] mb-2">{stat.value}</div>
                <div className="text-sm md:text-base text-[#6B7280]">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl text-[#111827] mb-4">
              Everything You Need to Drive Change
            </h2>
            <p className="text-lg text-[#6B7280] max-w-2xl mx-auto">
              Our platform provides powerful tools to make civic engagement simple, transparent, and effective.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="p-6 rounded-xl border border-[#E5E7EB] hover:border-[#0076FF] hover:shadow-lg transition-all duration-200"
              >
                <div className="w-12 h-12 bg-[#E5EAF0] rounded-lg flex items-center justify-center mb-4">
                  <feature.icon className="text-[#0076FF]" size={24} />
                </div>
                <h3 className="text-xl text-[#111827] mb-2">{feature.title}</h3>
                <p className="text-[#6B7280]">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-[#F9FAFB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl text-[#111827] mb-4">
              How CityPulse Works
            </h2>
            <p className="text-lg text-[#6B7280]">
              Simple, fast, and effective civic reporting in four easy steps
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: 1, title: 'Spot an Issue', description: 'Notice a problem in your community' },
              { step: 2, title: 'Report It', description: 'Submit details, photos, and location' },
              { step: 3, title: 'Track Progress', description: 'Follow updates as authorities respond' },
              { step: 4, title: 'See Change', description: 'Watch your community improve' },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="w-16 h-16 bg-[#0076FF] text-white rounded-full flex items-center justify-center text-2xl mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="text-xl text-[#111827] mb-2">{item.title}</h3>
                <p className="text-[#6B7280]">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-[#0076FF] to-[#0056DD] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl mb-6">
            Ready to Make a Difference?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Join thousands of active citizens and start improving your community today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <CPButton
              variant="secondary"
              size="lg"
              onClick={() => onNavigate('signup')}
              className="bg-white text-[#0076FF] hover:bg-gray-50"
            >
              Create Free Account
            </CPButton>
            <CPButton
              variant="outline"
              size="lg"
              onClick={() => onNavigate('map')}
              className="border-white text-white hover:bg-white/10"
            >
              Explore Map
            </CPButton>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#111827] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-[#0076FF] rounded-lg flex items-center justify-center">
                  <span className="text-white">📍</span>
                </div>
                <span className="text-lg">CityPulse</span>
              </div>
              <p className="text-gray-400 text-sm">
                Empowering communities through civic engagement and transparency.
              </p>
            </div>
            
            <div>
              <h4 className="mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-white transition-colors">API</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">About</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Privacy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Security</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-400">
            <p>&copy; 2025 CityPulse. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
