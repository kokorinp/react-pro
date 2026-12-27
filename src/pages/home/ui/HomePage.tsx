import { Link } from 'react-router';
import { routes } from 'shared/config/routes';

const links: { path: string; title: string; description: string }[] = [
  { path: routes.refexamples, title: 'Хранение состояния и работа с DOM через useRef', description: 'Урок 5' },
  { path: routes.subscription, title: 'Подписка на рассылку', description: 'Урок 4, дополнительное задание' },
  { path: routes.formpage, title: 'Управление формами в React', description: 'Урок 4' },
  { path: routes.taskpage, title: 'Мои задачи', description: 'Урок 1 - 3' },
];

export const HomePage = () => {
  return (
    <div>
      <h1>Домашка React-pro 4.2026</h1>
      <ul>
        {links.map((link) => (
          <li key={link.path}>
            <Link to={link.path}>{link.title}</Link>
            <p>{link.description}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};
