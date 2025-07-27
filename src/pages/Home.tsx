import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Camera, Upload, Image, Plus, ArrowRight } from 'lucide-react';

const Home: React.FC = () => {
  const navigate = useNavigate();
  const [manualIngredients, setManualIngredients] = useState<string[]>([]);
  const [currentIngredient, setCurrentIngredient] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleImageUpload = async (file: File) => {
    setIsLoading(true);
    
    // Simulate image processing
    setTimeout(() => {
      setIsLoading(false);
      // Navigate to insights with scan results
      navigate('/insights', { 
        state: { 
          scanType: 'image',
          fileName: file.name,
          timestamp: new Date().toISOString()
        }
      });
    }, 2000);
  };

  const handleCameraCapture = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      handleImageUpload(file);
    }
  };

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      handleImageUpload(file);
    }
  };

  const addManualIngredient = () => {
    if (currentIngredient.trim() && !manualIngredients.includes(currentIngredient.trim())) {
      setManualIngredients([...manualIngredients, currentIngredient.trim()]);
      setCurrentIngredient('');
    }
  };

  const removeIngredient = (index: number) => {
    setManualIngredients(manualIngredients.filter((_, i) => i !== index));
  };

  const proceedWithManualList = () => {
    if (manualIngredients.length > 0) {
      navigate('/insights', {
        state: {
          scanType: 'manual',
          ingredients: manualIngredients,
          timestamp: new Date().toISOString()
        }
      });
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Processing Image</h3>
          <p className="text-gray-600">Extracting ingredients from your food label...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="px-4 py-6">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Analyze Your Food
          </h1>
          <p className="text-gray-600">
            Scan a food label or enter ingredients manually to get detailed health insights
          </p>
        </div>

        {/* Image Upload Section */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-6">
          <div className="text-center mb-6">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Image size={24} className="text-blue-600" />
            </div>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">
              Scan Food Label
            </h2>
            <p className="text-gray-600 text-sm">
              Take a photo or select an image from your device
            </p>
          </div>

          <div className="space-y-3">
            <label className="block">
              <input
                type="file"
                accept="image/*"
                capture="environment"
                onChange={handleCameraCapture}
                className="hidden"
              />
              <div className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-xl transition-colors duration-200 flex items-center justify-center gap-2 cursor-pointer">
                <Camera size={20} />
                Take Photo
              </div>
            </label>

            <label className="block">
              <input
                type="file"
                accept="image/*"
                onChange={handleFileSelect}
                className="hidden"
              />
              <div className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-3 px-4 rounded-xl transition-colors duration-200 flex items-center justify-center gap-2 cursor-pointer">
                <Upload size={20} />
                Choose from Gallery
              </div>
            </label>
          </div>

          <div className="mt-6 p-4 bg-gray-50 rounded-lg">
            <h3 className="text-sm font-medium text-gray-900 mb-2">Tips for best results:</h3>
            <ul className="text-xs text-gray-600 space-y-1">
              <li>• Ensure the ingredients list is clearly visible</li>
              <li>• Use good lighting and avoid shadows</li>
              <li>• Keep the camera steady and in focus</li>
            </ul>
          </div>
        </div>

        {/* Manual Entry Section */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="text-center mb-6">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Plus size={24} className="text-green-600" />
            </div>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">
              Manual Entry
            </h2>
            <p className="text-gray-600 text-sm">
              Type ingredients one by one for analysis
            </p>
          </div>

          <div className="space-y-4">
            <div className="flex gap-2">
              <input
                type="text"
                value={currentIngredient}
                onChange={(e) => setCurrentIngredient(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && addManualIngredient()}
                placeholder="Enter ingredient name..."
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              />
              <button
                onClick={addManualIngredient}
                disabled={!currentIngredient.trim()}
                className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-200"
              >
                Add
              </button>
            </div>

            {manualIngredients.length > 0 && (
              <div className="space-y-2">
                <h3 className="text-sm font-medium text-gray-900">
                  Added Ingredients ({manualIngredients.length})
                </h3>
                <div className="space-y-2 max-h-40 overflow-y-auto">
                  {manualIngredients.map((ingredient, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-2 bg-gray-50 rounded-lg"
                    >
                      <span className="text-sm text-gray-700">{ingredient}</span>
                      <button
                        onClick={() => removeIngredient(index)}
                        className="text-red-500 hover:text-red-700 text-sm font-medium"
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
                <button
                  onClick={proceedWithManualList}
                  className="w-full bg-green-600 hover:bg-green-700 text-white font-medium py-3 px-4 rounded-xl transition-colors duration-200 flex items-center justify-center gap-2"
                >
                  Analyze Ingredients
                  <ArrowRight size={20} />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;