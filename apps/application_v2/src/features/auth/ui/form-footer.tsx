// import { Button, Field } from '@/shared/ui';
// import { cn } from 'cn';
// import { Loader2 } from 'lucide-react';

// export function FormFooter({
//   createPending,
//   isRegister,
//   toggle,
//   variant = 'default',
// }: {
//   createPending: boolean;
//   isRegister: boolean;
//   toggle: () => void;
//   variant?: 'default' | 'mobile';
// }) {
//   const isMobile = variant === 'mobile';
//   return (
//     <Field orientation="vertical" className="flex flex-col gap-6 mt-4">
//       <Field orientation="horizontal" className="justify-start flex flex-row">
//         <Button
//           type="submit"
//           form="login-form"
//           disabled={createPending}
//           className={cn('w-full', isMobile && 'h-12')}
//         >
//           {createPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
//           {isRegister ? 'Зарегистрироваться' : 'Войти'}
//         </Button>
//       </Field>
//       <Field orientation="horizontal" className="justify-end flex flex-row ">
//         <p className="text-sm text-muted-foreground">
//           {isRegister ? 'Уже зарегистрированы? ' : 'Нет аккаунта? '}
//           <span
//             onClick={toggle}
//             className="text-primary font-bold  cursor-pointer  transition-colors leading-none pb-0.5"
//           >
//             {isRegister ? 'Войти' : 'Создать'}
//           </span>
//         </p>
//       </Field>
//     </Field>
//   );
// }
import { Button, Field } from '@/shared/ui';
import { cn } from '@/shared/lib'; // Исправлен путь импорта
import { Loader2 } from 'lucide-react';

interface FormFooterProps {
  createPending: boolean;
  isRegister: boolean;
  toggle: () => void;
  variant?: 'default' | 'mobile';
}

export function FormFooter({
  createPending,
  isRegister,
  toggle,
  variant = 'default',
}: FormFooterProps) {
  const isMobile = variant === 'mobile';

  return (
    <Field
      orientation="vertical"
      className={cn('flex flex-col w-full', isMobile ? 'gap-6 mt-2' : 'gap-4 mt-4')}
    >
      <Button
        type="submit"
        form="login-form"
        disabled={createPending}
        className={cn('w-full', isMobile && 'h-12 text-base')}
      >
        {createPending && (
          <Loader2 className={cn('mr-2 animate-spin', isMobile ? 'h-5 w-5' : 'h-4 w-4')} />
        )}
        {isRegister ? 'Зарегистрироваться' : 'Войти'}
      </Button>

      <div className="flex justify-end">
        <p className={cn('text-muted-foreground', isMobile ? 'text-base' : 'text-sm')}>
          {isRegister ? 'Уже зарегистрированы? ' : 'Нет аккаунта? '}
          <button
            type="button"
            onClick={toggle}
            className={cn(
              'text-primary font-bold cursor-pointer transition-colors hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm',
              isMobile && 'py-1 px-0.5',
            )}
          >
            {isRegister ? 'Войти' : 'Создать'}
          </button>
        </p>
      </div>
    </Field>
  );
}
