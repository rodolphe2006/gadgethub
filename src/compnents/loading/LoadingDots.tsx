import "./loading.css";

type LoadingDotsProps = {
  label?: string;
};

function LoadingDots({ label = "Chargement en cours" }: LoadingDotsProps) {
  return (
    <span className="loading-dots" role="status" aria-label={label}>
      <span aria-hidden="true"></span>
      <span aria-hidden="true"></span>
      <span aria-hidden="true"></span>
    </span>
  );
}

export default LoadingDots;
