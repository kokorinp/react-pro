import { useState } from 'react';
import { useFieldArray, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import classNames from 'classnames';
import { registrationFormSchema, type RegistrationFormValues } from '../model/schema';
import styles from './RegistrationForm.module.css';

export const RegistrationForm = () => {
  const [submittedValues, setSubmittedValues] = useState<RegistrationFormValues | null>(null);
  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<RegistrationFormValues>({
    resolver: zodResolver(registrationFormSchema),
    // defaultValues: { socialLinks: [{ url: '' }] },
  });
  const { fields, append, remove } = useFieldArray({ control, name: 'socialLinks' });

  const onSubmit = (values: RegistrationFormValues) => {
    console.log(values);
    setSubmittedValues(values);
  };

  return (
    <form className={styles['registration-form']} noValidate onSubmit={handleSubmit(onSubmit)}>
      <div className={styles['registration-form__field']}>
        <label className={styles['registration-form__label']} htmlFor="username">
          Имя пользователя
        </label>
        <input
          className={classNames(
            styles['registration-form__input'],
            errors.username && styles['registration-form__input--invalid']
          )}
          id="username"
          type="text"
          {...register('username')}
        />
        {errors.username && <span className={styles['registration-form__error']}>{errors.username.message}</span>}
      </div>
      <div className={styles['registration-form__field']}>
        <label className={styles['registration-form__label']} htmlFor="email">
          Email
        </label>
        <input
          className={classNames(
            styles['registration-form__input'],
            errors.email && styles['registration-form__input--invalid']
          )}
          id="email"
          type="email"
          {...register('email')}
        />
        {errors.email && <span className={styles['registration-form__error']}>{errors.email.message}</span>}
      </div>
      <div className={styles['registration-form__field']}>
        <label className={styles['registration-form__label']} htmlFor="password">
          Пароль
        </label>
        <input
          className={classNames(
            styles['registration-form__input'],
            errors.password && styles['registration-form__input--invalid']
          )}
          id="password"
          type="password"
          {...register('password', { deps: ['confirmPassword'] })}
        />
        {errors.password && <span className={styles['registration-form__error']}>{errors.password.message}</span>}
      </div>
      <div className={styles['registration-form__field']}>
        <label className={styles['registration-form__label']} htmlFor="confirmPassword">
          Подтверждение пароля
        </label>
        <input
          className={classNames(
            styles['registration-form__input'],
            errors.confirmPassword && styles['registration-form__input--invalid']
          )}
          id="confirmPassword"
          type="password"
          {...register('confirmPassword')}
        />
        {errors.confirmPassword && (
          <span className={styles['registration-form__error']}>{errors.confirmPassword.message}</span>
        )}
      </div>
      <div className={styles['registration-form__group']}>
        <span className={styles['registration-form__label']}>Социальные ссылки</span>
        <div className={styles['registration-form__links']}>
          {fields.map((field, index) => (
            <div className={styles['registration-form__link']} key={field.id}>
              <div className={styles['registration-form__link-row']}>
                <input
                  className={classNames(
                    styles['registration-form__input'],
                    errors.socialLinks?.[index]?.url && styles['registration-form__input--invalid']
                  )}
                  type="url"
                  {...register(`socialLinks.${index}.url`)}
                />
                <button type="button" className={styles['registration-form__button']} onClick={() => remove(index)}>
                  Удалить
                </button>
              </div>
              {errors.socialLinks?.[index]?.url && (
                <span className={styles['registration-form__error']}>{errors.socialLinks?.[index]?.url?.message}</span>
              )}
            </div>
          ))}
        </div>
        <button
          type="button"
          className={classNames(styles['registration-form__button'], styles['registration-form__button--add'])}
          onClick={() => append({ url: '' })}
        >
          Добавить ссылку
        </button>
      </div>
      <button type="submit" className={styles['registration-form__submit']}>
        Зарегистрироваться
      </button>
      {submittedValues && (
        <pre className={styles['registration-form__result']}>{JSON.stringify(submittedValues, null, 2)}</pre>
      )}
    </form>
  );
};
