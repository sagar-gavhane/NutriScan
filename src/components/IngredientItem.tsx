import React from 'react';
import { AlertTriangle, CheckCircle, XCircle } from 'lucide-react';

interface Ingredient {
  id: string;
  name: string;
  healthStatus: 'good' | 'moderate' | 'bad';
}

interface IngredientItemProps {
  ingredient: Ingredient;
  index: number;
}

const IngredientItem: React.FC<IngredientItemProps> = ({ ingredient, index }) => {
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

  return (
    <div className={`flex items-center gap-3 p-3 rounded-lg border ${getBgColor(ingredient.healthStatus)} transition-all duration-200 hover:shadow-sm`}>
      <div className="flex-shrink-0 w-6 h-6 bg-gray-200 rounded-full flex items-center justify-center text-xs font-medium text-gray-600">
        {index + 1}
      </div>
      
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-gray-900 leading-tight">
          {ingredient.name}
        </p>
      </div>
      
      <div className="flex items-center gap-2 flex-shrink-0">
        <span className="text-lg" role="img" aria-label={`Health status: ${ingredient.healthStatus}`}>
          {getHealthBadge(ingredient.healthStatus)}
        </span>
        {getHealthIcon(ingredient.healthStatus)}
      </div>
    </div>
  );
};

export default IngredientItem;