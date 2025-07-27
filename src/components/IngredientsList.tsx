import React from 'react';
import IngredientItem from './IngredientItem';

interface Ingredient {
  id: string;
  name: string;
  healthStatus: 'good' | 'moderate' | 'bad';
}

interface IngredientsListProps {
  ingredients: Ingredient[];
}

const IngredientsList: React.FC<IngredientsListProps> = ({ ingredients }) => {
  const getHealthSummary = () => {
    const good = ingredients.filter(i => i.healthStatus === 'good').length;
    const moderate = ingredients.filter(i => i.healthStatus === 'moderate').length;
    const bad = ingredients.filter(i => i.healthStatus === 'bad').length;
    
    return { good, moderate, bad };
  };

  const { good, moderate, bad } = getHealthSummary();

  return (
    <div className="space-y-4">
      {/* Health Summary */}
      <div className="grid grid-cols-3 gap-3">
        <div className="text-center p-3 bg-green-50 rounded-lg">
          <div className="text-lg font-bold text-green-600">{good}</div>
          <div className="text-xs text-green-700">Good</div>
        </div>
        <div className="text-center p-3 bg-yellow-50 rounded-lg">
          <div className="text-lg font-bold text-yellow-600">{moderate}</div>
          <div className="text-xs text-yellow-700">Moderate</div>
        </div>
        <div className="text-center p-3 bg-red-50 rounded-lg">
          <div className="text-lg font-bold text-red-600">{bad}</div>
          <div className="text-xs text-red-700">Avoid</div>
        </div>
      </div>

      {/* Ingredients List */}
      <div className="space-y-2">
        {ingredients.map((ingredient, index) => (
          <IngredientItem
            key={ingredient.id}
            ingredient={ingredient}
            index={index}
          />
        ))}
      </div>
    </div>
  );
};

export default IngredientsList;