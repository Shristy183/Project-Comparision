import React, { useState } from 'react';
import SearchBar from './components/SearchBar';
import MetricCard from './components/MetricCard';
import ComparisonChart from './components/ComparisonChart';
import QualityScore from './components/QualityScore';
import DecisionInsights from './components/DecisionInsights';
import { searchCrossref, analyzeCrossrefQuality, getCrossrefCitationStats } from './services/crossrefApi';
import { searchOpenAlex, analyzeOpenAlexQuality, getOpenAlexCitationStats } from './services/openalexApi';
import './App.css';

function App() {
  const [loading, setLoading] = useState(false);
  const [crossrefData, setCrossrefData] = useState(null);
  const [openalexData, setOpenalexData] = useState(null);
  const [error, setError] = useState(null);

  const handleSearch = async (query) => {
    setLoading(true);
    setError(null);
    setCrossrefData(null);
    setOpenalexData(null);

    try {
      // Fetch data from both APIs in parallel
      const [crossrefResponse, openalexResponse] = await Promise.all([
        searchCrossref(query, 50),
        searchOpenAlex(query, 50)
      ]);

      // Process Crossref data
      const crossrefWorks = crossrefResponse.message?.items || [];
      const crossrefQuality = analyzeCrossrefQuality(crossrefWorks);
      const crossrefCitations = getCrossrefCitationStats(crossrefWorks);

      // Process OpenAlex data
      const openalexWorks = openalexResponse.results || [];
      const openalexQuality = analyzeOpenAlexQuality(openalexWorks);
      const openalexCitations = getOpenAlexCitationStats(openalexWorks);

      setCrossrefData({
        works: crossrefWorks,
        quality: crossrefQuality,
        citationStats: crossrefCitations
      });

      setOpenalexData({
        works: openalexWorks,
        quality: openalexQuality,
        citationStats: openalexCitations
      });
    } catch (err) {
      setError('Failed to fetch data. Please try again.');
      console.error('Search error:', err);
    } finally {
      setLoading(false);
    }
  };

  const getComparison = (crossrefVal, openalexVal, label) => {
    const diff = crossrefVal - openalexVal;
    const percentDiff = openalexVal > 0 ? ((diff / openalexVal) * 100) : 0;
    
    if (Math.abs(percentDiff) < 1) {
      return { type: 'neutral', text: 'Similar values' };
    }
    
    if (diff > 0) {
      return { 
        type: 'positive', 
        text: `${Math.abs(percentDiff).toFixed(1)}% higher than OpenAlex` 
      };
    } else {
      return { 
        type: 'negative', 
        text: `${Math.abs(percentDiff).toFixed(1)}% lower than OpenAlex` 
      };
    }
  };

  return (
    <div className="App">
      <header className="app-header">
        <h1>Database Comparison Dashboard</h1>
        <p className="subtitle">Compare Crossref and OpenAlex for Data Engineering Decisions</p>
      </header>

      <main className="app-main">
        <div className="search-wrapper">
          <SearchBar onSearch={handleSearch} loading={loading} />
        </div>

        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        {crossrefData && openalexData && (
          <>
            {/* Citation Metrics */}
            <section className="metrics-section">
              <h2 className="section-title">Citation Metrics</h2>
              <div className="metrics-grid">
                <MetricCard
                  dataDb="crossref"
                  title="Average Citations (Crossref)"
                  value={crossrefData.citationStats.averageCitations}
                  comparison={getComparison(
                    crossrefData.citationStats.averageCitations,
                    openalexData.citationStats.averageCitations,
                    'Average Citations'
                  )}
                  trend={crossrefData.citationStats.averageCitations > openalexData.citationStats.averageCitations ? 'up' : 'down'}
                />
                <MetricCard
                  dataDb="openalex"
                  title="Average Citations (OpenAlex)"
                  value={openalexData.citationStats.averageCitations}
                  comparison={getComparison(
                    openalexData.citationStats.averageCitations,
                    crossrefData.citationStats.averageCitations,
                    'Average Citations'
                  )}
                  trend={openalexData.citationStats.averageCitations > crossrefData.citationStats.averageCitations ? 'up' : 'down'}
                />
                <MetricCard
                  dataDb="crossref"
                  title="Total Citations (Crossref)"
                  value={crossrefData.citationStats.totalCitations}
                />
                <MetricCard
                  dataDb="openalex"
                  title="Total Citations (OpenAlex)"
                  value={openalexData.citationStats.totalCitations}
                />
                <MetricCard
                  dataDb="crossref"
                  title="Max Citations (Crossref)"
                  value={crossrefData.citationStats.maxCitations}
                />
                <MetricCard
                  dataDb="openalex"
                  title="Max Citations (OpenAlex)"
                  value={openalexData.citationStats.maxCitations}
                />
              </div>
            </section>

            {/* Quality Metrics */}
            <section className="metrics-section">
              <h2 className="section-title">Data Quality Metrics</h2>
              <div className="quality-grid">
                <div className="quality-column">
                  <h3 className="quality-title">Crossref Quality</h3>
                  <QualityScore score={crossrefData.quality.completeness} label="Completeness" />
                  <QualityScore score={crossrefData.quality.metadataQuality} label="Metadata Quality" />
                  <QualityScore score={crossrefData.quality.hasAbstract} label="Abstract Availability" />
                  <QualityScore score={crossrefData.quality.hasReferences} label="References Available" />
                </div>
                <div className="quality-column">
                  <h3 className="quality-title">OpenAlex Quality</h3>
                  <QualityScore score={openalexData.quality.completeness} label="Completeness" />
                  <QualityScore score={openalexData.quality.metadataQuality} label="Metadata Quality" />
                  <QualityScore score={openalexData.quality.hasAbstract} label="Abstract Availability" />
                  <QualityScore score={openalexData.quality.hasReferences} label="References Available" />
                </div>
              </div>
            </section>

            {/* Comparison Charts */}
            <section className="charts-section">
              <h2 className="section-title">Visual Comparisons</h2>
              <div className="charts-grid">
                <ComparisonChart
                  title="Average Citations Comparison"
                  data={{
                    crossref: crossrefData.citationStats.averageCitations,
                    openalex: openalexData.citationStats.averageCitations
                  }}
                  label1="Crossref"
                  label2="OpenAlex"
                />
                <ComparisonChart
                  title="Data Completeness Comparison"
                  data={{
                    crossref: crossrefData.quality.completeness,
                    openalex: openalexData.quality.completeness
                  }}
                  label1="Crossref"
                  label2="OpenAlex"
                />
                <ComparisonChart
                  title="Abstract Availability Comparison"
                  data={{
                    crossref: crossrefData.quality.hasAbstract,
                    openalex: openalexData.quality.hasAbstract
                  }}
                  label1="Crossref"
                  label2="OpenAlex"
                />
                <ComparisonChart
                  title="Total Works Retrieved"
                  data={{
                    crossref: crossrefData.quality.totalWorks,
                    openalex: openalexData.quality.totalWorks
                  }}
                  label1="Crossref"
                  label2="OpenAlex"
                />
              </div>
            </section>

            {/* Decision Insights */}
            <DecisionInsights crossrefData={crossrefData} openalexData={openalexData} />
          </>
        )}

        {!crossrefData && !loading && (
          <div className="welcome-message">
            <div className="welcome-illustration" aria-hidden="true">
              <span role="img">📊</span>
            </div>
            <p>Enter a search query above to compare Crossref and OpenAlex databases.</p>
            <p className="hint">Try "machine learning", "climate change", or "cancer research"</p>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
