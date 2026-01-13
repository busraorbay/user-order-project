'use client';

import { Popup } from 'devextreme-react/popup';

export default function ProductImageModal({ visible, onHiding, imageUrl, title }) {
  return (
    <Popup
      visible={visible}
      onHiding={onHiding}
      dragEnabled={false}
      closeOnOutsideClick={true}
      showTitle={true}
      title={title}
      width={600}
      height={700}
      showCloseButton={true}
    >
      <div className="flex flex-col items-center justify-center h-full p-4">
        <div className="bg-white rounded-lg shadow-lg p-6 w-full">
          <img
            src={imageUrl}
            alt={title}
            className="max-w-full max-h-96 object-contain mx-auto rounded"
          />
          <div className="mt-4 p-3 bg-gray-50 rounded">
            <h3 className="font-semibold text-gray-900">{title}</h3>
          </div>
        </div>
      </div>
    </Popup>
  );
}