import { useState } from 'react';
import { useForm } from 'react-hook-form';
import classNames from 'classnames';
import styles from './RegistrationForm.module.css';

type RegistrationFormValues = {
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
};

const requiredMessage = 'Поле обязательно для заполнения';

export const RegistrationForm = () => {
  const [submittedValues, setSubmittedValues] = useState<RegistrationFormValues | null>(null);
  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors },
  } = useForm<RegistrationFormValues>();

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
          {...register('username', { required: requiredMessage })}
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
          {...register('email', {
            required: requiredMessage,
            validate: (value) => value.includes('@') || 'Email должен содержать @',
          })}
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
          {...register('password', {
            required: requiredMessage,
            minLength: { value: 6, message: 'Пароль — минимум 6 символов' },
          })}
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
          {...register('confirmPassword', {
            required: requiredMessage,
            validate: (value) => value === getValues('password') || 'Пароли не совпадают',
          })}
        />
        {errors.confirmPassword && (
          <span className={styles['registration-form__error']}>{errors.confirmPassword.message}</span>
        )}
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
