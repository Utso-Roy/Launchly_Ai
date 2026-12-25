export default function ProductSkeletons({ count = 4 }) {
  return (
    <div role="status" aria-label="Loading products" className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
      {Array.from({ length: count }, (_, index) => (
        <div key={index} aria-hidden="true" className="panel product-card gap-3">
          <div className="placeholder product-preview" />
          <div className="placeholder h-5 w-3/4 rounded" />
          <div className="placeholder h-4 w-1/2 rounded" />
        </div>
      ))}
    </div>
  );
}
