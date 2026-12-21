import { z } from 'zod';

const requiredMessage = 'Поле обязательно для заполнения';

export const registrationFormSchema = z
  .object({
    username: z.string().min(1, requiredMessage),
    email: z.string().check(z.minLength(1, requiredMessage), z.email('Некорректный email')),
    password: z.string().min(1, requiredMessage).min(6, 'Пароль — минимум 6 символов'),
    confirmPassword: z.string().min(1, requiredMessage),
    socialLinks: z.array(
      z.object({
        // url: z.string().min(1, requiredMessage).url('Некорректный URL'),
        url: z.string().check(z.minLength(1, requiredMessage), z.url('Некорректный URL')),
      })
    ),
  })
  .refine((values) => values.confirmPassword === values.password, {
    message: 'Пароли не совпадают',
    path: ['confirmPassword'],
  });

export type RegistrationFormValues = z.infer<typeof registrationFormSchema>;
