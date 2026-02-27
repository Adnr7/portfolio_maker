import React, { useState } from 'react';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Card from '../../components/ui/Card';
import './CategoryManager.css';

/**
 * Category Manager Component
 * Organize and manage photo categories
 */
const CategoryManager = ({
    categories = [],
    images = [],
    onAddCategory,
    onDeleteCategory,
    onUpdateImage,
    className = ''
}) => {
    const [newCategoryName, setNewCategoryName] = useState('');
    const [selectedColor, setSelectedColor] = useState('#f59e0b');
    const [draggedImage, setDraggedImage] = useState(null);
    const [expandedCategory, setExpandedCategory] = useState(null);

    const colorOptions = [
        '#f59e0b', '#8b5cf6', '#06b6d4', '#10b981', '#ef4444',
        '#ec4899', '#6366f1', '#14b8a6', '#f97316', '#84cc16'
    ];

    const handleAddCategory = () => {
        if (newCategoryName.trim()) {
            onAddCategory?.(newCategoryName.trim(), selectedColor);
            setNewCategoryName('');
        }
    };

    const handleDragStart = (e, image) => {
        setDraggedImage(image);
        e.dataTransfer.effectAllowed = 'move';
    };

    const handleDragOver = (e) => {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
    };

    const handleDrop = (e, categoryId) => {
        e.preventDefault();
        if (draggedImage) {
            onUpdateImage?.(draggedImage.id, { categoryId });
            setDraggedImage(null);
        }
    };

    const getImagesForCategory = (categoryId) => {
        return images.filter(img => img.categoryId === categoryId);
    };

    const getUncategorizedImages = () => {
        return images.filter(img => !img.categoryId);
    };

    return (
        <div className={`category-manager ${className}`}>
            {/* Add Category */}
            <Card variant="default" className="add-category-card">
                <Card.Body>
                    <h3>Create Category</h3>
                    <div className="add-category-form">
                        <Input
                            placeholder="Category name..."
                            value={newCategoryName}
                            onChange={(e) => setNewCategoryName(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleAddCategory()}
                        />
                        <div className="color-options">
                            {colorOptions.map(color => (
                                <button
                                    key={color}
                                    className={`color-btn ${selectedColor === color ? 'active' : ''}`}
                                    style={{ background: color }}
                                    onClick={() => setSelectedColor(color)}
                                />
                            ))}
                        </div>
                        <Button
                            variant="primary"
                            onClick={handleAddCategory}
                            disabled={!newCategoryName.trim()}
                        >
                            Add Category
                        </Button>
                    </div>
                </Card.Body>
            </Card>

            {/* Categories List */}
            <div className="categories-grid">
                {categories.map(category => {
                    const categoryImages = getImagesForCategory(category.id);
                    const isExpanded = expandedCategory === category.id;

                    return (
                        <div
                            key={category.id}
                            className={`category-item ${isExpanded ? 'expanded' : ''}`}
                            onDragOver={handleDragOver}
                            onDrop={(e) => handleDrop(e, category.id)}
                        >
                            <div
                                className="category-header"
                                onClick={() => setExpandedCategory(isExpanded ? null : category.id)}
                            >
                                <div className="category-info">
                                    <span
                                        className="category-dot"
                                        style={{ background: category.color }}
                                    />
                                    <span className="category-name">{category.name}</span>
                                    <span className="category-count">{categoryImages.length}</span>
                                </div>
                                <div className="category-actions">
                                    <button
                                        className="category-delete"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            onDeleteCategory?.(category.id);
                                        }}
                                    >
                                        ✕
                                    </button>
                                </div>
                            </div>

                            {isExpanded && (
                                <div className="category-images">
                                    {categoryImages.length === 0 ? (
                                        <div className="drop-hint">
                                            Drag images here to categorize
                                        </div>
                                    ) : (
                                        <div className="images-grid">
                                            {categoryImages.map(img => (
                                                <div
                                                    key={img.id}
                                                    className="image-thumb"
                                                    draggable
                                                    onDragStart={(e) => handleDragStart(e, img)}
                                                >
                                                    {img.url ? (
                                                        <img src={img.url} alt={img.name} />
                                                    ) : (
                                                        <span className="thumb-placeholder">📷</span>
                                                    )}
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>

            {/* Uncategorized Images */}
            <Card variant="outline" className="uncategorized-card">
                <Card.Body>
                    <h4>Uncategorized ({getUncategorizedImages().length})</h4>
                    <p className="uncategorized-hint">Drag images to categories above</p>

                    {getUncategorizedImages().length > 0 ? (
                        <div className="images-grid">
                            {getUncategorizedImages().map(img => (
                                <div
                                    key={img.id}
                                    className="image-thumb"
                                    draggable
                                    onDragStart={(e) => handleDragStart(e, img)}
                                >
                                    {img.url ? (
                                        <img src={img.url} alt={img.name} />
                                    ) : (
                                        <span className="thumb-placeholder">📷</span>
                                    )}
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="empty-uncategorized">
                            All images are categorized! 🎉
                        </div>
                    )}
                </Card.Body>
            </Card>
        </div>
    );
};

export default CategoryManager;
