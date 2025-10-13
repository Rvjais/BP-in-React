import React from 'react';

function Image({
  src,
  alt = "Image Name",
  className = "",
  ...props
}) {

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={(e) => {
        // fallback to an inline SVG data URI (avoids external file/cache issues)
        e.target.src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300"><rect width="400" height="300" rx="16" fill="%23f3f4f6"/><g transform="translate(80 60)" fill="%239ca3af"><rect width="240" height="180" rx="8" fill="%23e5e7eb"/><path d="M20 140 L100 60 L160 120 L220 50 L260 110" stroke="%23cbd5e1" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" fill="none"/></g><text x="200" y="280" font-family="Arial, Helvetica, sans-serif" font-size="12" fill="%236b7280" text-anchor="middle">No image available</text></svg>'
      }}
      {...props}
    />
  );
}

export default Image;
