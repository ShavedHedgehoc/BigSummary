import { Controller, useFormContext } from 'react-hook-form';
import { Button, ButtonGroup, Field, FieldError, FieldLabel, Input } from '@/shared/ui';
import { cn } from '@/shared/lib';
import { useState } from 'react';
import { Eye } from 'lucide-react';
import { TRegisterInput } from '@repo/schemas';

export function NameField({ variant = 'default' }: { variant?: 'default' | 'mobile' }) {
  const { control } = useFormContext<TRegisterInput>();
  const isMobile = variant === 'mobile';
  return (
    <Controller
      name="name"
      control={control}
      render={({ field, fieldState }) => (
        <Field data-invalid={fieldState.invalid}>
          <FieldLabel htmlFor="login-form-name">ФИО</FieldLabel>
          <Input
            {...field}
            id="login-form-name"
            aria-invalid={fieldState.invalid}
            placeholder="Пожалуйста, введите ФИО"
            autoComplete="off"
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                const passwordInput = document.getElementById('login-form-email');
                if (passwordInput) {
                  passwordInput.focus();
                }
              }
            }}
            className={cn(
              'ring-0! ring-offset-0! shadow-none!',
              'outline-none! focus-visible:outline-none!',
              'focus:border-input focus-visible:border-input',
              isMobile && 'h-12',
            )}
          />
          {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
        </Field>
      )}
    />
  );
}

export function EmailField({ variant = 'default' }: { variant?: 'default' | 'mobile' }) {
  const { control } = useFormContext<TRegisterInput>();
  const isMobile = variant === 'mobile';
  return (
    <Controller
      name="email"
      control={control}
      render={({ field, fieldState }) => (
        <Field data-invalid={fieldState.invalid}>
          <FieldLabel htmlFor="login-form-email">Электропочта</FieldLabel>
          <Input
            {...field}
            id="login-form-email"
            aria-invalid={fieldState.invalid}
            placeholder="Пожалуйста, введите email"
            autoComplete="on"
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                const passwordInput = document.getElementById('login-form-password');
                if (passwordInput) {
                  passwordInput.focus();
                }
              }
            }}
            className={cn(
              'ring-0! ring-offset-0! shadow-none!',
              'outline-none! focus-visible:outline-none!',
              'focus:border-input focus-visible:border-input',
              isMobile && 'h-12',
            )}
          />
          {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
        </Field>
      )}
    />
  );
}

export function PasswordField({ variant = 'default' }: { variant?: 'default' | 'mobile' }) {
  const { control } = useFormContext<TRegisterInput>();
  const [isVisible, setIsVisible] = useState(false);
  const isMobile = variant === 'mobile';
  return (
    <Controller
      name="password"
      control={control}
      render={({ field, fieldState }) => (
        <Field data-invalid={fieldState.invalid}>
          <FieldLabel htmlFor="login-form-password">Пароль</FieldLabel>
          <ButtonGroup>
            <Input
              {...field}
              id="login-form-password"
              type={isVisible ? 'text' : 'password'}
              aria-invalid={fieldState.invalid}
              placeholder="Пожалуйста, введите пароль"
              autoComplete="current-password"
              className={cn(
                'ring-0! ring-offset-0! shadow-none!',
                'outline-none! focus-visible:outline-none!',
                'focus:border-input focus-visible:border-input',
                isMobile && 'h-12',
              )}
            />
            <Button
              type="button"
              variant="outline"
              className={cn(
                'border-l-0 ',
                'focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:outline-none',
                isMobile && 'h-12',
              )}
              onClick={(e) => {
                e.preventDefault();
                setIsVisible(!isVisible);
              }}
            >
              <Eye />
            </Button>
          </ButtonGroup>
          {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
        </Field>
      )}
    />
  );
}
