import { X } from 'lucide-react';
import { Recipe } from '../types';
import { useState } from 'react';
import './RecipeForm.css';

interface RecipeFormProps {
  recipe?: Recipe;
  onSubmit: (recipe: Omit<Recipe, 'id' | 'user_id' | 'created_at' | 'updated_at'>) => Promise<void>;
  onClose: () => void;
  isLoading?: boolean;
}

export function RecipeForm({ recipe, onSubmit, onClose, isLoading = false }: RecipeFormProps) {
  const [formData, setFormData] = useState({
    title: recipe?.title || '',
    description: recipe?.description || '',
    prep_time: recipe?.prep_time || 0,
    cook_time: recipe?.cook_time || 0,
    servings: recipe?.servings || 1,
    difficulty: recipe?.difficulty || 'medium' as const,
    ingredients: recipe?.ingredients || [''],
    instructions: recipe?.instructions || [''],
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSubmit({
      ...formData,
      ingredients: formData.ingredients.filter(i => i.trim()),
      instructions: formData.instructions.filter(i => i.trim()),
    });
  };

  const addIngredient = () => {
    setFormData(prev => ({
      ...prev,
      ingredients: [...prev.ingredients, ''],
    }));
  };

  const removeIngredient = (index: number) => {
    setFormData(prev => ({
      ...prev,
      ingredients: prev.ingredients.filter((_, i) => i !== index),
    }));
  };

  const updateIngredient = (index: number, value: string) => {
    setFormData(prev => ({
      ...prev,
      ingredients: prev.ingredients.map((ing, i) => (i === index ? value : ing)),
    }));
  };

  const addInstruction = () => {
    setFormData(prev => ({
      ...prev,
      instructions: [...prev.instructions, ''],
    }));
  };

  const removeInstruction = (index: number) => {
    setFormData(prev => ({
      ...prev,
      instructions: prev.instructions.filter((_, i) => i !== index),
    }));
  };

  const updateInstruction = (index: number, value: string) => {
    setFormData(prev => ({
      ...prev,
      instructions: prev.instructions.map((inst, i) => (i === index ? value : inst)),
    }));
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{recipe ? 'Edit Recipe' : 'Create Recipe'}</h2>
          <button className="close-btn" onClick={onClose}>
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="recipe-form">
          <div className="form-group">
            <label htmlFor="title">Recipe Title *</label>
            <input
              id="title"
              type="text"
              value={formData.title}
              onChange={e => setFormData(prev => ({ ...prev, title: e.target.value }))}
              placeholder="e.g., Classic Steak Pie"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              value={formData.description}
              onChange={e => setFormData(prev => ({ ...prev, description: e.target.value }))}
              placeholder="Tell us about your recipe..."
              rows={3}
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="prep_time">Prep Time (minutes)</label>
              <input
                id="prep_time"
                type="number"
                min="0"
                value={formData.prep_time}
                onChange={e => setFormData(prev => ({ ...prev, prep_time: Number(e.target.value) }))}
              />
            </div>
            <div className="form-group">
              <label htmlFor="cook_time">Cook Time (minutes)</label>
              <input
                id="cook_time"
                type="number"
                min="0"
                value={formData.cook_time}
                onChange={e => setFormData(prev => ({ ...prev, cook_time: Number(e.target.value) }))}
              />
            </div>
            <div className="form-group">
              <label htmlFor="servings">Servings</label>
              <input
                id="servings"
                type="number"
                min="1"
                value={formData.servings}
                onChange={e => setFormData(prev => ({ ...prev, servings: Number(e.target.value) }))}
              />
            </div>
            <div className="form-group">
              <label htmlFor="difficulty">Difficulty</label>
              <select
                id="difficulty"
                value={formData.difficulty}
                onChange={e => setFormData(prev => ({ ...prev, difficulty: e.target.value as 'easy' | 'medium' | 'hard' }))}
              >
                <option value="easy">Easy</option>
                <option value="medium">Medium</option>
                <option value="hard">Hard</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <div className="form-label-row">
              <label>Ingredients</label>
              <button
                type="button"
                className="add-btn"
                onClick={addIngredient}
              >
                + Add
              </button>
            </div>
            <div className="list-items">
              {formData.ingredients.map((ingredient, index) => (
                <div key={index} className="list-item">
                  <input
                    type="text"
                    value={ingredient}
                    onChange={e => updateIngredient(index, e.target.value)}
                    placeholder="e.g., 2 cups flour"
                  />
                  {formData.ingredients.length > 1 && (
                    <button
                      type="button"
                      className="remove-btn"
                      onClick={() => removeIngredient(index)}
                    >
                      <X size={18} />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="form-group">
            <div className="form-label-row">
              <label>Instructions</label>
              <button
                type="button"
                className="add-btn"
                onClick={addInstruction}
              >
                + Add
              </button>
            </div>
            <div className="list-items">
              {formData.instructions.map((instruction, index) => (
                <div key={index} className="list-item">
                  <div className="instruction-number">{index + 1}</div>
                  <textarea
                    value={instruction}
                    onChange={e => updateInstruction(index, e.target.value)}
                    placeholder="Describe the step..."
                    rows={2}
                  />
                  {formData.instructions.length > 1 && (
                    <button
                      type="button"
                      className="remove-btn"
                      onClick={() => removeInstruction(index)}
                    >
                      <X size={18} />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="form-actions">
            <button type="button" className="btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-primary" disabled={isLoading}>
              {isLoading ? 'Saving...' : recipe ? 'Update Recipe' : 'Create Recipe'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
