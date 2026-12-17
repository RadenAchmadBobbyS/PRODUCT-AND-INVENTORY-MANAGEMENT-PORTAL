'use client';

import { useState, type ReactNode } from 'react';
import Image from 'next/image';
import { ImageOff } from 'lucide-react';
import { cn } from '@/lib/cn';
import { isSupportedImageSrc } from '@/lib/image';

interface ThumbnailProps {
  src?: string;
  alt: string;
  allowedHostnames?: readonly string[];
  fallbackIcon?: ReactNode;
  sizeClassName?: string;
  imageClassName?: string;
  sizes?: string;
  iconSize?: number;
  loading?: 'eager' | 'lazy';
}

export function Thumbnail({
  src,
  alt,
  allowedHostnames,
  fallbackIcon,
  sizeClassName = 'size-12 rounded-lg',
  imageClassName = 'object-cover',
  sizes = '48px',
  iconSize = 20,
  loading,
}: ThumbnailProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const canRenderImage =
    isSupportedImageSrc(src, allowedHostnames) && failedSrc !== src;

  return (
    <div
      className={cn(
        'relative flex shrink-0 items-center justify-center overflow-hidden bg-slate-100 text-slate-400',
        sizeClassName,
      )}
    >
      {canRenderImage ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          loading={loading}
          className={imageClassName}
          onError={() => setFailedSrc(src)}
        />
      ) : (
        (fallbackIcon ?? <ImageOff size={iconSize} aria-hidden='true' />)
      )}
    </div>
  );
}
