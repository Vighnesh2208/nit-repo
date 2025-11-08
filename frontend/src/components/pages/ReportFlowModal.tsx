import { useState } from 'react';
import { X, Camera, Upload, MapPin, Check, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { CPButton } from '../design-system/CPButton';
import { CPInput } from '../design-system/CPInput';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';
import { Textarea } from '../ui/textarea';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';

interface ReportFlowModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: any) => void;
}

export function ReportFlowModal({ isOpen, onClose, onSubmit }: ReportFlowModalProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    title: '',
    category: '',
    description: '',
    image: null as string | null,
    location: { lat: 15.2993, lng: 74.1240, name: 'Margao, Goa' },
  });

  // AI Suggestions (Mock)
  const [aiSuggestion, setAiSuggestion] = useState({
    category: 'Road Infrastructure',
    priority: 'High',
    confidence: 85,
  });

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, image: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleNext = () => {
    if (step < 4) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = () => {
    onSubmit(formData);
    setStep(1);
    setFormData({
      title: '',
      category: '',
      description: '',
      image: null,
      location: { lat: 15.2993, lng: 74.1240, name: 'Margao, Goa' },
    });
  };

  const isStepValid = () => {
    switch (step) {
      case 1:
        return formData.title && formData.category;
      case 2:
        return formData.image !== null;
      case 3:
        return true;
      case 4:
        return true;
      default:
        return false;
    }
  };

  const progress = (step / 4) * 100;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle>Report a Civic Issue</DialogTitle>
            <button
              onClick={onClose}
              className="p-2 hover:bg-[#F9FAFB] rounded-lg transition-colors"
              aria-label="Close"
            >
              <X size={20} />
            </button>
          </div>
        </DialogHeader>

        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm text-[#6B7280]">
            <span>Step {step} of 4</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        {/* Step Content */}
        <div className="py-6">
          {/* Step 1: Details */}
          {step === 1 && (
            <div className="space-y-4">
              <div>
                <Label htmlFor="title">Issue Title *</Label>
                <CPInput
                  id="title"
                  placeholder="E.g., Large pothole on MG Road"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="mt-2"
                />
              </div>

              <div>
                <Label htmlFor="category">Category *</Label>
                <Select value={formData.category} onValueChange={(value) => setFormData({ ...formData, category: value })}>
                  <SelectTrigger className="mt-2">
                    <SelectValue placeholder="Select a category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pothole">Pothole / Road Damage</SelectItem>
                    <SelectItem value="streetlight">Broken Streetlight</SelectItem>
                    <SelectItem value="garbage">Garbage Overflow</SelectItem>
                    <SelectItem value="water">Water Leak</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  placeholder="Provide additional details about the issue..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows={4}
                  className="mt-2 resize-none"
                />
              </div>

              {/* AI Suggestion Badge */}
              {formData.title && (
                <div className="p-4 bg-gradient-to-r from-purple-50 to-blue-50 border border-purple-200 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Sparkles size={16} className="text-purple-600" />
                    <span className="text-sm text-purple-900">AI Suggestion</span>
                  </div>
                  <p className="text-sm text-[#6B7280]">
                    Suggested Category: <strong>{aiSuggestion.category}</strong> • Priority: <strong>{aiSuggestion.priority}</strong>
                  </p>
                  <div className="mt-2 flex items-center gap-2">
                    <div className="flex-1 bg-purple-200 rounded-full h-2">
                      <div className="bg-purple-600 h-2 rounded-full" style={{ width: `${aiSuggestion.confidence}%` }} />
                    </div>
                    <span className="text-xs text-purple-700">{aiSuggestion.confidence}%</span>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Step 2: Photo */}
          {step === 2 && (
            <div className="space-y-4">
              <div>
                <Label>Upload Photo *</Label>
                <p className="text-sm text-[#6B7280] mb-4">
                  Add a clear photo of the issue to help authorities understand the problem better.
                </p>
                
                {!formData.image ? (
                  <label className="cursor-pointer block">
                    <div className="border-2 border-dashed border-[#E5E7EB] rounded-lg p-12 text-center hover:border-[#0076FF] hover:bg-[#F9FAFB] transition-colors">
                      <div className="flex justify-center gap-6 mb-4">
                        <Camera size={40} className="text-[#6B7280]" />
                        <Upload size={40} className="text-[#6B7280]" />
                      </div>
                      <p className="text-[#6B7280]">
                        Click to take a photo or upload from gallery
                      </p>
                      <p className="text-sm text-[#9CA3AF] mt-2">
                        Supports: JPG, PNG (Max 5MB)
                      </p>
                    </div>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                  </label>
                ) : (
                  <div className="space-y-4">
                    <ImageWithFallback
                      src={formData.image}
                      alt="Issue photo"
                      className="w-full h-64 object-cover rounded-lg"
                    />
                    <CPButton
                      variant="outline"
                      size="sm"
                      onClick={() => setFormData({ ...formData, image: null })}
                    >
                      <X size={16} className="mr-2" />
                      Remove Photo
                    </CPButton>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Step 3: Location */}
          {step === 3 && (
            <div className="space-y-4">
              <div>
                <Label>Issue Location</Label>
                <p className="text-sm text-[#6B7280] mb-4">
                  Pin the exact location of the issue on the map
                </p>
                
                <div className="border-2 border-[#E5E7EB] rounded-lg overflow-hidden">
                  <div className="relative h-64 bg-gradient-to-br from-blue-100 to-green-100">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <MapPin size={48} className="text-[#0076FF] mx-auto mb-3" />
                        <p className="text-[#111827]">{formData.location.name}</p>
                        <p className="text-sm text-[#6B7280] mt-1">
                          {formData.location.lat.toFixed(4)}, {formData.location.lng.toFixed(4)}
                        </p>
                      </div>
                    </div>
                    <div className="absolute inset-0 opacity-10"
                      style={{
                        backgroundImage: 'linear-gradient(rgba(0,0,0,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.1) 1px, transparent 1px)',
                        backgroundSize: '20px 20px'
                      }}
                    />
                  </div>
                </div>
                
                <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                  <p className="text-sm text-blue-900">
                    📍 Using current location. Tap the map to adjust if needed.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Step 4: Review */}
          {step === 4 && (
            <div className="space-y-6">
              <div>
                <Label className="text-lg">Review Your Report</Label>
                <p className="text-sm text-[#6B7280] mb-4">
                  Please review all details before submitting
                </p>
              </div>

              <div className="space-y-4">
                <div className="p-4 bg-[#F9FAFB] rounded-lg">
                  <p className="text-sm text-[#6B7280] mb-1">Title</p>
                  <p className="text-[#111827]">{formData.title}</p>
                </div>

                <div className="p-4 bg-[#F9FAFB] rounded-lg">
                  <p className="text-sm text-[#6B7280] mb-1">Category</p>
                  <Badge className="bg-[#0076FF] text-white">{formData.category}</Badge>
                </div>

                {formData.description && (
                  <div className="p-4 bg-[#F9FAFB] rounded-lg">
                    <p className="text-sm text-[#6B7280] mb-1">Description</p>
                    <p className="text-[#111827]">{formData.description}</p>
                  </div>
                )}

                {formData.image && (
                  <div className="p-4 bg-[#F9FAFB] rounded-lg">
                    <p className="text-sm text-[#6B7280] mb-2">Photo</p>
                    <ImageWithFallback
                      src={formData.image}
                      alt="Issue preview"
                      className="w-full h-48 object-cover rounded-lg"
                    />
                  </div>
                )}

                <div className="p-4 bg-[#F9FAFB] rounded-lg">
                  <p className="text-sm text-[#6B7280] mb-1">Location</p>
                  <div className="flex items-center gap-2">
                    <MapPin size={16} className="text-[#0076FF]" />
                    <p className="text-[#111827]">{formData.location.name}</p>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                <div className="flex items-start gap-3">
                  <Check size={20} className="text-green-600 mt-0.5" />
                  <div>
                    <p className="text-sm text-green-900 mb-1">
                      Your report will be sent to local authorities
                    </p>
                    <p className="text-xs text-green-700">
                      You'll receive updates on the status via email and notifications
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Navigation Buttons */}
        <div className="flex items-center justify-between pt-4 border-t border-[#E5E7EB]">
          <div>
            {step > 1 && (
              <CPButton variant="ghost" onClick={handleBack}>
                <ChevronLeft size={20} className="mr-1" />
                Back
              </CPButton>
            )}
          </div>

          <div className="flex gap-2">
            {step < 4 ? (
              <CPButton
                variant="primary"
                onClick={handleNext}
                disabled={!isStepValid()}
              >
                Next
                <ChevronRight size={20} className="ml-1" />
              </CPButton>
            ) : (
              <CPButton
                variant="primary"
                onClick={handleSubmit}
              >
                <Check size={20} className="mr-2" />
                Submit Report
              </CPButton>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
