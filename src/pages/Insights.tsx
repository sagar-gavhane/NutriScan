import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, RefreshCw, Edit3, AlertTriangle, CheckCircle, XCircle } from 'lucide-react';

interface ScanResult {
  id: string;
  name: string;
  confidence: number;
  healthStatus: 'good' | 'moderate' | 'bad';
}

const Insights: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [scanResults, setScanResults] = useState<ScanResult[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [editMode, setEditMode] = useState(false);
  const [editableResults, setEditableResults] = useState<ScanResult[]>([]);

  useEffect(() => {
    const state = location.state as any;
    
    if (!state) {
      navigate('/');
      return;
    }

    // Simulate processing delay
    setTimeout(() => {
      try {
        if (state.scanType === 'manual') {
          // Process manual ingredients
          const results: ScanResult[] = state.ingredients.map((ingredient: string, index: number) => ({
            id: `manual-${index}`,
            name: ingredient,
            confidence: 100,
            healthStatus: getRandomHealthStatus()
          }));
          setScanResults(results);
          setEditableResults([...results]);
        } else if (state.scanType === 'image') {
          // Simulate OCR results
          const mockIngredients = [
            'High Fructose Corn Syrup',
            'Organic Wheat Flour',
            'Sodium Benzoate',
            'Natural Vanilla Extract',
            'Citric Acid',
            'Artificial Colors (Red 40, Blue 1)'
          ];
          
          const results: ScanResult[] = mockIngredients.map((ingredient, index) => ({
            id: `scan-${index}`,
            name: ingredient,
            confidence: Math.floor(Math.random() * 30) + 70, // 70-100%
            healthStatus: getRandomHealthStatus()
          }));
          setScanResults(results);
          setEditableResults([...results]);
        }
        setIsLoading(false);
      } catch (err) {
        setError('Failed to process scan results');
        setIsLoading(false);
      }
    }, 1500);
  }, [location.state, navigate]);

  const getRandomHealthStatus = (): 'good' | 'moderate' | 'bad' => {
    const statuses: ('good' | 'moderate' | 'bad')[] = ['good', 'moderate', 'bad'];
    return statuses[Math.floor(Math.random() * statuses.length)];
  };

  const getHealthIcon = (status: string) => {
    switch (status) {
      case 'good':
        return <CheckCircle size={20} className="text-green-500" />;
      case 'moderate':
        return <AlertTriangle size={20} className="text-yellow-500" />;
      case 'bad':
        return <XCircle size={20} className="text-red-500" />;
      default:
        return <CheckCircle size={20} className="text-gray-400" />;
    }
  };

  const getHealthBadge = (status: string) => {
    switch (status) {
      case 'good':
        return '✅';
      case 'moderate':
        return '⚠️';
      case 'bad':
        return '❌';
      default:
        return '❓';
    }
  };

  const getBgColor = (status: string) => {
    switch (status) {
      case 'good':
        return 'bg-green-50 border-green-100';
      case 'moderate':
        return 'bg-yellow-50 border-yellow-100';
      case 'bad':
        return 'bg-red-50 border-red-100';
      default:
        return 'bg-gray-50 border-gray-100';
    }
  };

  const handleEditIngredient = (id: string, newName: string) => {
    setEditableResults(prev => 
      prev.map(item => 
        item.id === id ? { ...item, name: newName } : item
      )
    );
  };

  const saveEdits = () => {
    setScanResults([...editableResults]);
    setEditMode(false);
  };

  const cancelEdits = () => {
    setEditableResults([...scanResults]);
    setEditMode(false);
  };

  const proceedToAnalysis = () => {
    navigate('/analysis', {
      state: {
        ingredients: scanResults,
        scanInfo: location.state
      }
    });
  };

  const handleRescan = () => {
    navigate('/');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Processing Results</h3>
          <p className="text-gray-600">Analyzing detected ingredients...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center p-6">
          <XCircle size={48} className="text-red-500 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Scan Failed</h3>
          <p className="text-gray-600 mb-6">{error}</p>
          <button
            onClick={handleRescan}
            className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-6 rounded-lg transition-colors duration-200"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  const healthSummary = {
    good: scanResults.filter(r => r.healthStatus === 'good').length,
    moderate: scanResults.filter(r => r.healthStatus === 'moderate').length,
    bad: scanResults.filter(r => r.healthStatus === 'bad').length
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-10">
        <div className="px-4 py-3 flex items-center justify-between">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900"
          >
            <ArrowLeft size={20} />
            <span className="font-medium">Back</span>
          </button>
          <h1 className="text-lg font-semibold text-gray-900">Scan Results</h1>
          <button
            onClick={() => setEditMode(!editMode)}
            className="flex items-center gap-2 text-blue-600 hover:text-blue-700"
          >
            <Edit3 size={16} />
            <span className="text-sm font-medium">
              {editMode ? 'Cancel' : 'Edit'}
            </span>
          </button>
        </div>
      </div>

      <div className="px-4 py-6 space-y-6">
        {/* Summary Cards */}
        <div className="grid grid-cols-3 gap-3">
          <div className="text-center p-4 bg-green-50 rounded-xl border border-green-100">
            <div className="text-2xl font-bold text-green-600">{healthSummary.good}</div>
            <div className="text-sm text-green-700 font-medium">Good</div>
          </div>
          <div className="text-center p-4 bg-yellow-50 rounded-xl border border-yellow-100">
            <div className="text-2xl font-bold text-yellow-600">{healthSummary.moderate}</div>
            <div className="text-sm text-yellow-700 font-medium">Moderate</div>
          </div>
          <div className="text-center p-4 bg-red-50 rounded-xl border border-red-100">
            <div className="text-2xl font-bold text-red-600">{healthSummary.bad}</div>
            <div className="text-sm text-red-700 font-medium">Avoid</div>
          </div>
        </div>

        {/* Detected Ingredients */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">
              Detected Ingredients ({scanResults.length})
            </h2>
            {editMode && (
              <div className="flex gap-2">
                <button
                  onClick={saveEdits}
                  className="text-sm bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded-lg"
                >
                  Save
                </button>
                <button
                  onClick={cancelEdits}
                  className="text-sm bg-gray-200 hover:bg-gray-300 text-gray-700 px-3 py-1 rounded-lg"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>

          <div className="space-y-3">
            {(editMode ? editableResults : scanResults).map((result, index) => (
              <div
                key={result.id}
                className={`flex items-center gap-3 p-3 rounded-lg border ${getBgColor(result.healthStatus)} transition-all duration-200`}
              >
                <div className="flex-shrink-0 w-6 h-6 bg-gray-200 rounded-full flex items-center justify-center text-xs font-medium text-gray-600">
                  {index + 1}
                </div>
                
                <div className="flex-1 min-w-0">
                  {editMode ? (
                    <input
                      type="text"
                      value={result.name}
                      onChange={(e) => handleEditIngredient(result.id, e.target.value)}
                      className="w-full text-sm font-medium text-gray-900 bg-transparent border-none outline-none focus:bg-white focus:px-2 focus:py-1 focus:rounded"
                    />
                  ) : (
                    <p className="text-sm font-medium text-gray-900 leading-tight">
                      {result.name}
                    </p>
                  )}
                  {!editMode && (
                    <p className="text-xs text-gray-500">
                      Confidence: {result.confidence}%
                    </p>
                  )}
                </div>
                
                <div className="flex items-center gap-2 flex-shrink-0">
                  <span className="text-lg" role="img" aria-label={`Health status: ${result.healthStatus}`}>
                    {getHealthBadge(result.healthStatus)}
                  </span>
                  {getHealthIcon(result.healthStatus)}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <button
            onClick={proceedToAnalysis}
            disabled={editMode}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 text-white font-medium py-3 px-4 rounded-xl transition-colors duration-200 flex items-center justify-center gap-2"
          >
            View Detailed Analysis
            <ArrowRight size={20} />
          </button>

          <button
            onClick={handleRescan}
            disabled={editMode}
            className="w-full bg-gray-100 hover:bg-gray-200 disabled:bg-gray-50 text-gray-700 font-medium py-3 px-4 rounded-xl transition-colors duration-200 flex items-center justify-center gap-2"
          >
            <RefreshCw size={20} />
            Scan Another Label
          </button>
        </div>
      </div>
    </div>
  );
};

export default Insights;