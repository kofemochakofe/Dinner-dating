export enum ViewState {
  LANDING = 'LANDING',
  CREATE_EVENT = 'CREATE_EVENT',
  VOTING = 'VOTING',
  RESULTS = 'RESULTS',
  BILL_SPLIT = 'BILL_SPLIT'
}

export interface Restaurant {
  id: string;
  name: string;
  cuisine: string;
  priceLevel: number; // 1-3
  rating: number;
  imageUrl: string;
  location: string;
  votes: number;
}

export interface EventDetails {
  eventName: string;
  proposedDates: string[];
  context: string;
}

export interface BillItem {
  id: string;
  name: string;
  price: number;
  assignedTo: string[]; // User IDs
}

export interface User {
  id: string;
  name: string;
  avatarColor: string;
}