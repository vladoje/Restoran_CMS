import { CSSProperties } from 'react';
import { FaEnvelope, FaRegCircleDot } from 'react-icons/fa6';
import { MojJSON } from '@/app/_lib/Interfaces';

export   function PrivacyHeader({
  restaurantName,
  json,
  isEditing,
}: {
  restaurantName: string;
  json: Record<string, MojJSON>;
  isEditing?: boolean;
}) {
  return (
    <div id='privacy-header' style={json['privacy-header']?.css || {}}>
      <h1 id='privacy-header-naslov' style={json['privacy-header-naslov']?.css || {}}>
        {json['privacy-header-naslov']?.text}
      </h1>
      <p id='privacy-header-paragraf' style={json['privacy-header-paragraf']?.css || {}}>
        {json['privacy-header-paragraf']?.text}{' '}
        <span className="font-semibold text-slate-900">{restaurantName}</span>
      </p>
    </div>
  );
}
export   function PrivacySection({
  title,
  bodyText,
  titleStyle,
  bodyStyle,
  sectionStyle,
  headerStyle,
  circleStyle,
  isEditing,
}: {
  title?: string;
  bodyText?: string;
  titleStyle?: CSSProperties;
  bodyStyle?: CSSProperties;
  sectionStyle?: CSSProperties;
  headerStyle?: CSSProperties;
  circleStyle?: CSSProperties;
  isEditing?: boolean;
}) {
  return (
    <section id='privacy-body-section' style={sectionStyle || {}}>
      <div id='privacy-body-section-header' style={headerStyle || {}}>
        <FaRegCircleDot style={circleStyle || {}} />
        <h2 id='privacy-body-section-header-naslov' style={titleStyle || {}}>{title}</h2>
      </div>
      <p id='privacy-body-section-body' style={bodyStyle || {}}>{bodyText}</p>
    </section>
  );
}

export  function PrivacyContactInfo({
  restaurantEmail,
  json,
  isEditing,
}: {
  restaurantEmail: string;
  json: Record<string, MojJSON>;
  isEditing?: boolean;
}) {
  return (
    <div id='privacy-info' style={json['privacy-info']?.css || {}}>
      <FaEnvelope style={json['privacy-info-koverta']?.css || {}} />
      <div id='privacy-info-div' style={json['privacy-info-div']?.css || {}}>
        <p id='privacy-info-div-paragraf'>
          {json['privacy-info-div-paragraf']?.text}{' '}
          <span id='privacy-info-div-paragraf-span' style={json['privacy-info-div-paragraf-span']?.css || {}}>
            {json['privacy-info-div-paragraf-span']?.text}
          </span>
        </p>
        <p id='privacy-info-div-paragraf2'>
          {json['privacy-info-div-paragraf2']?.text}{' '}
          <a id='privacy-info-div-paragraf2-anchor'
            href={`mailto:${restaurantEmail}`}
            style={json['privacy-info-div-paragraf2-anchor']?.css || {}}
          >
            {json['privacy-info-div-paragraf2-anchor']?.text}
          </a>
        </p>
      </div>
    </div>
  );
}
