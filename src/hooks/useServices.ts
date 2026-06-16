import { useQuery } from '@tanstack/react-query';
import { servicesRepository } from '@/services/repositories/services.repository';

export function useServices() {
  return useQuery({
    queryKey: ['services'],
    queryFn: () => servicesRepository.getAll(),
  });
}
