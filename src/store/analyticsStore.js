import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useAnalyticsStore = create(
  persist(
    (set, get) => ({
      portfolioViews: {},
      sectionViews: {},
      visitorData: [],
      
      trackView: (portfolioId, metadata = {}) => {
        const timestamp = new Date().toISOString();
        const view = {
          id: `view-${Date.now()}`,
          portfolioId,
          timestamp,
          ...metadata
        };
        
        set(state => ({
          portfolioViews: {
            ...state.portfolioViews,
            [portfolioId]: (state.portfolioViews[portfolioId] || 0) + 1
          },
          visitorData: [...state.visitorData, view]
        }));
      },
      
      trackSectionView: (portfolioId, sectionId) => {
        const key = `${portfolioId}-${sectionId}`;
        set(state => ({
          sectionViews: {
            ...state.sectionViews,
            [key]: (state.sectionViews[key] || 0) + 1
          }
        }));
      },
      
      getPortfolioStats: (portfolioId) => {
        const state = get();
        const views = state.portfolioViews[portfolioId] || 0;
        const visitors = state.visitorData.filter(v => v.portfolioId === portfolioId);
        
        const last30Days = visitors.filter(v => {
          const date = new Date(v.timestamp);
          const thirtyDaysAgo = new Date();
          thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
          return date >= thirtyDaysAgo;
        });
        
        return {
          totalViews: views,
          uniqueVisitors: new Set(visitors.map(v => v.ip || v.id)).size,
          last30DaysViews: last30Days.length,
          viewsByDay: groupByDay(last30Days)
        };
      },
      
      clearAnalytics: (portfolioId) => {
        if (portfolioId) {
          set(state => ({
            portfolioViews: { ...state.portfolioViews, [portfolioId]: 0 },
            visitorData: state.visitorData.filter(v => v.portfolioId !== portfolioId)
          }));
        } else {
          set({ portfolioViews: {}, sectionViews: {}, visitorData: [] });
        }
      }
    }),
    {
      name: 'analytics-storage'
    }
  )
);

function groupByDay(visitors) {
  const grouped = {};
  visitors.forEach(v => {
    const date = new Date(v.timestamp).toISOString().split('T')[0];
    grouped[date] = (grouped[date] || 0) + 1;
  });
  return grouped;
}

export default useAnalyticsStore;
