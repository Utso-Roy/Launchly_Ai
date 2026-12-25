import { useState } from "react";

const fallback = "data:image/svg+xml," + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><g fill="none" stroke="#7592a8" stroke-width="3"><rect x="32" y="36" width="36" height="28" rx="4"/><circle cx="43" cy="45" r="3"/><path d="M33 60l11-9 6 5 8-9 10 10"/></g></svg>'
);

function ImageRequest({ src, alt = "", ...props }) {
  const [status, setStatus] = useState(src ? "pending" : "failed");
  const failed = status === "failed";
  return (
    <img
      {...props}
      alt={failed && alt ? alt + " (image unavailable)" : alt}
      src={failed ? fallback : src}
      data-image={status}
      onLoad={() => !failed && setStatus("ready")}
      onError={() => setStatus("failed")}
    />
  );
}

export default function SkeletonImage(props) {
  return <ImageRequest key={props.src} {...props} />;
}
