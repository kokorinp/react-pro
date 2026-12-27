import { useActionState } from 'react';
import classNames from 'classnames';
import { subscriptionSchema } from '../model/schema';
import styles from './SubscriptionForm.module.css';

type SubscriptionState =
  | { step: 'email'; email: string; error: string | null }
  | { step: 'confirm'; email: string }
  | { step: 'success'; email: string };

const initialState: SubscriptionState = { step: 'email', email: '', error: null };

const subscribeEmail = (email: string) =>
  new Promise<void>((resolve) => {
    console.log('subscribe', email);
    setTimeout(resolve, 3000);
  });

const subscriptionAction = async (state: SubscriptionState, formData: FormData): Promise<SubscriptionState> => {
  if (state.step === 'email') {
    const email = String(formData.get('email') ?? '');
    const result = subscriptionSchema.safeParse(email);
    if (!result.success) {
      return { step: 'email', email, error: result.error.issues[0].message };
    }
    return { step: 'confirm', email };
  }
  if (formData.get('intent') === 'back') {
    return { step: 'email', email: state.email, error: null };
  }
  await subscribeEmail(state.email);
  return { step: 'success', email: state.email };
};

export const SubscriptionForm = () => {
  const [state, formAction, isPending] = useActionState(subscriptionAction, initialState);

  return (
    <form className={styles['subscription-form']} action={formAction} noValidate>
      {state.step === 'email' && (
        <div className={styles['subscription-form__field']}>
          <label className={styles['subscription-form__label']} htmlFor="email">
            Email
          </label>
          <input
            className={classNames(
              styles['subscription-form__input'],
              state.error && styles['subscription-form__input--invalid']
            )}
            id="email"
            type="email"
            name="email"
            defaultValue={state.email}
          />
          {state.error && <span className={styles['subscription-form__error']}>{state.error}</span>}
        </div>
      )}
      {state.step === 'confirm' && (
        <p className={styles['subscription-form__text']}>Вы подписываетесь на рассылку: {state.email}</p>
      )}
      {state.step === 'success' && (
        <p className={styles['subscription-form__success']}>Вы подписались на рассылку: {state.email}</p>
      )}
      {state.step === 'email' && (
        <button type="submit" className={styles['subscription-form__submit']}>
          Далее
        </button>
      )}
      {state.step === 'confirm' && (
        <div className={styles['subscription-form__actions']}>
          <button
            type="submit"
            name="intent"
            value="back"
            className={styles['subscription-form__button']}
            disabled={isPending}
          >
            Назад
          </button>
          <button
            type="submit"
            className={classNames(
              styles['subscription-form__submit'],
              isPending && styles['subscription-form__submit--pending']
            )}
            disabled={isPending}
          >
            {isPending ? 'Отправка...' : 'Подписаться'}
          </button>
        </div>
      )}
    </form>
  );
};
