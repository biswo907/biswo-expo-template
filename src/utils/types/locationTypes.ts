export interface District {
  id: string;
  name: string;
}

export interface IndiaState {
  id: string;
  name: string;
  districts: District[];
}
