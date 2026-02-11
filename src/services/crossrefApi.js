import axios from 'axios';

const CROSSREF_API_BASE = 'https://api.crossref.org';

/**
 * Fetch works from Crossref API
 * @param {string} query - Search query
 * @param {number} limit - Number of results to fetch
 * @returns {Promise<Object>} Crossref API response
 */
export const searchCrossref = async (query, limit = 10) => {
  try {
    const response = await axios.get(`${CROSSREF_API_BASE}/works`, {
      params: {
        query,
        rows: limit,
        sort: 'relevance'
      }
    });
    return response.data;
  } catch (error) {
    console.error('Crossref API Error:', error);
    throw error;
  }
};

/**
 * Get citation count for a specific DOI
 * @param {string} doi - DOI identifier
 * @returns {Promise<number>} Citation count
 */
export const getCrossrefCitationCount = async (doi) => {
  try {
    const response = await axios.get(`${CROSSREF_API_BASE}/works/${doi}`);
    return response.data.message['is-referenced-by-count'] || 0;
  } catch (error) {
    console.error('Crossref Citation Error:', error);
    return 0;
  }
};

/**
 * Analyze Crossref data quality metrics
 * @param {Array} works - Array of work objects
 * @returns {Object} Quality metrics
 */
export const analyzeCrossrefQuality = (works) => {
  if (!works || works.length === 0) {
    return {
      completeness: 0,
      metadataQuality: 0,
      averageFields: 0,
      hasAbstract: 0,
      hasReferences: 0
    };
  }

  const totalWorks = works.length;
  let totalFields = 0;
  let worksWithAbstract = 0;
  let worksWithReferences = 0;
  let worksWithDoi = 0;
  let worksWithTitle = 0;
  let worksWithAuthor = 0;

  works.forEach(work => {
    const fields = Object.keys(work).length;
    totalFields += fields;

    if (work.abstract) worksWithAbstract++;
    if (work.reference && work.reference.length > 0) worksWithReferences++;
    if (work.DOI) worksWithDoi++;
    if (work.title && work.title.length > 0) worksWithTitle++;
    if (work.author && work.author.length > 0) worksWithAuthor++;
  });

  return {
    completeness: ((worksWithDoi + worksWithTitle + worksWithAuthor) / (totalWorks * 3)) * 100,
    metadataQuality: (totalFields / totalWorks) / 20 * 100, // Normalized to 100
    averageFields: totalFields / totalWorks,
    hasAbstract: (worksWithAbstract / totalWorks) * 100,
    hasReferences: (worksWithReferences / totalWorks) * 100,
    totalWorks
  };
};

/**
 * Get aggregated citation statistics
 * @param {Array} works - Array of work objects
 * @returns {Object} Citation statistics
 */
export const getCrossrefCitationStats = (works) => {
  if (!works || works.length === 0) {
    return {
      totalCitations: 0,
      averageCitations: 0,
      maxCitations: 0,
      minCitations: 0,
      medianCitations: 0
    };
  }

  const citations = works
    .map(work => work['is-referenced-by-count'] || 0)
    .filter(c => c >= 0)
    .sort((a, b) => a - b);

  const totalCitations = citations.reduce((sum, c) => sum + c, 0);
  const averageCitations = totalCitations / citations.length;
  const maxCitations = Math.max(...citations);
  const minCitations = Math.min(...citations);
  const medianCitations = citations.length > 0 
    ? citations[Math.floor(citations.length / 2)]
    : 0;

  return {
    totalCitations,
    averageCitations,
    maxCitations,
    minCitations,
    medianCitations,
    citationDistribution: citations
  };
};
