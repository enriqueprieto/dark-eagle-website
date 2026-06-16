import type { ContactFormData, ContactSubmission } from '@/types';

export const contactRepository = {
  async submit(data: ContactFormData): Promise<ContactSubmission> {
    await delay(800);

    if (import.meta.env.DEV) {
      console.info('[contact] submission received:', data);
    }

    return {
      ...data,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    };
  },
};

function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
