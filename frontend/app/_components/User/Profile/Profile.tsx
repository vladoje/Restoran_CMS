"use client";
import { FaSave } from "react-icons/fa";
import { FaUser } from "react-icons/fa6";
import { useProfile } from "./useProfile";
import Modal from "@/app/_components/Modal";
import { UserAvatar } from "./UserAvatar";
import Input from "../../Input";
import { ProfileActions } from "./ProfileActions";

import { MojJSON } from '@/app/_lib/Interfaces';
import { Window } from '@/app/_components/User/Profile/ProfileWindow';
import { useClientJSON } from "@/app/_context/CMSContext/clientJSONStore";

function Page({
  slug,
  json,
isEditing=false,
}: {
  slug: string;
  json?: Record<string, MojJSON>;
  isEditing?: boolean;

}) {

   const json2 = useClientJSON().json;
   if(!json){
     json=json2
    }
  const {
    username,
    setUsername,
    user,
    // handleClick,
    // handleDelete,
    handleLogout,
  } = useProfile();

  return (
    <Modal>
      <main
        id="profile"
        className="mx-auto my-6 w-full max-w-lg overflow-hidden rounded-3xl border border-[var(--restaurant-border)] bg-[var(--restaurant-surface)] shadow-[0_24px_70px_rgba(45,33,27,0.08)]"
        style={json['profile'].css || {}}
      >
        <div className="border-b border-[var(--restaurant-border)] bg-[var(--restaurant-bg-muted)]/50 px-6 py-5 sm:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--restaurant-secondary)]">
            Korisnički nalog
          </p>
        </div>

        <div className="px-6 py-7 sm:px-8">
          <UserAvatar json={json} username={user.name} />

          <div id="profile-inputs" className="space-y-5" style={json['profile-inputs'].css || {}}>
            <div className="group">
              <Input
                disabled={isEditing}
                clientJSON={json}
                label={
                  <p
                    id="profile-input-username"
                    className="mb-2 flex items-center gap-2 text-sm font-medium text-[var(--restaurant-text)]"
                    style={json['profile-input-username'].css || {}}
                  >
                    {json['profile-input-username'].icon === 'FaUser' && <FaUser size={14} />}
                    <span>{json['profile-input-username'].text}</span>
                  </p>
                }
                value={username}
                setValue={setUsername}
              />
            </div>

            <button
              // onClick={handleClick}
              id="profile-save-button"
              style={json['profile-save-button'].css || {}}
              className={`inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--restaurant-accent)] px-5 py-3 font-semibold text-[var(--restaurant-accent-contrast)] shadow-sm transition hover:bg-[var(--restaurant-accent-hover)] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--restaurant-accent)] ${isEditing ? 'cursor-default' : 'cursor-pointer'}`}
            >
              {json['profile-save-button'].icon === 'FaSave' && <FaSave size={15} />}
              {json['profile-save-button'].text}
            </button>
          </div>
        </div>

        <ProfileActions isEditing={isEditing} slug={slug} json={json} />
      </main>

      {/* <Modal.Window name="obrisi"> */}
      {/* <Window handle={handleDelete} odjavi={false} /> */}
      {/* </Modal.Window> */}

      <Modal.Window isEditing={isEditing} name="odjavi" pozadinaJSON={json['window-pozadina']?.css || {}}>
        <Window
          handle={handleLogout}
          isEditing={isEditing}
          href="/login"
          odjavi={true}
          json={json}
        />
      </Modal.Window>
    </Modal>
  );
}

export default Page;
