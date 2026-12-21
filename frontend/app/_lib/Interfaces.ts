export interface Sala {
  salaId: number;
  restoranId: number;
  width: number;
  height: number;
}
export interface Restoran {
  restoranId: number;
  ownerId: number;
  siteId: number;
  name: string;
  email: string;
  address: string;
  phone: string;
  buffer: number;
  trajanjeRezervacije: number;
  slug: string;
}

export interface Rezervacija {
  reservationId: number;
  restoranId: number;
  userId: number;
  tableId: number;
  dateTime: Date;
  durration: string;
  numberOfPeople: number;
  note: string;
  status: string;
}

export interface Sto {
  tableId: number;
  capacity: number;
  positionX: number;
  positionY: number;
  orientation: number;
  salaId: number;
  tableNumber: number;
}
export interface User {
  email: string;
  role: string;
  name: string;
  userId: number;
  passwordHash: string;
  provider?: string | null;
}
export interface UserRestoran {
  role: string;
  userId: number;
  id: number;
  restoranId: number;
}
export interface Foooter {
  footerId: number;
  hasContactInfo: boolean;
  hasLogo: boolean;
  classname: string;
  text: string;
}
export interface MojJSON {
  css?: Record<string, string>;
  text?: string;
  icon?: string;
}
export interface Sajt {
  header: any;
  siteId: number;
  headerId: number;
  footerId: number;
  primaryColor: string;
  secondaryColor: string;
  surfaceColor: string;
  textColor: string;
  backgroundColor: string;
  jsonCSS: Record<string, MojJSON>;
  logoUrl?: string | null;
}
export interface Headerr {
  headerId: number;
  hasLightModeSwitch: boolean;
  hasLogo: boolean;
  classname: string;
  text: string;
}
export interface Linkk {
  linkId: number;
  text: string;
  url: string;
  icon?: string;
  headerId?: number;
  footerId?: number;
}
export interface DBRezervacija {
  reservationId: number;
  restoranId: number;
  userId: number;
  tableId: number;
  dateTime: string;
  durration: number;
  numberOfPeople: number;
  note: string;
  status: string;
}
export interface OpeningHour {
  id: number;
  restoranId: number;
  dayOfWeek: number;
  startTime: string;
  endTime: string;
  isOpen: boolean;
}
export interface SlobodanDan {
  slobodanDanId: number;
  restoranId: number;
  date: string;
  isOpen: boolean;
  start: string;
  end: string;
  note: string;
}
