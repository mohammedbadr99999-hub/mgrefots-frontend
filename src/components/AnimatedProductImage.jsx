import React from 'react';
import './animated-product-image.css';

const motionImages = {
  creatine: '/products/3d/creatine-300g.webp',
  'creatine-150g': '/products/3d/creatine-150g.webp',
  citrulline: '/products/3d/citrulline.webp',
};

export default function AnimatedProductImage({ id, src, alt, loading = 'lazy', width, height }) {
  const motionSrc = motionImages[id];
  const [fallback, setFallback] = React.useState(false);
  React.useEffect(() => { setFallback(false); }, [id, src]);

  if (!motionSrc || fallback) {
    return <img src={src} alt={alt} loading={loading} width={width} height={height} />;
  }

  return (
    <span className="product-motion">
      <img
        className="product-motion-image"
        src={motionSrc}
        alt={alt}
        loading={loading}
        width={width}
        height={height}
        onError={() => setFallback(true)}
      />
    </span>
  );
}
