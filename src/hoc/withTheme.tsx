import React, { forwardRef } from 'react';

/** Тип темы */
export type ThemeType = 'light' | 'dark';

/** Пропсы для компонента с темой */
export interface ThemedProps {
    theme: ThemeType;
}

/**
 * Интерфейс пропсов, которые добавляет HOC
 */
export interface WithThemeProps {
    theme: ThemeType;
}

/**
 * HOC для передачи темы в оборачиваемый компонент
 */
export function withTheme<P extends ThemedProps>(
    WrappedComponent: React.ComponentType<P>  // ← заменили ComponentType на React.ComponentType
) {
    const WithTheme = forwardRef<any, Omit<P, keyof ThemedProps> & WithThemeProps>(
        (props, ref) => {
            const { theme, ...rest } = props as WithThemeProps & Omit<P, keyof ThemedProps>;

            return (
                <WrappedComponent
                    {...(rest as P)}
                    theme={theme}
                    ref={ref}
                />
            );
        }
    );

    const displayName = WrappedComponent.displayName || WrappedComponent.name || 'Component';
    WithTheme.displayName = `withTheme(${displayName})`;

    return WithTheme;
}