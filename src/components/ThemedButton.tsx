import React from 'react';
import { type ThemeType } from '../hoc/withTheme';


/**
 * Интерфейс пропсов кнопки
 */
interface ThemedButtonProps extends ThemedProps {
    theme: ThemeType;
    /** Текст кнопки */
    children?: React.ReactNode;
    /** Дополнительные пропсы для button */
    [key: string]: any;
}

/**
 * Компонент кнопки с поддержкой темы.
 * Использует проп theme для изменения стилей.
 */
const ThemedButton: React.FC<ThemedButtonProps> = ({
    theme,
    children,
    ...rest
}) => {
    const buttonStyles = {
        light: {
            backgroundColor: '#ffffff',
            color: '#1a1a1a',
            border: '2px solid #e0e0e0',
        },
        dark: {
            backgroundColor: '#1a1a1a',
            color: '#ffffff',
            border: '2px solid #333333',
        },
    };

    const styles = buttonStyles[theme];

    return (
        <button
            {...rest}
            className={`themed-button themed-button--${theme}`}
            style={styles}
        >
            {children || 'Кнопка'}
        </button>
    );
};

export default ThemedButton;