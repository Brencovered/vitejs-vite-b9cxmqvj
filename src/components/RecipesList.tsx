import { Trash2, Edit2, Share2, Clock, Users, ChefHat } from 'lucide-react';
import { Recipe } from '../types';
import './RecipesList.css';

interface RecipesListProps {
  recipes: Recipe[];
  onEdit: (recipe: Recipe) => void;
  onDelete: (id: string) => Promise<void>;
  isLoading?: boolean;
}

export function RecipesList({ recipes, onEdit, onDelete, isLoading = false }: RecipesListProps) {
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy':
        return 'easy';
      case 'medium':
        return 'medium';
      case 'hard':
        return 'hard';
      default:
        return 'medium';
    }
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  if (recipes.length === 0) {
    return (
      <div className="empty-state">
        <ChefHat size={48} />
        <h3>No recipes yet</h3>
        <p>Create your first recipe to get started</p>
      </div>
    );
  }

  return (
    <div className="recipes-list">
      {recipes.map(recipe => (
        <div key={recipe.id} className="recipe-card">
          <div className="recipe-header">
            <div className="recipe-title-section">
              <h3>{recipe.title}</h3>
              <span className={`difficulty-badge ${getDifficultyColor(recipe.difficulty)}`}>
                {recipe.difficulty}
              </span>
            </div>
            <div className="recipe-actions">
              <button
                className="action-btn edit-btn"
                onClick={() => onEdit(recipe)}
                title="Edit"
              >
                <Edit2 size={18} />
              </button>
              <button
                className="action-btn share-btn"
                title="Share"
              >
                <Share2 size={18} />
              </button>
              <button
                className="action-btn delete-btn"
                onClick={() => onDelete(recipe.id)}
                disabled={isLoading}
                title="Delete"
              >
                <Trash2 size={18} />
              </button>
            </div>
          </div>

          {recipe.description && (
            <p className="recipe-description">{recipe.description}</p>
          )}

          <div className="recipe-meta">
            {recipe.prep_time > 0 && (
              <div className="meta-item">
                <Clock size={16} />
                <span>Prep: {recipe.prep_time}m</span>
              </div>
            )}
            {recipe.cook_time > 0 && (
              <div className="meta-item">
                <Clock size={16} />
                <span>Cook: {recipe.cook_time}m</span>
              </div>
            )}
            {recipe.servings > 0 && (
              <div className="meta-item">
                <Users size={16} />
                <span>Serves {recipe.servings}</span>
              </div>
            )}
          </div>

          <div className="recipe-footer">
            <span className="recipe-date">{formatDate(recipe.created_at)}</span>
            <span className="recipe-count">
              {recipe.ingredients.length} ingredients
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
