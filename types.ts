
export enum AppStatus {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR',
}

export interface AppState {
  status: AppStatus;
  originalImage: {
    file: File;
    dataUrl: string;
  } | null;
  editedImage: string | null;
  prompt: string;
  error: string | null;
}
