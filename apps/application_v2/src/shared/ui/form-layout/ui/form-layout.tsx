// import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/shared/ui';
// import { FormCloseButton } from './form-close-button';

// interface FormLayoutProps {
//   title: string;
//   description: string;
//   onClose?: () => void;
//   children: React.ReactNode;
//   footer: React.ReactNode;
// }

// export function FormLayout({ title, description, onClose, children, footer }: FormLayoutProps) {
//   return (
//     <div className="container mx-auto flex items-center justify-center flex-col p-4 md:p-8 flex-1 ">
//       <Card className="w-full px-3 sm:max-w-md shadow-none md:shadow-sm border-0 md:border ring-0 md:ring-1 relative">
//         <div className="absolute right-3 top-3">
//           {onClose && <FormCloseButton handleClose={onClose} />}
//         </div>
//         <div className="flex flex-col gap-4">
//           <CardHeader>
//             <CardTitle>
//               <h3 className="scroll-m-20 text-2xl font-semibold tracking-tight">{title}</h3>
//             </CardTitle>
//             <CardDescription>{description}</CardDescription>
//           </CardHeader>
//           <CardContent>{children}</CardContent>
//           <CardFooter className="mt-2">{footer}</CardFooter>
//         </div>
//       </Card>
//     </div>
//   );
// }
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/shared/ui';
import { cn } from '@/shared/lib';
import { FormCloseButton } from './form-close-button';

interface FormLayoutProps {
  title: string;
  description?: string;
  onClose?: () => void;
  children: React.ReactNode;
  footer?: React.ReactNode;
  variant?: 'default' | 'mobile';
}

export function FormLayout({
  title,
  description,
  onClose,
  children,
  footer,
  variant = 'default',
}: FormLayoutProps) {
  const isMobile = variant === 'mobile';

  return (
    <div
      className={cn(
        'container mx-auto flex flex-1 flex-col items-center justify-center',
        isMobile ? 'p-2 sm:p-6' : 'p-4 md:p-8',
      )}
    >
      <Card
        className={cn(
          'relative w-full border-0 shadow-none',
          isMobile
            ? 'max-w-lg px-4 py-4 sm:px-6 bg-background shadow-none! border-none! ring-0!'
            : 'px-3 sm:max-w-md md:border md:shadow-sm',
        )}
      >
        {onClose && (
          <div className={cn('absolute', isMobile ? 'right-4 top-4' : 'right-3 top-3')}>
            <FormCloseButton handleClose={onClose} />
          </div>
        )}

        <div className="flex flex-col gap-4">
          <CardHeader className={cn(isMobile && 'space-y-2 pb-2')}>
            <CardTitle className={cn('scroll-m-20 font-semibold tracking-tight text-2xl')}>
              {title}
            </CardTitle>
            {description && (
              <CardDescription className={cn(isMobile && 'text-sm')}>{description}</CardDescription>
            )}
          </CardHeader>
          <CardContent>{children}</CardContent>
          {footer && <CardFooter className="mt-2">{footer}</CardFooter>}
        </div>
      </Card>
    </div>
  );
}
