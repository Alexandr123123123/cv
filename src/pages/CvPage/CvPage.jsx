import { CvCard } from '../../widgets/CvCard/CvCard';
import { PdfExportButton } from '../../widgets/PdfExportButton/PdfExportButton';
import { useRef, useState } from 'react';

import './CvPage.css';

export const CvPage = () => {
  const cvRef = useRef(null);
  const [showA4Guide, setShowA4Guide] = useState(false);

  return (
    <div className="cv-page-container">
      <div className="cv-action-buttons" style={{ display: 'flex', gap: '15px', marginBottom: '20px', alignItems: 'center' }}>
        <PdfExportButton targetRef={cvRef} />
        <button 
          onClick={() => setShowA4Guide(!showA4Guide)}
          style={{
            padding: '12px 24px',
            backgroundColor: showA4Guide ? '#ef4444' : '#f3f4f6',
            color: showA4Guide ? 'white' : '#111827',
            border: showA4Guide ? 'none' : '1px solid #d1d5db',
            borderRadius: '8px',
            cursor: 'pointer',
            fontWeight: '600',
            fontSize: '15px',
            transition: 'all 0.2s'
          }}
        >
          {showA4Guide ? 'Выключить границу A4' : 'Включить границу A4'}
        </button>
      </div>

      <div style={{ position: 'relative', width: '794px' }}>
        <div ref={cvRef}>
          <CvCard />
        </div>
        
        {showA4Guide && (
          <div style={{
            position: 'absolute',
            top: '1123px', /* 794px width * 1.4143 aspect ratio */
            left: '-30px',
            right: '-30px',
            borderTop: '3px dashed #ef4444',
            zIndex: 1000,
            pointerEvents: 'none'
          }}>
            <div style={{
              position: 'absolute',
              right: '0',
              top: '-32px',
              backgroundColor: '#ef4444',
              color: 'white',
              padding: '4px 10px',
              borderRadius: '6px',
              fontWeight: 'bold',
              fontSize: '14px',
              boxShadow: '0 2px 5px rgba(239,68,68,0.3)'
            }}>
              Конец страницы А4
            </div>
          </div>
        )}
      </div>
      
      <div className="cv-data-input-container">
        <h3>Исходные данные для резюме</h3>
        <p>Здесь будет собираться продиктованная вами информация...</p>
        <div className="cv-data-content">
          Целевая компания: HealthTech стартап Сергея Любарского.
Деятельность: Оздоровление людей, персонализированный подбор БАДов и программ физических упражнений.

Образование:
- Киевский политехнический институт (КПИ), Факультет электроники.
- Специальность: Инженер, "Микро- и наносистемная техника".
- Тема диплома: "Анализ медицинских изображений с помощью нейронных сетей" (отлично подходит под профиль HealthTech. Ссылка на работу: https://ela.kpi.ua/items/9c6cf8b6-8313-4cb3-8b48-dd071224f8aa).

Опыт работы:
- IT-специалист / Data Analyst (Дата-аналитик) в IT-компании.
- Сфера деятельности компании: Кибербезопасность (Cybersecurity).

Навыки:
- Языки и технологии: JavaScript, Python, C, Реляционные базы данных (SQL).
- Веб-разработка: Полный цикл разработки веб-приложений.
- Аналитика данных: Уверенная работа с аналитическими системами (Power BI).
- Автоматизация и ИИ: Практическое применение нейронных сетей и ИИ-агентов для решения рабочих задач.
- Инженерия: Профильные знания в области микро- и наносистемной техники.

Проекты (Портфолио):
- Разработаны 2 веб-сайта с использованием ИИ-агентов (AI Agents):
  1. https://www.sunberg.be/
  2. https://alexandr123123123.github.io/tempelor-website/

Принципы работы (Цитаты):
- «Лучшее — враг хорошего» (Принцип эффективности, озвученный Марком Солониным. Ссылка: https://www.youtube.com/watch?v=WMkJwT_pdFw).
- «Любая сложная задача — это совокупность несложных задач» (Умение декомпозировать и решать проблемы поэтапно).
        </div>
      </div>
    </div>
  );
};
