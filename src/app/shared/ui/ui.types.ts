export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';

export type InputType = 'text' | 'email' | 'password' | 'number' | 'search' | 'date';

export interface SelectOption<T = string> {
  label: string;
  value: T;
}
