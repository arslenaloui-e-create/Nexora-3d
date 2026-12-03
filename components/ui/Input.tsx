import React, { useId } from 'react';

interface BaseFieldProps {
  label?: string;
  error?: string;
  hint?: string;
  wrapperClassName?: string;
}

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement>,
    BaseFieldProps {}

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement>,
    BaseFieldProps {}

export interface SelectProps
  extends React.SelectHTMLAttributes<HTMLSelectElement>,
    BaseFieldProps {
  children: React.ReactNode;
}

function getControlClasses(hasError: boolean, className = '') {
  return [
    'w-full rounded-xl bg-[#0B1929] px-3.5 py-2.5 text-sm text-[#EAF2F8]',
    'placeholder:text-[#8A9BB0]/60 border transition-colors duration-150',
    'focus:outline-none focus:ring-2',
    hasError
      ? 'border-red-500 focus:border-red-500 focus:ring-red-500/30'
      : 'border-[#18334B] focus:border-[#00A9FF] focus:ring-[#00A9FF]/30',
    'disabled:opacity-50 disabled:cursor-not-allowed',
    className,
  ]
    .filter(Boolean)
    .join(' ');
}

function FieldWrapper({
  id,
  label,
  error,
  hint,
  wrapperClassName = '',
  children,
}: {
  id: string;
  label?: string;
  error?: string;
  hint?: string;
  wrapperClassName?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={['flex flex-col gap-1.5', wrapperClassName].filter(Boolean).join(' ')}>
      {label && (
        <label
          htmlFor={id}
          className="text-xs font-medium uppercase tracking-wider text-[#8A9BB0]"
        >
          {label}
        </label>
      )}
      {children}
      {error ? (
        <p className="text-xs text-red-400" role="alert">
          {error}
        </p>
      ) : (
        hint && <p className="text-xs text-[#8A9BB0]">{hint}</p>
      )}
    </div>
  );
}

export function Input({
  label,
  error,
  hint,
  wrapperClassName,
  className,
  id,
  ...rest
}: InputProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;

  return (
    <FieldWrapper
      id={fieldId}
      label={label}
      error={error}
      hint={hint}
      wrapperClassName={wrapperClassName}
    >
      <input
        id={fieldId}
        aria-invalid={Boolean(error) || undefined}
        className={getControlClasses(Boolean(error), className)}
        {...rest}
      />
    </FieldWrapper>
  );
}

export function Textarea({
  label,
  error,
  hint,
  wrapperClassName,
  className,
  id,
  rows = 4,
  ...rest
}: TextareaProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;

  return (
    <FieldWrapper
      id={fieldId}
      label={label}
      error={error}
      hint={hint}
      wrapperClassName={wrapperClassName}
    >
      <textarea
        id={fieldId}
        rows={rows}
        aria-invalid={Boolean(error) || undefined}
        className={getControlClasses(Boolean(error), `resize-y ${className ?? ''}`)}
        {...rest}
      />
    </FieldWrapper>
  );
}

export function Select({
  label,
  error,
  hint,
  wrapperClassName,
  className,
  id,
  children,
  ...rest
}: SelectProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;

  return (
    <FieldWrapper
      id={fieldId}
      label={label}
      error={error}
      hint={hint}
      wrapperClassName={wrapperClassName}
    >
      <select
        id={fieldId}
        aria-invalid={Boolean(error) || undefined}
        className={getControlClasses(Boolean(error), className)}
        {...rest}
      >
        {children}
      </select>
    </FieldWrapper>
  );
}
