export interface StylePreset {
  id: string;
  name: string;
  description: string;
  thumbnailUrl: string;
  prompt: string;
}

export interface GenerationState {
  isLoading: boolean;
  error: string | null;
  resultImage: string | null;
}