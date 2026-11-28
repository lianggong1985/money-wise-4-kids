import React from 'react';
import { useEconomy } from '../../context/EconomyContext';

export function ToastNotification() {
  const { notification, dismissNotification } = useEconomy();

  if (!notification) return null;

  return (
    <div className="cartoon-toast">
      <span style={{ fontSize: '22px' }}>{notification.icon || '✨'}</span>
      <span>{notification.message}</span>
      <button
        onClick={dismissNotification}
        style={{
          background: 'none',
          border: 'none',
          color: '#047857',
          cursor: 'pointer',
          fontSize: '16px',
          fontWeight: 700,
          marginLeft: '8px'
        }}
      >
        ✕
      </button>
    </div>
  );
}
