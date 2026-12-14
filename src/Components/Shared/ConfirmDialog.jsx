import Modal from './Modal';
export default function ConfirmDialog({ open, title = 'Please confirm', message, confirmLabel = 'Confirm', tone = 'danger', onConfirm, onCancel }) {
  return (
    <Modal open={open} onClose={onCancel} title={title} size="sm"
      footer={<><button className="btn btn-outline" onClick={onCancel}>Cancel</button><button className={`btn ${tone === 'danger' ? 'btn-danger' : 'btn-primary'}`} onClick={onConfirm}>{confirmLabel}</button></>}>
      <p className="text-sm text-ink-600">{message}</p>
    </Modal>
  );
}
