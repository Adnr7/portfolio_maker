import React, { createContext, useContext, useReducer, useEffect, useCallback } from 'react';
import { supabase, isSupabaseConfigured } from '../lib/supabaseClient';
import useAuthStore from '../store/authStore';

// Storage key for localStorage fallback
const STORAGE_KEY = 'portfoliomaker_data';

// Initial state
const initialState = {
    portfolios: [],
    activePortfolioId: null,
    categories: [
        { id: 'wedding', name: 'Wedding', color: '#f59e0b' },
        { id: 'portrait', name: 'Portrait', color: '#8b5cf6' },
        { id: 'landscape', name: 'Landscape', color: '#06b6d4' },
        { id: 'product', name: 'Product', color: '#10b981' },
        { id: 'street', name: 'Street', color: '#ef4444' },
    ],
    images: [],
    settings: {
        industry: 'photography',
        theme: 'dark'
    },
    loading: false
};

// Action types
const ACTIONS = {
    SET_PORTFOLIOS: 'SET_PORTFOLIOS',
    CREATE_PORTFOLIO: 'CREATE_PORTFOLIO',
    UPDATE_PORTFOLIO: 'UPDATE_PORTFOLIO',
    DELETE_PORTFOLIO: 'DELETE_PORTFOLIO',
    SET_ACTIVE_PORTFOLIO: 'SET_ACTIVE_PORTFOLIO',
    ADD_SECTION: 'ADD_SECTION',
    UPDATE_SECTION: 'UPDATE_SECTION',
    DELETE_SECTION: 'DELETE_SECTION',
    REORDER_SECTIONS: 'REORDER_SECTIONS',
    ADD_IMAGE: 'ADD_IMAGE',
    UPDATE_IMAGE: 'UPDATE_IMAGE',
    DELETE_IMAGE: 'DELETE_IMAGE',
    ADD_CATEGORY: 'ADD_CATEGORY',
    DELETE_CATEGORY: 'DELETE_CATEGORY',
    UPDATE_SETTINGS: 'UPDATE_SETTINGS',
    LOAD_STATE: 'LOAD_STATE',
    SET_LOADING: 'SET_LOADING'
};

