import { useMutation } from '@tanstack/react-query';
import { generateCategory } from '../services/aiService';

export function useGenerateCategoryMetadata() {
  return useMutation({
    mutationFn: (payload) => generateCategory(payload)
  });
}

