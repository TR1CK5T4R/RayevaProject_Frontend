import { useMutation } from '@tanstack/react-query';
import { generateProposal } from '../services/aiService';

export function useGenerateProposal() {
  return useMutation({
    mutationFn: (payload) => generateProposal(payload)
  });
}

