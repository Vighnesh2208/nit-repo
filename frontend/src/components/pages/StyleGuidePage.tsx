import { Copy, Check, Download } from 'lucide-react';
import { useState } from 'react';
import { CPButton } from '../design-system/CPButton';
import { CPInput } from '../design-system/CPInput';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { Separator } from '../ui/separator';
import { AIBadge } from '../shared/AIBadge';

export function StyleGuidePage() {
  const [copiedColor, setCopiedColor] = useState<string | null>(null);

  const colors = [
    { name: 'Primary Blue', value: '#0076FF', var: '--color-primary-blue' },
    { name: 'Success Green', value: '#24A148', var: '--color-success-green' },
    { name: 'Warning Amber', value: '#FFB400', var: '--color-warning-amber' },
    { name: 'Neutral Background', value: '#E5EAF0', var: '--color-neutral-bg' },
    { name: 'Danger Red', value: '#EF4444', var: '--color-danger-red' },
  ];

  const typography = [
    { name: 'H1 Heading', element: 'h1', sample: 'The quick brown fox' },
    { name: 'H2 Heading', element: 'h2', sample: 'The quick brown fox' },
    { name: 'H3 Heading', element: 'h3', sample: 'The quick brown fox' },
    { name: 'Body Text', element: 'p', sample: 'The quick brown fox jumps over the lazy dog' },
  ];

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedColor(id);
    setTimeout(() => setCopiedColor(null), 2000);
  };

  return (
    <div className="min-h-screen bg-[#F9FAFB] py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl text-[#111827] mb-2">CityPulse Design System</h1>
          <p className="text-lg text-[#6B7280]">
            Complete design tokens, components, and implementation guide
          </p>
        </div>

        {/* Design Tokens */}
        <Card className="p-6 mb-8">
          <h2 className="text-2xl text-[#111827] mb-6">Color Palette</h2>
          <div className="grid md:grid-cols-5 gap-4 mb-6">
            {colors.map((color) => (
              <div key={color.value} className="space-y-2">
                <div
                  className="w-full h-24 rounded-lg shadow-sm border border-[#E5E7EB] cursor-pointer hover:scale-105 transition-transform"
                  style={{ backgroundColor: color.value }}
                  onClick={() => copyToClipboard(color.value, color.value)}
                />
                <div>
                  <p className="text-sm text-[#111827]">{color.name}</p>
                  <div className="flex items-center justify-between">
                    <code className="text-xs text-[#6B7280] font-mono">{color.value}</code>
                    {copiedColor === color.value ? (
                      <Check size={14} className="text-[#24A148]" />
                    ) : (
                      <Copy
                        size={14}
                        className="text-[#9CA3AF] cursor-pointer hover:text-[#6B7280]"
                        onClick={() => copyToClipboard(color.value, color.value)}
                      />
                    )}
                  </div>
                  <code className="text-xs text-[#9CA3AF] font-mono">{color.var}</code>
                </div>
              </div>
            ))}
          </div>

          <Separator className="my-6" />

          <h3 className="text-lg text-[#111827] mb-4">Status Colors</h3>
          <div className="grid md:grid-cols-3 gap-4">
            {[
              { label: 'Pending', bg: '#FFB400', text: 'Issues awaiting action' },
              { label: 'In Progress', bg: '#0076FF', text: 'Issues being addressed' },
              { label: 'Resolved', bg: '#24A148', text: 'Completed issues' },
            ].map((status) => (
              <div key={status.label} className="p-4 border border-[#E5E7EB] rounded-lg">
                <Badge
                  className="mb-2"
                  style={{ backgroundColor: `${status.bg}20`, color: status.bg, border: `1px solid ${status.bg}40` }}
                >
                  {status.label}
                </Badge>
                <p className="text-sm text-[#6B7280]">{status.text}</p>
              </div>
            ))}
          </div>
        </Card>

        {/* Typography */}
        <Card className="p-6 mb-8">
          <h2 className="text-2xl text-[#111827] mb-2">Typography</h2>
          <p className="text-[#6B7280] mb-6">
            Font Family: <code className="px-2 py-1 bg-[#F3F4F6] rounded text-sm font-mono">Inter</code>
          </p>
          
          <div className="space-y-6">
            {typography.map((type) => {
              const Element = type.element as keyof JSX.IntrinsicElements;
              return (
                <div key={type.name} className="pb-6 border-b border-[#E5E7EB] last:border-0">
                  <div className="flex items-baseline justify-between mb-3">
                    <span className="text-sm text-[#6B7280]">{type.name}</span>
                    <code className="text-xs text-[#6B7280] font-mono">&lt;{type.element}&gt;</code>
                  </div>
                  <Element>{type.sample}</Element>
                </div>
              );
            })}
          </div>
        </Card>

        {/* Buttons */}
        <Card className="p-6 mb-8">
          <h2 className="text-2xl text-[#111827] mb-6">Buttons</h2>
          
          <div className="space-y-6">
            {['primary', 'secondary', 'outline', 'ghost', 'danger'].map((variant) => (
              <div key={variant} className="pb-6 border-b border-[#E5E7EB] last:border-0">
                <p className="text-sm text-[#6B7280] mb-3 capitalize">{variant} Variant</p>
                <div className="flex flex-wrap items-center gap-4">
                  <CPButton variant={variant as any} size="sm">
                    Small
                  </CPButton>
                  <CPButton variant={variant as any} size="md">
                    Medium
                  </CPButton>
                  <CPButton variant={variant as any} size="lg">
                    Large
                  </CPButton>
                  <CPButton variant={variant as any} size="md" disabled>
                    Disabled
                  </CPButton>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Input Components */}
        <Card className="p-6 mb-8">
          <h2 className="text-2xl text-[#111827] mb-6">Form Inputs</h2>
          
          <div className="space-y-6 max-w-md">
            <div>
              <p className="text-sm text-[#6B7280] mb-3">Default Input</p>
              <CPInput placeholder="Enter text..." />
            </div>

            <div>
              <p className="text-sm text-[#6B7280] mb-3">Input with Error</p>
              <CPInput
                placeholder="Invalid input..."
                error
                helperText="This field is required"
              />
            </div>

            <div>
              <p className="text-sm text-[#6B7280] mb-3">Input with Helper Text</p>
              <CPInput
                placeholder="With helper text..."
                helperText="This is some helpful information"
              />
            </div>
          </div>
        </Card>

        {/* Components */}
        <Card className="p-6 mb-8">
          <h2 className="text-2xl text-[#111827] mb-6">Component Examples</h2>
          
          <div className="space-y-8">
            <div>
              <h3 className="text-lg text-[#111827] mb-4">Status Badges</h3>
              <div className="flex flex-wrap gap-3">
                <Badge className="bg-[#FFB400]/10 text-[#FFB400] border-[#FFB400]/20" variant="outline">
                  Pending
                </Badge>
                <Badge className="bg-[#0076FF]/10 text-[#0076FF] border-[#0076FF]/20" variant="outline">
                  In Progress
                </Badge>
                <Badge className="bg-[#24A148]/10 text-[#24A148] border-[#24A148]/20" variant="outline">
                  Resolved
                </Badge>
                <Badge className="bg-[#0076FF] text-white">
                  Primary
                </Badge>
                <Badge className="bg-[#E5EAF0] text-[#111827]">
                  Secondary
                </Badge>
              </div>
            </div>

            <Separator />

            <div>
              <h3 className="text-lg text-[#111827] mb-4">AI Badge Component</h3>
              <div className="grid md:grid-cols-2 gap-4 max-w-2xl">
                <AIBadge suggestedCategory="Road Infrastructure" priority="High" confidence={85} />
                <AIBadge suggestedCategory="Public Utilities" priority="Medium" confidence={72} />
              </div>
            </div>
          </div>
        </Card>

        {/* Implementation Guide */}
        <Card className="p-6 mb-8">
          <h2 className="text-2xl text-[#111827] mb-6">Implementation Guide</h2>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-lg text-[#111827] mb-3">Installation</h3>
              <div className="bg-[#111827] text-white p-4 rounded-lg font-mono text-sm overflow-x-auto">
                <code>npm install react tailwindcss lucide-react recharts</code>
              </div>
            </div>

            <div>
              <h3 className="text-lg text-[#111827] mb-3">Component Usage</h3>
              <div className="bg-[#F3F4F6] p-4 rounded-lg overflow-x-auto">
                <pre className="text-sm font-mono text-[#111827]">
{`import { CPButton } from './components/design-system/CPButton';

function MyComponent() {
  return (
    <CPButton variant="primary" size="md">
      Click Me
    </CPButton>
  );
}`}
                </pre>
              </div>
            </div>

            <div>
              <h3 className="text-lg text-[#111827] mb-3">Design Tokens</h3>
              <p className="text-[#6B7280] mb-3">
                All design tokens are defined in <code className="px-2 py-1 bg-[#F3F4F6] rounded">styles/globals.css</code>
              </p>
              <div className="bg-[#F3F4F6] p-4 rounded-lg overflow-x-auto">
                <pre className="text-sm font-mono text-[#111827]">
{`:root {
  --color-primary-blue: #0076FF;
  --color-success-green: #24A148;
  --color-warning-amber: #FFB400;
  --color-neutral-bg: #E5EAF0;
}`}
                </pre>
              </div>
            </div>
          </div>
        </Card>

        {/* Accessibility Notes */}
        <Card className="p-6 mb-8">
          <h2 className="text-2xl text-[#111827] mb-6">Accessibility Guidelines</h2>
          
          <div className="space-y-4">
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <h4 className="text-sm text-blue-900 mb-2">Color Contrast</h4>
              <p className="text-sm text-blue-800">
                All text meets WCAG AA standards with a minimum contrast ratio of 4.5:1 for normal text and 3:1 for large text.
              </p>
            </div>

            <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
              <h4 className="text-sm text-green-900 mb-2">Keyboard Navigation</h4>
              <p className="text-sm text-green-800">
                All interactive elements are keyboard accessible with visible focus states using ring utilities.
              </p>
            </div>

            <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
              <h4 className="text-sm text-purple-900 mb-2">ARIA Labels</h4>
              <p className="text-sm text-purple-800">
                Important UI elements include proper ARIA labels and roles for screen reader compatibility.
              </p>
            </div>

            <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
              <h4 className="text-sm text-yellow-900 mb-2">Focus States</h4>
              <p className="text-sm text-yellow-800">
                All interactive components include visible focus indicators with 2px ring offset for clarity.
              </p>
            </div>
          </div>
        </Card>

        {/* Suggested Repository Structure */}
        <Card className="p-6">
          <h2 className="text-2xl text-[#111827] mb-6">Suggested Repository Structure</h2>
          
          <div className="bg-[#111827] text-white p-6 rounded-lg font-mono text-sm overflow-x-auto">
            <pre>
{`citypulse/
├── components/
│   ├── design-system/
│   │   ├── CPButton.tsx
│   │   └── CPInput.tsx
│   ├── layout/
│   │   └── Header.tsx
│   ├── pages/
│   │   ├── LandingPage.tsx
│   │   ├── MapPage.tsx
│   │   ├── CitizenDashboard.tsx
│   │   └── AdminDashboard.tsx
│   ├── shared/
│   │   ├── IssueCard.tsx
│   │   └── AIBadge.tsx
│   └── widgets/
│       └── CommunityWidgets.tsx
├── styles/
│   └── globals.css
├── lib/
│   ├── api.ts
│   └── utils.ts
└── types/
    └── index.ts`}
            </pre>
          </div>

          <div className="mt-6">
            <h3 className="text-lg text-[#111827] mb-3">API Integration Notes</h3>
            <ul className="space-y-2 text-sm text-[#6B7280]">
              <li>• Use <code className="px-1.5 py-0.5 bg-[#F3F4F6] rounded">Supabase</code> for backend services (auth, database, storage)</li>
              <li>• Implement <code className="px-1.5 py-0.5 bg-[#F3F4F6] rounded">Google Maps API</code> for interactive maps</li>
              <li>• Consider <code className="px-1.5 py-0.5 bg-[#F3F4F6] rounded">OpenAI API</code> for AI categorization features</li>
              <li>• Use <code className="px-1.5 py-0.5 bg-[#F3F4F6] rounded">Cloudinary</code> or <code className="px-1.5 py-0.5 bg-[#F3F4F6] rounded">AWS S3</code> for image uploads</li>
            </ul>
          </div>
        </Card>
      </div>
    </div>
  );
}
