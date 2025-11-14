
export interface Destination {
  name: string;
  properties: number;
  imageUrl: string;
}

export type Page = 'home' | 'stories' | 'flights' | 'hotels' | 'login' | 'signup' | 'forgotPassword' | 'profile';