import { FaShieldHalved } from 'react-icons/fa6';
import Modal from '../../Modal';
import { useModal } from '@/app/_hooks/useModal';
import Link from 'next/link';

import { MojJSON } from '@/app/_lib/Interfaces';
const closeButtonJSON = {
  'close-button': {
    css: {
      flex: '1 1 0%',
      borderRadius: '0.75rem',
      borderWidth: '2px',
      paddingLeft: '1rem',
      paddingRight: '1rem',
      paddingTop: '0.75rem',
      paddingBottom: '0.75rem',
      fontSize: '0.875rem',
      lineHeight: '1.25rem',
      fontWeight: '700',
      color: 'var(--restaurant-text)',
      transitionProperty: 'color, backgroundColor, borderColor, text-decorationColor, fill, stroke',
      transitionTimingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)',
      transitionDuration: '150ms',
      backgroundColor: 'var(--restaurant-bg-muted)',
    },
    text: 'Odustani',
  },
};

export function CloseButton({
  clientJSON,
  isEditing=false,
}: {
  clientJSON?: Record<string, MojJSON>;
  isEditing?: boolean;
}) {
  const { close } = useModal();
  const json = clientJSON?.['close-button'] ? clientJSON : closeButtonJSON;

  return (
    <button
     
      id="close-button"
      onClick={()=>!isEditing&&close()}
      style={json['close-button']?.css || {}}
    >
      {json['close-button']?.text}
    </button>
  );
}
export function ProfileActions({
  slug,
  json,
  isEditing = false,
}: {
  slug: string;
  json: Record<string, MojJSON>;
  isEditing?: boolean;
}) {
  return (
    <div
      id="profile-actions"
      className="w-full"
      style={json['profile-actions']?.css || {}}
    >
      <Modal.Open opens="odjavi">
        <button
          id="profile-actions-odjavi-button"
          className={`w-full rounded-xl px-4 py-2.5 text-sm font-medium transition hover:bg-[var(--restaurant-bg-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--restaurant-accent)] ${isEditing ? 'cursor-default' : 'cursor-pointer'}`}
          style={json['profile-actions-odjavi-button']?.css || {}}
        >
          {json['profile-actions-odjavi-button']?.text}
        </button>
      </Modal.Open>
      <Modal.Open opens="obrisi">
        <button
          id="profile-actions-obrisi-button"
          className={`w-full rounded-xl border border-[var(--status-danger-200)] bg-[var(--status-danger-50)] px-4 py-2.5 text-sm font-semibold transition hover:bg-[var(--status-danger-100)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--status-danger-600)] ${isEditing ? 'cursor-default' : 'cursor-pointer'}`}
          style={json['profile-actions-obrisi-button']?.css || {}}
        >
          {json['profile-actions-obrisi-button']?.text}
        </button>
      </Modal.Open>
      {isEditing ? (
        <button
          id="profile-actions-privacy-policy-link"
          className="w-full rounded-xl px-4 py-2.5 text-sm font-medium transition hover:bg-[var(--restaurant-bg-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--restaurant-accent)]"
          style={json['profile-actions-privacy-policy-link']?.css || {}}
        >
          {' '}
          {json['profile-actions-privacy-policy-link'].icon === 'FaShieldHalved' && (
            <FaShieldHalved size={12} />
          )}{' '}
          {json['profile-actions-privacy-policy-link']?.text}
        </button>
      ) : (
        <Link
          id="profile-actions-privacy-policy-link"
          className="w-full justify-center rounded-xl px-4 py-2.5 text-sm font-medium transition hover:bg-[var(--restaurant-bg-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--restaurant-accent)]"
          style={json['profile-actions-privacy-policy-link']?.css || {}}
          href={isEditing ? `/${slug}/admin/edit/privacy-policy` : `/${slug}/privacy-policy`}
        >
          {json['profile-actions-privacy-policy-link'].icon === 'FaShieldHalved' && (
            <FaShieldHalved size={12} />
          )}{' '}
          {json['profile-actions-privacy-policy-link']?.text}
        </Link>
      )}
    </div>
  );
}
