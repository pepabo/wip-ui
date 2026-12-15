export type Breakpoint = 'xxs' | 'xs' | 's' | 'm' | 'l' | 'xl'

export type Responsive<T> = T | Partial<Record<Breakpoint, T>>
