export interface Province {
  id: number;
  title: string;
}

export interface City {
  id: number;
  title: string;
  province: {
    id: number;
    title: string;
  };
}

export interface PaginatedProvinceResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: Province[];
}

export interface PaginatedCityResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: City[];
}
