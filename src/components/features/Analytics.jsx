import { useMemo } from 'react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import useAnalyticsStore from '../../store/analyticsStore';
import './Analytics.css';

export default function Analytics({ portfolioId }) {
  const getPortfolioStats = useAnalyticsStore(state => state.getPortfolioStats);
  const stats = useMemo(() => getPortfolioStats(portfolioId), [portfolioId, getPortfolioStats]);

  const chartData = useMemo(() => {
    return Object.entries(stats.viewsByDay || {}).map(([date, views]) => ({
      date: new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      views
    }));
  }, [stats.viewsByDay]);

  return (
    <div className="analytics-container">
      <h2>Analytics Dashboard</h2>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">👁️</div>
          <div className="stat-content">
            <div className="stat-value">{stats.totalViews}</div>
            <div className="stat-label">Total Views</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">👥</div>
          <div className="stat-content">
            <div className="stat-value">{stats.uniqueVisitors}</div>
            <div className="stat-label">Unique Visitors</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">📅</div>
          <div className="stat-content">
            <div className="stat-value">{stats.last30DaysViews}</div>
            <div className="stat-label">Last 30 Days</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">📈</div>
          <div className="stat-content">
            <div className="stat-value">
              {stats.last30DaysViews > 0 ? '+' : ''}
              {Math.round((stats.last30DaysViews / Math.max(stats.totalViews, 1)) * 100)}%
            </div>
            <div className="stat-label">Growth Rate</div>
          </div>
        </div>
      </div>

      {chartData.length > 0 && (
        <div className="chart-container">
          <h3>Views Over Time</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="views" stroke="#667eea" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}

      {chartData.length > 0 && (
        <div className="chart-container">
          <h3>Daily Views</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="views" fill="#764ba2" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}
