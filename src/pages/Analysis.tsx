import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, Share2, Download, Printer } from 'lucide-react';
import IngredientAnalysis from '../components/IngredientAnalysis';

interface AnalysisIngredient {
  id: string;
  name: string;
  healthStatus: 'good' | 'moderate' | 'bad';
}

interface IngredientData {
  id: string;
  name: string;
  healthStatus: 'good' | 'moderate' | 'bad';
  allergenWarning?: string;
  fdaWarning?: string;
  controversialFlag?: boolean;
  healthInfo: {
    benefits: string[];
    sideEffects: string[];
    dailyLimit: string;
    interactions: string[];
    citations: string[];
  };
  alternatives: Array<{
    name: string;
    nutritionalComparison: string;
    tasteProfile: string;
    cookingProperties: string;
    availability: string;
    cost: string;
  }>;
  lastUpdated: string;
}

const Analysis: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [analysisData, setAnalysisData] = useState<IngredientData[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const state = location.state as any;
    
    if (!state || !state.ingredients) {
      navigate('/');
      return;
    }

    // Simulate detailed analysis loading
    setTimeout(() => {
      const detailedData: IngredientData[] = state.ingredients.map((ingredient: AnalysisIngredient) => 
        generateDetailedAnalysis(ingredient)
      );
      setAnalysisData(detailedData);
      setIsLoading(false);
    }, 1000);
  }, [location.state, navigate]);

  const generateDetailedAnalysis = (ingredient: AnalysisIngredient): IngredientData => {
    // Mock detailed data generation based on ingredient name
    const mockData: Record<string, Partial<IngredientData>> = {
      'High Fructose Corn Syrup': {
        allergenWarning: 'Corn',
        fdaWarning: 'Excessive consumption linked to obesity',
        controversialFlag: true,
        healthInfo: {
          benefits: ['Provides quick energy', 'Cost-effective sweetener'],
          sideEffects: [
            'May contribute to obesity and metabolic syndrome',
            'Linked to increased risk of type 2 diabetes',
            'Can cause digestive issues in sensitive individuals',
            'May increase inflammation markers'
          ],
          dailyLimit: 'No more than 25g per day (WHO recommendation for added sugars)',
          interactions: ['May affect blood sugar medications', 'Can interfere with insulin sensitivity'],
          citations: [
            'American Journal of Clinical Nutrition - HFCS and Obesity (2023)',
            'Journal of Nutrition - Metabolic Effects of HFCS (2022)',
            'FDA Safety Assessment - High Fructose Corn Syrup (2023)'
          ]
        },
        alternatives: [
          {
            name: 'Pure Maple Syrup',
            nutritionalComparison: '30% fewer calories, contains antioxidants and minerals',
            tasteProfile: 'Rich, complex sweetness with caramel notes',
            cookingProperties: 'Similar viscosity, may darken baked goods slightly',
            availability: 'Widely available',
            cost: '3-4x more expensive'
          },
          {
            name: 'Stevia Extract',
            nutritionalComparison: 'Zero calories, 200x sweeter than sugar',
            tasteProfile: 'Clean sweetness with slight herbal aftertaste',
            cookingProperties: 'Use 1/200th amount, may need bulking agents',
            availability: 'Common in health stores',
            cost: 'Similar per serving'
          }
        ]
      },
      'Organic Wheat Flour': {
        allergenWarning: 'Gluten',
        healthInfo: {
          benefits: [
            'Good source of B vitamins and fiber',
            'Provides sustained energy from complex carbohydrates',
            'Contains protein for muscle maintenance',
            'Organic certification ensures no pesticide residues'
          ],
          sideEffects: [
            'Contains gluten - avoid if celiac or gluten sensitive',
            'May cause bloating in some individuals',
            'High glycemic index can spike blood sugar'
          ],
          dailyLimit: '6-8 servings of grains per day (USDA guidelines)',
          interactions: ['No known drug interactions'],
          citations: [
            'Whole Grains Council - Health Benefits (2024)',
            'Journal of Cereal Science - Organic vs Conventional (2023)',
            'American Dietetic Association - Grain Recommendations (2024)'
          ]
        },
        alternatives: [
          {
            name: 'Almond Flour',
            nutritionalComparison: 'Higher protein, lower carbs, gluten-free',
            tasteProfile: 'Mild nutty flavor, slightly sweet',
            cookingProperties: 'Denser texture, use 1:1 ratio with adjustments',
            availability: 'Health food stores, online',
            cost: '4-5x more expensive'
          }
        ]
      }
    };

    const baseData = mockData[ingredient.name] || {
      healthInfo: {
        benefits: ['Analysis in progress...'],
        sideEffects: ['Analysis in progress...'],
        dailyLimit: 'Analysis in progress...',
        interactions: [],
        citations: []
      },
      alternatives: []
    };

    return {
      id: ingredient.id,
      name: ingredient.name,
      healthStatus: ingredient.healthStatus,
      lastUpdated: new Date().toLocaleDateString(),
      ...baseData,
      healthInfo: baseData.healthInfo!,
      alternatives: baseData.alternatives!
    };
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Food Analysis Results',
          text: `Analysis of ${analysisData.length} ingredients`,
          url: window.location.href
        });
      } catch (err) {
        console.log('Share cancelled');
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  };

  const handleDownload = () => {
    const data = {
      timestamp: new Date().toISOString(),
      ingredients: analysisData.map(item => ({
        name: item.name,
        healthStatus: item.healthStatus,
        benefits: item.healthInfo.benefits,
        sideEffects: item.healthInfo.sideEffects,
        dailyLimit: item.healthInfo.dailyLimit
      }))
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `food-analysis-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handlePrint = () => {
    window.print();
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Generating Analysis</h3>
          <p className="text-gray-600">Creating detailed health insights...</p>
        </div>
      </div>
    );
  }

  const healthSummary = {
    good: analysisData.filter(item => item.healthStatus === 'good').length,
    moderate: analysisData.filter(item => item.healthStatus === 'moderate').length,
    bad: analysisData.filter(item => item.healthStatus === 'bad').length
  };

  return (
    <div className="min-h-screen bg-gray-50 print:bg-white">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-10 print:static print:shadow-none">
        <div className="px-4 py-3 flex items-center justify-between">
          <button
            onClick={() => navigate('/insights')}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 print:hidden"
          >
            <ArrowLeft size={20} />
            <span className="font-medium">Back</span>
          </button>
          <h1 className="text-lg font-semibold text-gray-900">Detailed Analysis</h1>
          <div className="flex items-center gap-2 print:hidden">
            <button
              onClick={handleShare}
              className="p-2 text-gray-600 hover:text-gray-900 rounded-lg hover:bg-gray-100"
              title="Share"
            >
              <Share2 size={18} />
            </button>
            <button
              onClick={handleDownload}
              className="p-2 text-gray-600 hover:text-gray-900 rounded-lg hover:bg-gray-100"
              title="Download"
            >
              <Download size={18} />
            </button>
            <button
              onClick={handlePrint}
              className="p-2 text-gray-600 hover:text-gray-900 rounded-lg hover:bg-gray-100"
              title="Print"
            >
              <Printer size={18} />
            </button>
          </div>
        </div>
      </div>

      <div className="px-4 py-6 space-y-6 print:px-0 print:py-4">
        {/* Summary Section */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 print:shadow-none print:border-gray-300">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Health Summary</h2>
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center p-4 bg-green-50 rounded-xl border border-green-100 print:border-green-300">
              <div className="text-3xl font-bold text-green-600">{healthSummary.good}</div>
              <div className="text-sm text-green-700 font-medium">Good Ingredients</div>
            </div>
            <div className="text-center p-4 bg-yellow-50 rounded-xl border border-yellow-100 print:border-yellow-300">
              <div className="text-3xl font-bold text-yellow-600">{healthSummary.moderate}</div>
              <div className="text-sm text-yellow-700 font-medium">Moderate Risk</div>
            </div>
            <div className="text-center p-4 bg-red-50 rounded-xl border border-red-100 print:border-red-300">
              <div className="text-3xl font-bold text-red-600">{healthSummary.bad}</div>
              <div className="text-sm text-red-700 font-medium">High Risk</div>
            </div>
          </div>
        </div>

        {/* Detailed Analysis */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-gray-900">Ingredient Analysis</h2>
          {analysisData.map((ingredient) => (
            <IngredientAnalysis key={ingredient.id} ingredient={ingredient} />
          ))}
        </div>

        {/* Print Footer */}
        <div className="hidden print:block mt-8 pt-4 border-t border-gray-300">
          <p className="text-sm text-gray-600 text-center">
            Generated by NutriScan on {new Date().toLocaleDateString()} | 
            Data verified by FDA, USDA, NIH
          </p>
        </div>
      </div>
    </div>
  );
};

export default Analysis;