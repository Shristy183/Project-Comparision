import axios from 'axios';

const OPENALEX_API_BASE = 'https://api.openalex.org';

/**
 * Fetch works from OpenAlex API
 * @param {string} query - Search query
 * @param {number} limit - Number of results to fetch
 * @returns {Promise<Object>} OpenAlex API response
 */
export const searchOpenAlex = async (query, limit = 10) => {
  try {
    const response = await axios.get(`${OPENALEX_API_BASE}/works`, {
      params: {
        search: query,
        per_page: limit,
        sort: 'relevance_score:desc'
      }
    });
    return response.data;
  } catch (error) {
    console.error('OpenAlex API Error:', error);
    throw error;
  }
};

/**
 * Get citation count for a specific OpenAlex ID
 * @param {string} openAlexId - OpenAlex work ID
 * @returns {Promise<number>} Citation count
 */
export const getOpenAlexCitationCount = async (openAlexId) => {
  try {
    const response = await axios.get(`${OPENALEX_API_BASE}/works/${openAlexId}`);
    return response.data.cited_by_count || 0;
  } catch (error) {
    console.error('OpenAlex Citation Error:', error);
    return 0;
  }
};

/**
 * Analyze OpenAlex data quality metrics
 * @param {Array} works - Array of work objects
 * @returns {Object} Quality metrics
 */
export const analyzeOpenAlexQuality = (works) => {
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
    if (work.referenced_works && work.referenced_works.length > 0) worksWithReferences++;
    if (work.doi) worksWithDoi++;
    if (work.title) worksWithTitle++;
    if (work.authorships && work.authorships.length > 0) worksWithAuthor++;
  });

  return {
    completeness: ((worksWithDoi + worksWithTitle + worksWithAuthor) / (totalWorks * 3)) * 100,
    metadataQuality: (totalFields / totalWorks) / 25 * 100, // Normalized to 100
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
export const getOpenAlexCitationStats = (works) => {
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
    .map(work => work.cited_by_count || 0)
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
