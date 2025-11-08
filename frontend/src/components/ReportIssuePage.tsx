import { useState } from 'react';
import { Camera, MapPin, Upload, Check } from 'lucide-react';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Button } from './ui/button';
import { Label } from './ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ReportIssuePageProps {
  onSubmit: (issue: {
    title: string;
    description: string;
    image: string | null;
    location: { lat: number; lng: number; name: string };
  }) => void;
}

export function ReportIssuePage({ onSubmit }: ReportIssuePageProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState<string | null>(null);
  const [location, setLocation] = useState({ lat: 15.2993, lng: 74.1240, name: 'Margao, Goa' });
  const [showSuccess, setShowSuccess] = useState(false);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = () => {
    if (title && description) {
      onSubmit({
        title,
        description,
        image,
        location,
      });
      
      // Show success dialog
      setShowSuccess(true);
      
      // Reset form
      setTimeout(() => {
        setTitle('');
        setDescription('');
        setImage(null);
        setShowSuccess(false);
      }, 2000);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      {/* Header */}
      <div className="bg-[#007BFF] text-white p-6 shadow-md">
        <h1 className="text-center">Report a Civic Issue</h1>
      </div>

      {/* Form */}
      <div className="p-6 space-y-6 max-w-md mx-auto">
        {/* Step 1: Title */}
        <div className="space-y-2">
          <Label htmlFor="title">Issue Title</Label>
          <Input
            id="title"
            placeholder="E.g., Pothole on MG Road"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full"
          />
        </div>

        {/* Step 2: Description */}
        <div className="space-y-2">
          <Label htmlFor="description">Description</Label>
          <Textarea
            id="description"
            placeholder="Describe the issue in detail..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={4}
            className="w-full resize-none"
          />
        </div>

        {/* Step 3: Photo Upload */}
        <div className="space-y-2">
          <Label>Upload Photo</Label>
          <div className="flex gap-2">
            <label className="flex-1 cursor-pointer">
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-[#007BFF] transition-colors">
                {image ? (
                  <div className="space-y-2">
                    <ImageWithFallback
                      src={image}
                      alt="Uploaded preview"
                      className="w-full h-32 object-cover rounded-lg mb-2"
                    />
                    <p className="text-sm text-green-600 flex items-center justify-center gap-1">
                      <Check size={16} />
                      Photo uploaded
                    </p>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <div className="flex justify-center gap-4">
                      <Camera size={32} className="text-gray-400" />
                      <Upload size={32} className="text-gray-400" />
                    </div>
                    <p className="text-sm text-gray-500">
                      Click to upload or take a photo
                    </p>
                  </div>
                )}
              </div>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
            </label>
          </div>
        </div>

        {/* Step 4: Location Map */}
        <div className="space-y-2">
          <Label>Location</Label>
          <div className="border-2 border-gray-300 rounded-lg overflow-hidden">
            {/* Mock Map View */}
            <div className="relative h-48 bg-gradient-to-br from-blue-100 to-green-100">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <MapPin size={40} className="text-[#007BFF] mx-auto mb-2" />
                  <p className="text-sm">{location.name}</p>
                  <p className="text-xs text-gray-500 mt-1">
                    {location.lat.toFixed(4)}, {location.lng.toFixed(4)}
                  </p>
                </div>
              </div>
              {/* Grid overlay for map effect */}
              <div className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage: 'linear-gradient(rgba(0,0,0,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.1) 1px, transparent 1px)',
                  backgroundSize: '20px 20px'
                }}
              />
            </div>
          </div>
          <p className="text-xs text-gray-500">
            📍 Using current location: {location.name}
          </p>
        </div>

        {/* Submit Button */}
        <Button
          onClick={handleSubmit}
          className="w-full bg-[#007BFF] hover:bg-[#0056b3]"
          disabled={!title || !description}
        >
          Submit Report
        </Button>
      </div>

      {/* Success Dialog */}
      <Dialog open={showSuccess} onOpenChange={setShowSuccess}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
              <Check size={32} className="text-green-600" />
            </div>
            <DialogTitle className="text-center">Issue Reported Successfully!</DialogTitle>
            <DialogDescription className="text-center">
              Thank you for helping improve our city. Your report has been submitted and will be reviewed soon.
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </div>
  );
}
