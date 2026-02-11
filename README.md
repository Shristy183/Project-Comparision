# Database Comparison Dashboard

A React dashboard that compares Crossref and OpenAlex databases in terms of citation counts and data quality metrics to help data engineers make informed decisions about which database to use for specific purposes.

## Features

- **Citation Metrics Comparison**: Compare average citations, total citations, and citation distributions between Crossref and OpenAlex
- **Data Quality Analysis**: Evaluate metadata completeness, abstract availability, and reference data quality
- **Visual Comparisons**: Interactive charts and graphs for easy comparison
- **Decision Insights**: AI-powered recommendations on which database to use for specific use cases
- **Real-time Search**: Search both databases simultaneously and get instant comparisons

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Usage

1. Enter a search query in the search bar (e.g., "machine learning", "climate change")
2. Click "Compare Databases" to fetch data from both Crossref and OpenAlex
3. Review the comparison metrics, quality scores, and decision insights
4. Use the insights to determine which database best fits your data engineering needs

## API Information

### Crossref API
- Base URL: `https://api.crossref.org`
- No authentication required for basic queries
- Rate limits apply (see Crossref documentation)

### OpenAlex API
- Base URL: `https://api.openalex.org`
- No authentication required
- Rate limits apply (see OpenAlex documentation)

## Metrics Explained

### Citation Metrics
- **Average Citations**: Mean number of citations per work
- **Total Citations**: Sum of all citations across retrieved works
- **Max Citations**: Highest citation count in the dataset

### Quality Metrics
- **Completeness**: Percentage of works with essential metadata (DOI, title, author)
- **Metadata Quality**: Average number of metadata fields per work
- **Abstract Availability**: Percentage of works with abstracts
- **References Available**: Percentage of works with reference lists

## Decision Insights

The dashboard provides recommendations based on:
- Citation count comparisons
- Data quality metrics
- Metadata completeness
- Use case suitability

## Technologies Used

- React 18
- Recharts for data visualization
- Axios for API calls
- Lucide React for icons
- CSS3 for styling

## Project Structure

```
src/
  ├── components/          # React components
  │   ├── MetricCard.js
  │   ├── ComparisonChart.js
  │   ├── QualityScore.js
  │   ├── DecisionInsights.js
  │   └── SearchBar.js
  ├── services/            # API service modules
  │   ├── crossrefApi.js
  │   └── openalexApi.js
  ├── App.js              # Main application component
  └── index.js            # Entry point
```

## License

MIT
