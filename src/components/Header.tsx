import { currentMonth } from '../utils/date.ts';
import './Header.css';

type HeaderProps = {
  batchName: string;
  total: number;
  inReview: number;
  onImportClick: () => void;
  onClearClick: () => void;
  onPdfClick: () => void;
  isExporting: boolean;
};

// Mostra a etiqueta só no site de atualização, para não confundir com o original
const IS_TEST_SITE = window.location.hostname.includes('atualizacao');

export function Header({
  batchName,
  total,
  inReview,
  onImportClick,
  onClearClick,
  onPdfClick,
  isExporting,
}: HeaderProps) {
  return (
    <header className="header">
      <div className="header-brand">
        {/* Logo e nome lado a lado, como uma marca só */}
        <div className="header-lockup">
          {/* Logo do Hesed: os arcos são o abrigo e o ponto é o cliente cuidado */}
          <svg className="header-logo" viewBox="0 0 120 120" aria-hidden="true">
            <rect width="120" height="120" rx="28" fill="#0e6b57" />
            <path
              d="M30 88 V56 A30 30 0 0 1 90 56 V88"
              fill="none"
              stroke="#fff"
              strokeOpacity="0.35"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <path
              d="M44 88 V60 A16 16 0 0 1 76 60 V88"
              fill="none"
              stroke="#fff"
              strokeWidth="7"
              strokeLinecap="round"
            />
            <circle cx="60" cy="76" r="9" fill="#9ff0c9" />
          </svg>
          <h1 className="header-title">Hesed</h1>
          {IS_TEST_SITE && (
            <span className="header-test-tag">Versão de teste</span>
          )}
        </div>
        <div className="header-info">
          <p className="header-subtitle">
            {batchName} · {total} clientes prioritários
            {inReview > 0 && ` · ${inReview} em análise`}
          </p>
          <div className="header-month-row">
            <p className="header-month">{currentMonth()}</p>
            <button
              type="button"
              className="header-pdf"
              disabled={isExporting}
              onClick={onPdfClick}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
              </svg>
              {isExporting ? 'Gerando...' : 'Baixar PDF'}
            </button>
          </div>
        </div>
      </div>

      <div className="header-actions">
        <button type="button" className="header-button" onClick={onImportClick}>
          Importar planilhas
        </button>
        <button
          type="button"
          className="header-button header-button-danger"
          onClick={onClearClick}
        >
          Limpar dados
        </button>
      </div>
    </header>
  );
}
