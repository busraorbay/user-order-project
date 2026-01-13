import { Toast } from 'devextreme-react/toast';

export default function ToastNotification({ config, onHiding }) {
  return (
    <Toast
      visible={config.visible}
      message={config.message}
      type={config.type} 
      onHiding={onHiding}
      displayTime={3000}
      position={{
        my: 'top right',
        at: 'top right',
        offset: '-20 20',
      }}
    />
  );
}
