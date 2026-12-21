import { z } from 'zod';

const requiredMessage = 'Поле обязательно для заполнения';

export const subscriptionSchema = z.string().check(z.minLength(1, requiredMessage), z.email('Некорректный email'));
