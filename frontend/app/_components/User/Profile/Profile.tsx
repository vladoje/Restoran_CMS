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
      <main id="profile" style={json['profile'].css || {}}>
        {/* AVATAR SEKCIJA */}
        <UserAvatar json={json} username={user.name} />

        {/* FORMA ZA PODATKE */}
        <div id="profile-inputs" style={json['profile-inputs'].css || {}}>
          {/* KORISNIČKO IME */}
          <div className={`group `}>
            <Input
              disabled={isEditing}
              clientJSON={json}
              label={
                <p id="profile-input-username" style={json['profile-input-username'].css || {}}>
                  {json['profile-input-username'].icon === 'FaUser' && <FaUser size={10} />}
                  <span>{json['profile-input-username'].text}</span>
                </p>
              }
              value={username}
              setValue={setUsername}
            />
          </div>

          {/* DUGME ZA SPAŠAVANJE */}
          <button
            // onClick={handleClick}
            
            id="profile-save-button"
            style={json['profile-save-button'].css || {}}
            className={isEditing ? `cursor-default` : `cursor-pointer`}
          >
            {json['profile-save-button'].icon === 'FaSave' && <FaSave />}{' '}
            {json['profile-save-button'].text}
          </button>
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
