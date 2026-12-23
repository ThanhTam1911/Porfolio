import {useState} from 'react';
import {ImageIcon} from 'lucide-react';

interface ResilientImageProps {
  src: string | null | undefined;
  alt: string;
  className?: string;
  containerClassName?: string;
  fallbackTitle?: string;
  placeholderLabel?: string;
  loading?: 'lazy' | 'eager';
  fit?: 'cover' | 'contain';
}

export function ResilientImage({
  src,
  alt,
  className = '',
  containerClassName = '',
  fallbackTitle,
  placeholderLabel,
  loading = 'lazy',
  fit = 'cover',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center border border-dashed border-[#83C5E8] bg-[#F5FAFC] text-[#56718A] px-4 py-6 text-center select-none ${containerClassName || className}`}
      >
        <ImageIcon className="w-6 h-6 mb-2 text-[#83C5E8]" strokeWidth={1.5} />
        <span className="text-[13px] font-medium leading-snug text-[#56718A]">
          {placeholderLabel || fallbackTitle || 'Ảnh đang cập nhật'}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding={loading === 'eager' ? 'sync' : 'async'}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`${fit === 'contain' ? 'object-contain' : 'object-cover'} ${className}`}
    />
  );
}
