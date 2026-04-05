import ReactDOM from 'react-dom';
import { useContext } from 'react';
import { ThemeContext } from '@shared/context/ThemeContext';
import styles from './ConfirmDialog.module.css';

interface ConfirmDialogProps {
  title: string;
  description: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ConfirmDialog({ title, description, onConfirm, onCancel }: ConfirmDialogProps) {
  const { theme } = useContext(ThemeContext);
  const dialogRoot = document.getElementById('dialog-root')!;

  return ReactDOM.createPortal(
    <div className={styles.overlay} onClick={onCancel}>
      <div
        className={styles.dialog}
        data-theme={theme}
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className={styles.title}>{title}</h2>
        <p className={styles.description}>{description}</p>
        <div className={styles.actions}>
          <button className={styles.btnCancel} onClick={onCancel}>
            Отмена
          </button>
          <button className={styles.btnConfirm} onClick={onConfirm}>
            Подтвердить
          </button>
        </div>
      </div>
    </div>,
    dialogRoot,
  );
}
