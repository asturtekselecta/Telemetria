export interface TelemetryItem {
  id: string;
  idsm: string;
  description: string;
  photo: string | null; // Base64 string
}

export interface LocationEntry {
  id: string;
  locationName: string;
  googleMapsLink?: string; // New field for Maps URL
  items: TelemetryItem[];
  timestamp: number;
}

export type ViewState = 'HOME' | 'NEW_ENTRY' | 'LIST_ENTRIES';