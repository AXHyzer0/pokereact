const SkeletonCard = () => {
  return (
    <div className="skeleton-card">
      <div className="skeleton-lights">
        <div className="skeleton-circle skeleton-main-light" />
        <div className="skeleton-small-lights">
          <div className="skeleton-circle" />
          <div className="skeleton-circle" />
          <div className="skeleton-circle" />
        </div>
      </div>
      <div className="skeleton-screen-bezel">
        <div className="skeleton-screen" />
      </div>
      <div className="skeleton-info">
        <div className="skeleton-line skeleton-line-name" />
        <div className="skeleton-line skeleton-line-types" />
      </div>
    </div>
  );
};

export default SkeletonCard;
