import { useState } from 'react';

interface DialogOptions {
  title: string;
  description: string;
}

interface DialogState extends DialogOptions {
  resolve: (value: boolean) => void;
}

export function useConfirmDialog() {
  const [dialogState, setDialogState] = useState<DialogState | null>(null);

  const showConfirmDialog = (options: DialogOptions): Promise<boolean> => {
    return new Promise((resolve) => {
      setDialogState({ ...options, resolve });
    });
  };

  const handleConfirm = () => {
    dialogState?.resolve(true);
    setDialogState(null);
  };

  const handleCancel = () => {
    dialogState?.resolve(false);
    setDialogState(null);
  };

  return { dialogState, showConfirmDialog, handleConfirm, handleCancel };
}
