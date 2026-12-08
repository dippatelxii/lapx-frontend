import { getErrorMessage, getFieldErrors } from '../../utils/errors';

/** Inline error box: the main message, plus per-field details for validation errors. */
export default function ErrorMessage({ error, onRetry }) {
  if (!error) return null;
  const fields = getFieldErrors(error);
  return (
    <div className="error-box" role="alert">
      <strong>{getErrorMessage(error)}</strong>
      {fields && (
        <ul>
          {Object.entries(fields).map(([field, msg]) => <li key={field}><b>{field}</b>: {msg}</li>)}
        </ul>
      )}
      {onRetry && <button type="button" className="link-btn" onClick={onRetry}>Try again</button>}
    </div>
  );
}