// Reducer
function portfolioReducer(state, action) {
    switch (action.type) {
        case ACTIONS.SET_LOADING:
            return { ...state, loading: action.payload };

        case ACTIONS.SET_PORTFOLIOS:
            return { ...state, portfolios: action.payload, loading: false };

        case ACTIONS.LOAD_STATE:
            return { ...initialState, ...action.payload };

        case ACTIONS.CREATE_PORTFOLIO: {
            const newPortfolio = {
                id: action.payload.id || `portfolio-${Date.now()}`,
                title: action.payload.title || 'Untitled Portfolio',
                description: action.payload.description || '',
                template: action.payload.template || 'minimal',
                theme: {
                    primaryColor: '#f59e0b',
                    fontFamily: 'Outfit',
                    ...action.payload.theme
                },
                sections: action.payload.sections || [],
                createdAt: action.payload.created_at || new Date().toISOString(),
                updatedAt: action.payload.updated_at || new Date().toISOString(),
                published: action.payload.published || false
            };
            return {
                ...state,
                portfolios: [...state.portfolios, newPortfolio],
                activePortfolioId: newPortfolio.id
            };
        }

        case ACTIONS.UPDATE_PORTFOLIO: {
            return {
                ...state,
                portfolios: state.portfolios.map(p =>
                    p.id === action.payload.id
                        ? { ...p, ...action.payload.updates, updatedAt: new Date().toISOString() }
                        : p
                )
            };
        }

        case ACTIONS.DELETE_PORTFOLIO: {
            return {
                ...state,
                portfolios: state.portfolios.filter(p => p.id !== action.payload.id),
                activePortfolioId: state.activePortfolioId === action.payload.id
                    ? null
                    : state.activePortfolioId
            };
        }

        case ACTIONS.SET_ACTIVE_PORTFOLIO:
            return { ...state, activePortfolioId: action.payload.id };

        case ACTIONS.ADD_SECTION: {
            const newSection = {
                id: `section-${Date.now()}`,
                type: action.payload.type,
                title: action.payload.title || 'New Section',
                items: [],
                config: action.payload.config || {}
            };
            return {
                ...state,
                portfolios: state.portfolios.map(p =>
                    p.id === action.payload.portfolioId
                        ? { ...p, sections: [...p.sections, newSection], updatedAt: new Date().toISOString() }
                        : p
                )
            };
        }

        case ACTIONS.UPDATE_SECTION: {
            return {
                ...state,
                portfolios: state.portfolios.map(p =>
                    p.id === action.payload.portfolioId
                        ? {
                            ...p,
                            sections: p.sections.map(s =>
                                s.id === action.payload.sectionId
                                    ? { ...s, ...action.payload.updates }
                                    : s
                            ),
                            updatedAt: new Date().toISOString()
                        }
                        : p
                )
            };
        }

        case ACTIONS.DELETE_SECTION: {
            return {
                ...state,
                portfolios: state.portfolios.map(p =>
                    p.id === action.payload.portfolioId
                        ? {
                            ...p,
                            sections: p.sections.filter(s => s.id !== action.payload.sectionId),
                            updatedAt: new Date().toISOString()
                        }
                        : p
                )
            };
        }

        case ACTIONS.REORDER_SECTIONS: {
            return {
                ...state,
                portfolios: state.portfolios.map(p =>
                    p.id === action.payload.portfolioId
                        ? { ...p, sections: action.payload.sections, updatedAt: new Date().toISOString() }
                        : p
                )
            };
        }

        case ACTIONS.ADD_IMAGE: {
            const newImage = {
                id: `img-${Date.now()}`,
                url: action.payload.url,
                name: action.payload.name,
                categoryId: action.payload.categoryId || null,
                metadata: action.payload.metadata || {},
                addedAt: new Date().toISOString()
            };
            return {
                ...state,
                images: [...state.images, newImage]
            };
        }

        case ACTIONS.UPDATE_IMAGE: {
            return {
                ...state,
                images: state.images.map(img =>
                    img.id === action.payload.id
                        ? { ...img, ...action.payload.updates }
                        : img
                )
            };
        }

        case ACTIONS.DELETE_IMAGE: {
            return {
                ...state,
                images: state.images.filter(img => img.id !== action.payload.id)
            };
        }

        case ACTIONS.ADD_CATEGORY: {
            const newCategory = {
                id: `cat-${Date.now()}`,
                name: action.payload.name,
                color: action.payload.color || '#6b7280'
            };
            return {
                ...state,
                categories: [...state.categories, newCategory]
            };
        }

        case ACTIONS.DELETE_CATEGORY: {
            return {
                ...state,
                categories: state.categories.filter(c => c.id !== action.payload.id),
                images: state.images.map(img =>
                    img.categoryId === action.payload.id
                        ? { ...img, categoryId: null }
                        : img
                )
            };
        }

        case ACTIONS.UPDATE_SETTINGS:
            return {
                ...state,
                settings: { ...state.settings, ...action.payload }
            };

        default:
            return state;
    }
}

// Context
const PortfolioContext = createContext(null);

