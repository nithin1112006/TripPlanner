interface EmptyStateProps {
  message?: string;
}

export function EmptyState({ message = 'No trips found.' }: EmptyStateProps) {
  return (
    <div role="status" className="empty-state">
      <p>{message}</p>
    </div>
  );
}
