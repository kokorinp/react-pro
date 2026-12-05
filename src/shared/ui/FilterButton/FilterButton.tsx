import type { ReactNode } from 'react';
import classNames from 'classnames';
import styles from './FilterButton.module.css';

interface FilterButtonProps {
  children: ReactNode;
  active: boolean;
  onClick: () => void;
}

export const FilterButton = ({ children, active, onClick }: FilterButtonProps) => {
  return (
    <button
      type="button"
      aria-pressed={active}
      className={classNames(styles['filter-button'], active && styles['filter-button--active'])}
      onClick={onClick}
    >
      {children}
    </button>
  );
};
