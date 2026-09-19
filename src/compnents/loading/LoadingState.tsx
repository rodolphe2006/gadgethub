import "./loadingState.css";
import LoadingDots from "./LoadingDots";

type LoadingStateProps = {
  message: string;
};

function LoadingState({ message }: LoadingStateProps) {
  return (
    <div className="loading-state" role="status" aria-live="polite">
      <LoadingDots label={message} />
      <p>{message}</p>
    </div>
  );
}

export default LoadingState;
