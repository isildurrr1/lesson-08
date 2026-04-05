import { useContext, useState } from 'react';
import { Tooltip } from '@shared/ui/Tooltip/Tooltip';
import { TooltipPosition } from '@shared/ui/Tooltip/TooltipPosition';
import { ConfirmDialog } from '@shared/ui/ConfirmDialog/ConfirmDialog';
import { useConfirmDialog } from '@shared/ui/ConfirmDialog/useConfirmDialog';
import { ThemeContext } from '@shared/context/ThemeContext';
import styles from './PortalShowcase.module.css';

export function PortalShowcase() {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const { dialogState, showConfirmDialog, handleConfirm, handleCancel } = useConfirmDialog();
  const [deleteStatus, setDeleteStatus] = useState('');
  const [parentClicks, setParentClicks] = useState(0);

  const handleDelete = async () => {
    const confirmed = await showConfirmDialog({
      title: 'Удалить элемент?',
      description: 'Это действие необратимо.',
    });
    setDeleteStatus(confirmed ? 'Элемент удалён.' : 'Удаление отменено.');
  };

  return (
    <div className={styles.page} data-theme={theme}>
      <h1>Portal Showcase</h1>

      <button className={styles.btnTheme} onClick={toggleTheme}>
        Тема: {theme === 'light' ? 'Светлая' : 'Тёмная'}
      </button>

      {/* Tooltip */}
      <div className={styles.section}>
        <h2>1. Tooltip (портал в #tooltip-root)</h2>
        <Tooltip content="Подсказка сверху" position={TooltipPosition.Top}>
          <span className={styles.triggerBox}>Наведи (сверху)</span>
        </Tooltip>
        <Tooltip content="Подсказка снизу" position={TooltipPosition.Bottom}>
          <span className={styles.triggerBox}>Наведи (снизу)</span>
        </Tooltip>
        <Tooltip content="Подсказка слева" position={TooltipPosition.Left}>
          <span className={styles.triggerBox}>Наведи (слева)</span>
        </Tooltip>
        <Tooltip content="Подсказка справа" position={TooltipPosition.Right}>
          <span className={styles.triggerBox}>Наведи (справа)</span>
        </Tooltip>
      </div>

      {/* Event isolation */}
      <div className={styles.section}>
        <h2>2. Всплытие событий</h2>
        <div
          className={styles.parentBox}
          onClick={() => setParentClicks((n) => n + 1)}
        >
          Родительский блок (кликов: {parentClicks})
          <br />
          <br />
          <Tooltip content="Наведи — родительский клик не блокируется" position={TooltipPosition.Top}>
            <span className={styles.triggerBox}>Tooltip внутри родителя</span>
          </Tooltip>
        </div>
      </div>

      {/* ConfirmDialog */}
      <div className={styles.section}>
        <h2>3. ConfirmDialog (портал в #dialog-root)</h2>
        <button className={styles.btnDelete} onClick={handleDelete}>
          Удалить
        </button>
        <div className={styles.status}>{deleteStatus}</div>
      </div>

      {dialogState && (
        <ConfirmDialog
          title={dialogState.title}
          description={dialogState.description}
          onConfirm={handleConfirm}
          onCancel={handleCancel}
        />
      )}
    </div>
  );
}
