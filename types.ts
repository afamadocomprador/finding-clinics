
export interface Clinic {
  id: string;
  name: string;
  address: string;
  postalCode: string;
  city: string;
  phone: string;
  lat: number;
  lng: number;
  featured?: boolean;
}

export interface MapPosition {
  top: string;
  left: string;
}
