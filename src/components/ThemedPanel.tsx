import React from 'react';
import { type ThemeType } from '../hoc/withTheme';

/**
 * Интерфейс пропсов панели
 */
interface ThemedPanelProps extends ThemedProps {
    theme: ThemeType;
    /** Заголовок панели */
    title?: string;
    /** Содержимое панели */
    children?: React.ReactNode;
}

/**
 * Компонент панели с поддержкой темы.
 * Использует проп theme для изменения стилей.
 */
const ThemedPanel: React.FC<ThemedPanelProps> = ({
    theme,
    title,
    children
}) => {
    const panelStyles = {
        light: {
            backgroundColor: '#f5f5f5',
            color: '#1a1a1a',
            border: '1px solid #e0e0e0',
            boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
        },
        dark: {
            backgroundColor: '#2a2a2a',
            color: '#e0e0e0',
            border: '1px solid #444444',
            boxShadow: '0 2px 8px rgba(0,0,0,0.3)',
        },
    };

    const styles = panelStyles[theme];

    return (
        <div
            className={`themed-panel themed-panel--${theme}`}
            style={styles}
        >
            {title && <h2 className="panel-title">{title}</h2>}
            <div className="panel-content">
                {children}
            </div>
        </div>
    );
};

export default ThemedPanel;