import { services } from '@/lib/content';
import type { Service } from '@/types';

export const servicesRepository = {
  async getAll(): Promise<Service[]> {
    await delay(300);
    return services.map((service) => ({
      id: service.id,
      title: service.title,
      description: service.description,
      ...('items' in service ? { items: [...service.items] } : {}),
    }));
  },
};

function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