// Provider
export function PortfolioProvider({ children }) {
    const [state, dispatch] = useReducer(portfolioReducer, initialState);
    const user = useAuthStore(state => state.user);

    // Load portfolios from Supabase or localStorage
    useEffect(() => {
        async function loadPortfolios() {
            if (isSupabaseConfigured() && user?.id) {
                dispatch({ type: ACTIONS.SET_LOADING, payload: true });
                try {
                    const { data, error } = await supabase
                        .from('portfolios')
                        .select('*')
                        .eq('user_id', user.id)
                        .order('created_at', { ascending: false });

                    if (error) throw error;

                    const portfolios = data.map(p => ({
                        id: p.id,
                        title: p.title,
                        description: p.description,
                        template: p.template,
                        theme: p.theme || {},
                        sections: p.sections || [],
                        published: p.published,
                        createdAt: p.created_at,
                        updatedAt: p.updated_at
                    }));

                    dispatch({ type: ACTIONS.SET_PORTFOLIOS, payload: portfolios });
                } catch (error) {
                    console.error('Failed to load portfolios:', error);
                    dispatch({ type: ACTIONS.SET_LOADING, payload: false });
                }
            } else {
                // Fallback to localStorage
                try {
                    const saved = localStorage.getItem(STORAGE_KEY);
                    if (saved) {
                        const parsed = JSON.parse(saved);
                        dispatch({ type: ACTIONS.LOAD_STATE, payload: parsed });
                    }
                } catch (error) {
                    console.warn('Failed to load portfolio data:', error);
                }
            }
        }

        loadPortfolios();
    }, [user?.id]);

    // Save to localStorage as fallback (when not using Supabase)
    useEffect(() => {
        if (!isSupabaseConfigured()) {
            try {
                localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
            } catch (error) {
                console.warn('Failed to save portfolio data:', error);
            }
        }
    }, [state]);

    // Sync portfolio to Supabase
    const syncPortfolioToSupabase = useCallback(async (portfolio) => {
        if (!isSupabaseConfigured() || !user?.id) return;

        try {
            await supabase
                .from('portfolios')
                .upsert({
                    id: portfolio.id,
                    user_id: user.id,
                    title: portfolio.title,
                    description: portfolio.description,
                    template: portfolio.template,
                    theme: portfolio.theme,
                    sections: portfolio.sections,
                    published: portfolio.published,
                    updated_at: new Date().toISOString()
                });
        } catch (error) {
            console.error('Failed to sync portfolio:', error);
        }
    }, [user?.id]);

    // Action creators
    const createPortfolio = useCallback(async (data) => {
        if (isSupabaseConfigured() && user?.id) {
            try {
                const { data: newPortfolio, error } = await supabase
                    .from('portfolios')
                    .insert({
                        user_id: user.id,
                        title: data.title || 'Untitled Portfolio',
                        description: data.description || '',
                        template: data.template || 'minimal',
                        theme: data.theme || { primaryColor: '#f59e0b', fontFamily: 'Outfit' },
                        sections: [],
                        published: false
                    })
                    .select()
                    .single();

                if (error) throw error;

                dispatch({ type: ACTIONS.CREATE_PORTFOLIO, payload: newPortfolio });
                return newPortfolio;
            } catch (error) {
                console.error('Supabase create failed, falling back to localStorage:', error);
                // Fall back to localStorage creation
                dispatch({ type: ACTIONS.CREATE_PORTFOLIO, payload: data });
                return data;
            }
        } else {
            dispatch({ type: ACTIONS.CREATE_PORTFOLIO, payload: data });
            return data;
        }
    }, [user?.id]);

    const updatePortfolio = useCallback(async (id, updates) => {
        dispatch({ type: ACTIONS.UPDATE_PORTFOLIO, payload: { id, updates } });

        if (isSupabaseConfigured() && user?.id) {
            try {
                await supabase
                    .from('portfolios')
                    .update({
                        ...updates,
                        updated_at: new Date().toISOString()
                    })
                    .eq('id', id)
                    .eq('user_id', user.id);
            } catch (error) {
                console.error('Failed to update portfolio:', error);
            }
        }
    }, [user?.id]);

    const deletePortfolio = useCallback(async (id) => {
        dispatch({ type: ACTIONS.DELETE_PORTFOLIO, payload: { id } });

        if (isSupabaseConfigured() && user?.id) {
            try {
                await supabase
                    .from('portfolios')
                    .delete()
                    .eq('id', id)
                    .eq('user_id', user.id);
            } catch (error) {
                console.error('Failed to delete portfolio:', error);
            }
        }
    }, [user?.id]);

    const setActivePortfolio = useCallback((id) => {
        dispatch({ type: ACTIONS.SET_ACTIVE_PORTFOLIO, payload: { id } });
    }, []);

    const addSection = useCallback(async (portfolioId, type, title, config) => {
        dispatch({ type: ACTIONS.ADD_SECTION, payload: { portfolioId, type, title, config } });

        // Sync to Supabase
        setTimeout(() => {
            const portfolio = state.portfolios.find(p => p.id === portfolioId);
            if (portfolio) syncPortfolioToSupabase(portfolio);
        }, 100);
    }, [state.portfolios, syncPortfolioToSupabase]);

    const updateSection = useCallback(async (portfolioId, sectionId, updates) => {
        dispatch({ type: ACTIONS.UPDATE_SECTION, payload: { portfolioId, sectionId, updates } });

        setTimeout(() => {
            const portfolio = state.portfolios.find(p => p.id === portfolioId);
            if (portfolio) syncPortfolioToSupabase(portfolio);
        }, 100);
    }, [state.portfolios, syncPortfolioToSupabase]);

    const deleteSection = useCallback(async (portfolioId, sectionId) => {
        dispatch({ type: ACTIONS.DELETE_SECTION, payload: { portfolioId, sectionId } });

        setTimeout(() => {
            const portfolio = state.portfolios.find(p => p.id === portfolioId);
            if (portfolio) syncPortfolioToSupabase(portfolio);
        }, 100);
    }, [state.portfolios, syncPortfolioToSupabase]);

    const reorderSections = useCallback(async (portfolioId, sections) => {
        dispatch({ type: ACTIONS.REORDER_SECTIONS, payload: { portfolioId, sections } });

        setTimeout(() => {
            const portfolio = state.portfolios.find(p => p.id === portfolioId);
            if (portfolio) syncPortfolioToSupabase(portfolio);
        }, 100);
    }, [state.portfolios, syncPortfolioToSupabase]);

    const addImage = useCallback((url, name, categoryId, metadata) => {
        dispatch({ type: ACTIONS.ADD_IMAGE, payload: { url, name, categoryId, metadata } });
    }, []);

    const updateImage = useCallback((id, updates) => {
        dispatch({ type: ACTIONS.UPDATE_IMAGE, payload: { id, updates } });
    }, []);

    const deleteImage = useCallback((id) => {
        dispatch({ type: ACTIONS.DELETE_IMAGE, payload: { id } });
    }, []);

    const addCategory = useCallback((name, color) => {
        dispatch({ type: ACTIONS.ADD_CATEGORY, payload: { name, color } });
    }, []);

    const deleteCategory = useCallback((id) => {
        dispatch({ type: ACTIONS.DELETE_CATEGORY, payload: { id } });
    }, []);

    const updateSettings = useCallback((settings) => {
        dispatch({ type: ACTIONS.UPDATE_SETTINGS, payload: settings });
    }, []);

    // Get active portfolio
    const activePortfolio = state.portfolios.find(p => p.id === state.activePortfolioId) || null;

    // Get images by category
    const getImagesByCategory = useCallback((categoryId) => {
        if (!categoryId) return state.images.filter(img => !img.categoryId);
        return state.images.filter(img => img.categoryId === categoryId);
    }, [state.images]);

    const value = {
        ...state,
        activePortfolio,
        getImagesByCategory,
        createPortfolio,
        updatePortfolio,
        deletePortfolio,
        setActivePortfolio,
        addSection,
        updateSection,
        deleteSection,
        reorderSections,
        addImage,
        updateImage,
        deleteImage,
        addCategory,
        deleteCategory,
        updateSettings
    };

    return (
        <PortfolioContext.Provider value={value}>
            {children}
        </PortfolioContext.Provider>
    );
}

// Hook
export function usePortfolio() {
    const context = useContext(PortfolioContext);
    if (!context) {
        throw new Error('usePortfolio must be used within a PortfolioProvider');
    }
    return context;
}

export { ACTIONS };
