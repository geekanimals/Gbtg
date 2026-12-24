import Button from './Button';
import Notice from './Notice';

// What a page shows while it waits for the backend, or when the backend did not answer.
export default function Loading({ error, onRetry }) {
  if (!error) {
    return (
      <p className="muted" role="status">
        Loading…
      </p>
    );
  }
  return (
    <>
      <Notice tone="error">{error.message}</Notice>
      {onRetry && (
        <div className="actions">
          <Button variant="line" small onClick={onRetry}>
            Try again
          </Button>
        </div>
      )}
    </>
  );
}
