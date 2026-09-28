export type Language = 
  | 'All'
  | 'English'
  | 'Kannada'
  | 'Hindi'
  | 'Tamil'
  | 'Telugu'
  | 'Malayalam'
  | 'Bengali'
  | 'Marathi';

export type MovieFormat = 'IMAX' | '4DX' | 'Dolby Atmos' | '3D' | '2D' | 'ScreenX';

export interface Movie {
  id: string;
  title: string;
  originalTitle?: string;
  tagline: string;
  languages: Language[];
  primaryLanguage: Language;
  genre: string[];
  rating: number; // e.g., 9.2
  votesCount: string;
  duration: string; // e.g. "2h 48m"
  releaseDate: string;
  description: string;
  director: string;
  cast: string[];
  formats: MovieFormat[];
  posterUrl: string;
  backdropUrl: string;
  trailerUrl?: string;
  isNowShowing: boolean;
  isTrending?: boolean;
  ageRating: string; // e.g. "UA 16+"
}

export interface CinemaFacility {
  id: string;
  name: string;
  iconName: string;
}

export interface Cinema {
  id: string;
  name: string;
  mall?: string;
  area: string;
  city: string;
  lat: number;
  lng: number;
  distanceKm?: number;
  facilities: string[]; // ['IMAX', 'Dolby Atmos', 'Recliner', 'Food & Beverages', '3D']
  formats: MovieFormat[];
  screensCount: number;
  address: string;
}

export type SeatCategory = 'RECLINER' | 'PREMIUM' | 'CLASSIC';

export interface Seat {
  id: string; // e.g., "A3"
  row: string; // "A"
  col: number; // 3
  category: SeatCategory;
  price: number;
  status: 'available' | 'selected' | 'occupied';
}

export interface Showtime {
  id: string;
  cinemaId: string;
  movieId: string;
  time: string; // "7:45 PM"
  screen: string; // "Screen 4"
  format: MovieFormat;
  soundSystem: string; // "Dolby Atmos 7.1"
  basePrice: number;
  status: 'available' | 'limited' | 'sold_out';
}

export interface Booking {
  id: string; // e.g. "MU-928371"
  movieId: string;
  movieTitle: string;
  moviePoster: string;
  language: string;
  format: MovieFormat;
  cinemaId: string;
  cinemaName: string;
  cinemaLocation: string;
  date: string; // e.g. "30 Sep 2026"
  time: string; // e.g. "7:45 PM"
  screen: string; // e.g. "Screen 4"
  seats: string[]; // ["A3", "A4"]
  seatCategories: string[];
  ticketPriceTotal: number;
  convenienceFee: number;
  taxes: number;
  discount: number;
  totalPaid: number;
  bookingTimestamp: number;
  paymentMethod: string;
  paymentStatus: 'Successful' | 'Pending';
  userEmail: string;
  userPhone?: string;
}

export interface Offer {
  code: string;
  title: string;
  discountAmount: number;
  minAmount: number;
  description: string;
  validTill: string;
  badge: string;
}

export interface UserProfile {
  name: string;
  email: string;
  avatarUrl: string;
  isLoggedIn: boolean;
}
