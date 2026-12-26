import { useState } from 'react';
import Loader from '../Loader/Loader';
import css from './MovieImage.module.css';

interface MovieImageProps {
  src: string | null;
  alt: string;
  className?: string;
  fallbackText?: string;
  loaderSize?: number;
  loading?: 'lazy' | 'eager';
}

function MovieImage({
  src,
  alt,
  className = '',
  fallbackText = 'No image available',
  loaderSize = 40,
  loading = 'eager',
}: MovieImageProps) {
  const [isImageLoading, setIsImageLoading] = useState(true);
  const [isImageError, setIsImageError] = useState(false);

  return (
    <div className={`${css.wrapper} ${className}`}>
      {src && !isImageError ? (
        <>
          {isImageLoading && (
            <div className={css.placeholder}>
              <Loader color="#ffffff" size={loaderSize} />
            </div>
          )}

          <img
            src={src}
            alt={alt}
            loading={loading}
            className={css.image}
            onLoad={() => setIsImageLoading(false)}
            onError={() => {
              setIsImageLoading(false);
              setIsImageError(true);
            }}
            style={{
              visibility: isImageLoading ? 'hidden' : 'visible',
            }}
          />
        </>
      ) : (
        <div className={css.placeholder}>{fallbackText}</div>
      )}
    </div>
  );
}

export default MovieImage;
