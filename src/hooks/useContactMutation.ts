import { useMutation } from '@tanstack/react-query';
import { contactRepository } from '@/services/repositories/contact.repository';
import type { ContactFormData } from '@/types';

export function useContactMutation() {
  return useMutation({
    mutationFn: (data: ContactFormData) => contactRepository.submit(data),
  });
}
