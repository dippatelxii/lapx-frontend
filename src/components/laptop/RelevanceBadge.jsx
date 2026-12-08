/**
 * Page-ranking result for one laptop: how many of the search words it contains (matchedTerms / queryTerms)
 * and its score = total times those words appear in the listing (from the inverted index).
 */
export default function RelevanceBadge({ score, matchedTerms, queryTerms }) {
  if (!queryTerms) return null;
  const full = matchedTerms === queryTerms;
  return (
    <span
      className={`relevance-badge${full ? ' full' : ''}`}
      title={`Matches ${matchedTerms} of ${queryTerms} search word${queryTerms === 1 ? '' : 's'}; `
        + `the words appear ${score} time${score === 1 ? '' : 's'} in this listing (relevance score ${score}).`}
    >
      <span className="relevance-meter" aria-hidden="true">
        {Array.from({ length: queryTerms }, (_, i) => <i key={i} className={i < matchedTerms ? 'on' : ''} />)}
      </span>
      Relevance <strong>{score}</strong>
      <span className="relevance-words">· {matchedTerms}/{queryTerms} words</span>
    </span>
  );
}
