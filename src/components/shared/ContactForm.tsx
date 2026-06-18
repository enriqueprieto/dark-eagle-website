import { z } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { useContactMutation } from '@/hooks/useContactMutation';
import { content } from '@/lib/content';
import { CheckCircle, Loader2 } from 'lucide-react';

const { contact } = content;

const contactSchema = z.object({
  name: z.string().min(2, contact.validation.nameMin),
  email: z.string().email(contact.validation.emailInvalid),
  company: z.string().optional(),
  message: z.string().min(10, contact.validation.messageMin),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export function ContactForm() {
  const mutation = useContactMutation();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      email: '',
      company: '',
      message: '',
    },
  });

  const onSubmit = (data: ContactFormValues) => {
    mutation.mutate(data, {
      onSuccess: () => reset(),
    });
  };

  if (mutation.isSuccess) {
    return (
      <div
        className="flex flex-col items-center justify-center rounded-2xl border border-green-500/30 bg-green-500/10 p-12 text-center"
        role="status"
      >
        <CheckCircle className="h-12 w-12 text-green-400" aria-hidden="true" />
        <h3 className="mt-4 text-xl font-semibold text-white">
          {contact.form.successTitle}
        </h3>
        <p className="mt-2 text-gray-400">{contact.form.successMessage}</p>
        <Button variant="outline" className="mt-6" onClick={() => mutation.reset()}>
          {contact.form.sendAnother}
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="card-light space-y-6 p-8"
      noValidate
    >
      <Input
        theme="light"
        label={contact.form.name}
        placeholder={contact.form.namePlaceholder}
        error={errors.name?.message}
        {...register('name')}
      />
      <Input
        theme="light"
        label={contact.form.email}
        type="email"
        placeholder={contact.form.emailPlaceholder}
        error={errors.email?.message}
        {...register('email')}
      />
      <Input
        theme="light"
        label={contact.form.company}
        placeholder={contact.form.companyPlaceholder}
        error={errors.company?.message}
        {...register('company')}
      />
      <Textarea
        theme="light"
        label={contact.form.message}
        placeholder={contact.form.messagePlaceholder}
        error={errors.message?.message}
        {...register('message')}
      />

      {mutation.isError && (
        <p className="text-sm text-red-400" role="alert">
          {contact.form.error}
        </p>
      )}

      <Button
        type="submit"
        className="w-full"
        variant="gradient"
        disabled={mutation.isPending}
      >
        {mutation.isPending ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            {contact.form.sending}
          </>
        ) : (
          contact.form.submit
        )}
      </Button>
    </form>
  );
}
