import React, { useRef } from 'react';
import { Camera, Upload, Image } from 'lucide-react';

interface ImageUploadProps {
  onImageUpload: (file: File) => void;
}

const ImageUpload: React.FC<ImageUploadProps> = ({ onImageUpload }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      onImageUpload(file);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <div className="text-center mb-6">
        <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <Image size={24} className="text-blue-600" />
        </div>
        <h2 className="text-lg font-semibold text-gray-900 mb-2">
          Upload Food Label
        </h2>
        <p className="text-gray-600 text-sm">
          Take a photo or select an image from your device
        </p>
      </div>

      <div className="space-y-3">
        <button
          onClick={() => cameraInputRef.current?.click()}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-xl transition-colors duration-200 flex items-center justify-center gap-2"
        >
          <Camera size={20} />
          Take Photo
        </button>

        <button
          onClick={() => fileInputRef.current?.click()}
          className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-3 px-4 rounded-xl transition-colors duration-200 flex items-center justify-center gap-2"
        >
          <Upload size={20} />
          Choose from Gallery
        </button>
      </div>

      {/* Hidden file inputs */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileSelect}
        className="hidden"
        aria-label="Select image from gallery"
      />
      <input
        ref={cameraInputRef}
        type="file"
        accept="image/*"
        capture="environment"
        onChange={handleFileSelect}
        className="hidden"
        aria-label="Take photo with camera"
      />

      {/* Tips */}
      <div className="mt-6 p-4 bg-gray-50 rounded-lg">
        <h3 className="text-sm font-medium text-gray-900 mb-2">Tips for best results:</h3>
        <ul className="text-xs text-gray-600 space-y-1">
          <li>• Ensure the ingredients list is clearly visible</li>
          <li>• Use good lighting and avoid shadows</li>
          <li>• Keep the camera steady and in focus</li>
        </ul>
      </div>
    </div>
  );
};

export default ImageUpload;