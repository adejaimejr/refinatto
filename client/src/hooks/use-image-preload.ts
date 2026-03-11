import { useEffect } from 'react';

export function useImagePreload(images: string[], delay: number = 2000) {
  useEffect(() => {
    const timer = setTimeout(() => {
      images.forEach((src) => {
        const img = new Image();
        img.src = src;
      });
    }, delay);

    return () => clearTimeout(timer);
  }, [images, delay]);
}
