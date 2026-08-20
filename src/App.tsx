import { useState } from 'react';
import { ThemedButton, ThemedPanel } from './components';
import { withTheme, type ThemeType } from './hoc/withTheme';
import './App.css';

// Оборачиваем компоненты в HOC
const ThemedButtonWithTheme = withTheme(ThemedButton);
const ThemedPanelWithTheme = withTheme(ThemedPanel);

function App() {
  const [theme, setTheme] = useState<ThemeType>('light');

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const containerStyles = {
    light: {
      backgroundColor: '#ffffff',
      color: '#1a1a1a',
      minHeight: '100vh',
    },
    dark: {
      backgroundColor: '#0d0d1a',
      color: '#e0e0e0',
      minHeight: '100vh',
    },
  };

  return (
    <div className="app" style={containerStyles[theme]}>
      <div className="container">
        <h1>🎨 HOC для управления темой</h1>

        <div className="controls">
          <button onClick={toggleTheme} className="toggle-btn">
            {theme === 'light' ? '🌙 Переключить на темную' : '☀️ Переключить на светлую'}
          </button>
          <span className="theme-status">
            Текущая тема: <strong>{theme}</strong>
          </span>
        </div>

        <div className="components-demo">
          <ThemedPanelWithTheme
            theme={theme}
            title="Панель с темой"
          >
            <p>Это содержимое панели. Тема меняется вместе с переключением.</p>
            <p>Стили панели адаптируются под светлую или темную тему.</p>
            <div style={{ marginTop: '16px', display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <ThemedButtonWithTheme theme={theme}>
                Основная кнопка
              </ThemedButtonWithTheme>
              <ThemedButtonWithTheme theme={theme}>
                Действие
              </ThemedButtonWithTheme>
            </div>
          </ThemedPanelWithTheme>

          <div className="info-box">
            <h3>ℹ️ Как это работает</h3>
            <ul>
              <li>
                <strong>HOC withTheme</strong> — оборачивает компонент и передает ему проп <code>theme</code>
              </li>
              <li>
                <strong>Состояние темы</strong> — хранится в <code>App</code> и передается через пропсы
              </li>
              <li>
                <strong>Компоненты</strong> — используют <code>theme</code> для изменения стилей
              </li>
              <li>
                <strong>displayName</strong> — сохранен для удобства отладки
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;