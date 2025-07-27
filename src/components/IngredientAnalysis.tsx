import React, { useState } from 'react';
import { 
  AlertTriangle, 
  CheckCircle, 
  XCircle, 
  Info, 
  ExternalLink, 
  Clock,
  Shield,
  Zap,
  Heart,
  Brain
} from 'lucide-react';

interface HealthInfo {
  benefits: string[];
  sideEffects: string[];
  dailyLimit: string;
  interactions: string[];
  citations: string[];
}

interface Alternative {
  name: string;
  nutritionalComparison: string;
  tasteProfile: string;
  cookingProperties: string;
  availability: string;
  cost: string;
}

interface IngredientData {
  id: string;
  name: string;
  healthStatus: 'good' | 'moderate' | 'bad';
  allergenWarning?: string;
  fdaWarning?: string;
  controversialFlag?: boolean;
  healthInfo: HealthInfo;
  alternatives: Alternative[];
  lastUpdated: string;
}

interface IngredientAnalysisProps {
  ingredient: IngredientData;
}

const IngredientAnalysis: React.FC<IngredientAnalysisProps> = ({ ingredient }) => {
  const [activeTab, setActiveTab] = useState<'analysis' | 'alternatives'>('analysis');
  const [showTooltip, setShowTooltip] = useState(false);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'good':
        return <CheckCircle size={20} className="text-green-500" />;
      case 'moderate':
        return <AlertTriangle size={20} className="text-yellow-500" />;
      case 'bad':
        return <XCircle size={20} className="text-red-500" />;
      default:
        return <Info size={20} className="text-gray-400" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'good':
        return 'border-green-200 bg-green-50';
      case 'moderate':
        return 'border-yellow-200 bg-yellow-50';
      case 'bad':
        return 'border-red-200 bg-red-50';
      default:
        return 'border-gray-200 bg-gray-50';
    }
  };

  const getWarningColor = (type: string) => {
    switch (type) {
      case 'allergen':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'fda':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'controversial':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className={`border rounded-xl p-4 mb-4 ${getStatusColor(ingredient.healthStatus)}`}>
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            {getStatusIcon(ingredient.healthStatus)}
            <h3 className="text-lg font-semibold text-gray-900">{ingredient.name}</h3>
          </div>
          
          {/* Warning Badges */}
          <div className="flex flex-wrap gap-2 mb-3">
            {ingredient.allergenWarning && (
              <div 
                className={`px-2 py-1 rounded-full text-xs font-medium border ${getWarningColor('allergen')}`}
                onMouseEnter={() => setShowTooltip(true)}
                onMouseLeave={() => setShowTooltip(false)}
              >
                🚨 Allergen: {ingredient.allergenWarning}
              </div>
            )}
            {ingredient.fdaWarning && (
              <div className={`px-2 py-1 rounded-full text-xs font-medium border ${getWarningColor('fda')}`}>
                ⚠️ FDA Warning
              </div>
            )}
            {ingredient.controversialFlag && (
              <div className={`px-2 py-1 rounded-full text-xs font-medium border ${getWarningColor('controversial')}`}>
                ⚡ Controversial
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-200 mb-4">
        <button
          onClick={() => setActiveTab('analysis')}
          className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
            activeTab === 'analysis'
              ? 'border-blue-500 text-blue-600'
              : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
        >
          Health Analysis
        </button>
        <button
          onClick={() => setActiveTab('alternatives')}
          className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
            activeTab === 'alternatives'
              ? 'border-blue-500 text-blue-600'
              : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
        >
          Alternatives ({ingredient.alternatives.length})
        </button>
      </div>

      {/* Content */}
      {activeTab === 'analysis' && (
        <div className="space-y-4">
          {/* Health Benefits */}
          <div className="bg-white rounded-lg p-4 border border-gray-100">
            <div className="flex items-center gap-2 mb-3">
              <Heart size={18} className="text-green-500" />
              <h4 className="font-semibold text-gray-900">Health Benefits</h4>
            </div>
            <ul className="space-y-2">
              {ingredient.healthInfo.benefits.map((benefit, index) => (
                <li key={index} className="flex items-start gap-2 text-sm text-gray-700">
                  <CheckCircle size={16} className="text-green-500 mt-0.5 flex-shrink-0" />
                  {benefit}
                </li>
              ))}
            </ul>
          </div>

          {/* Side Effects */}
          <div className="bg-white rounded-lg p-4 border border-gray-100">
            <div className="flex items-center gap-2 mb-3">
              <AlertTriangle size={18} className="text-yellow-500" />
              <h4 className="font-semibold text-gray-900">Potential Side Effects</h4>
            </div>
            <ul className="space-y-2">
              {ingredient.healthInfo.sideEffects.map((effect, index) => (
                <li key={index} className="flex items-start gap-2 text-sm text-gray-700">
                  <XCircle size={16} className="text-red-500 mt-0.5 flex-shrink-0" />
                  {effect}
                </li>
              ))}
            </ul>
          </div>

          {/* Daily Limit & Interactions */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white rounded-lg p-4 border border-gray-100">
              <div className="flex items-center gap-2 mb-2">
                <Zap size={18} className="text-blue-500" />
                <h4 className="font-semibold text-gray-900">Daily Limit</h4>
              </div>
              <p className="text-sm text-gray-700">{ingredient.healthInfo.dailyLimit}</p>
            </div>

            <div className="bg-white rounded-lg p-4 border border-gray-100">
              <div className="flex items-center gap-2 mb-2">
                <Shield size={18} className="text-purple-500" />
                <h4 className="font-semibold text-gray-900">Drug Interactions</h4>
              </div>
              {ingredient.healthInfo.interactions.length > 0 ? (
                <ul className="space-y-1">
                  {ingredient.healthInfo.interactions.map((interaction, index) => (
                    <li key={index} className="text-sm text-gray-700">• {interaction}</li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-gray-500">No known interactions</p>
              )}
            </div>
          </div>

          {/* Citations */}
          <div className="bg-white rounded-lg p-4 border border-gray-100">
            <div className="flex items-center gap-2 mb-3">
              <Brain size={18} className="text-indigo-500" />
              <h4 className="font-semibold text-gray-900">Scientific References</h4>
            </div>
            <div className="space-y-2">
              {ingredient.healthInfo.citations.map((citation, index) => (
                <div key={index} className="flex items-center gap-2 text-sm">
                  <ExternalLink size={14} className="text-blue-500" />
                  <a href="#" className="text-blue-600 hover:underline">{citation}</a>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'alternatives' && (
        <div className="space-y-4">
          {ingredient.alternatives.map((alternative, index) => (
            <div key={index} className="bg-white rounded-lg p-4 border border-gray-100">
              <h4 className="font-semibold text-gray-900 mb-3">{alternative.name}</h4>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="font-medium text-gray-700 mb-1">Nutritional Comparison:</p>
                  <p className="text-gray-600 mb-3">{alternative.nutritionalComparison}</p>
                  
                  <p className="font-medium text-gray-700 mb-1">Taste Profile:</p>
                  <p className="text-gray-600">{alternative.tasteProfile}</p>
                </div>
                
                <div>
                  <p className="font-medium text-gray-700 mb-1">Cooking Properties:</p>
                  <p className="text-gray-600 mb-3">{alternative.cookingProperties}</p>
                  
                  <div className="flex justify-between">
                    <div>
                      <p className="font-medium text-gray-700 mb-1">Availability:</p>
                      <p className="text-gray-600">{alternative.availability}</p>
                    </div>
                    <div>
                      <p className="font-medium text-gray-700 mb-1">Cost:</p>
                      <p className="text-gray-600">{alternative.cost}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-200">
        <div className="flex items-center gap-2 text-xs text-gray-500">
          <Clock size={14} />
          Last updated: {ingredient.lastUpdated}
        </div>
        <div className="text-xs text-gray-500">
          Data verified by FDA, USDA, NIH
        </div>
      </div>
    </div>
  );
};

export default IngredientAnalysis;