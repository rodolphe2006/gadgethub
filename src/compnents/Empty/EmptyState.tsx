import type { ReactNode } from "react";
import { IoArrowForwardOutline } from "react-icons/io5";
import "./emptyState.css";

type EmptyStateProps = {
  icon: ReactNode;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
};

function EmptyState({
  icon,
  title,
  description,
  actionLabel,
  onAction,
}: EmptyStateProps) {
  return (
    <section className="empty-state" role="status">
      <div className="empty-state__visual" aria-hidden="true">
        <span className="empty-state__spark empty-state__spark--one" />
        <span className="empty-state__spark empty-state__spark--two" />
        <div className="empty-state__icon">{icon}</div>
      </div>
      <div className="empty-state__copy">
        <h2>{title}</h2>
        <p>{description}</p>
        {actionLabel && onAction && (
          <button
            className="empty-state__action"
            type="button"
            onClick={onAction}
          >
            {actionLabel}
            <IoArrowForwardOutline aria-hidden="true" />
          </button>
        )}
      </div>
    </section>
  );
}

export default EmptyState;
