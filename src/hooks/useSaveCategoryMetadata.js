import { useMutation } from '@tanstack/react-query';
import { saveCategoryMetadata } from '../services/aiService';

export function useSaveCategoryMetadata() {
  return useMutation({
    mutationFn: (payload) => saveCategoryMetadata(payload)
  });
}

