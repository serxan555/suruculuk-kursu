import type { ReactNode } from 'react';
import { cn } from '../../utils/cn';

interface PageContainerProps {
  children: ReactNode;
  className?: string;
  size?: 'default' | 'narrow';
}

export function PageContainer({
  children,
  className,
  size = 'default',
}: PageContainerProps) {
  return (
    <div
      className={cn(
        'page-container mx-auto w-full px-5 sm:px-8 lg:px-10 2xl:px-12',
        size === 'narrow' ? 'max-w-[1040px]' : 'max-w-[1360px]',
        className,
      )}
    >
      {children}
    </div>
  );
}
