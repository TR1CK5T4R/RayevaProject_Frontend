function ErrorState({ message = 'Something went wrong.', onRetry }) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-lg border border-danger/40 bg-danger/10 px-3 py-2 text-xs text-danger">
      <span>{message}</span>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="rounded-md border border-danger/60 px-2 py-1 text-[11px] font-medium text-danger hover:bg-danger/20"
        >
          Retry
        </button>
      )}
    </div>
  );
}

export default ErrorState;

