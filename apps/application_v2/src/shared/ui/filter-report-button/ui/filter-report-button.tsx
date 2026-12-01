'use client';

import { Button } from '@/shared/ui';
import { FileSpreadsheet } from 'lucide-react';
import { cn, useIsMobile } from '@/shared/lib';

interface IReportButtonProps {
  onClick: () => void;
  disabled?: boolean;
  className?: string;
}

export function FilterReportButton({ onClick, disabled, className }: IReportButtonProps) {
  const isMobile = useIsMobile();

  return (
    <div>
      <Button
        size="sm"
        variant={isMobile ? 'outline' : 'ghost'}
        className={cn('w-full px-5 min-h-0 text-xs', isMobile && 'h-9', className)}
        onClick={onClick}
        disabled={disabled}
      >
        <FileSpreadsheet className="h-4 w-4" />
        Отчет
      </Button>
    </div>
  );
}
