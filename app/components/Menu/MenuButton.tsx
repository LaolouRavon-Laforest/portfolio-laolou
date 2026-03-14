"use client";

type MenuButtonProps = {
  id: string;
  label: string;
  active: boolean;
  onClick: (id: string) => void;
};

const MenuButton = ({ id, label, active, onClick }: MenuButtonProps) => (
  <a
    href={`#${id}`}
    className={`menuButton ${active ? "font-semibold text-white" : "text-stone-700 dark:text-slate-50"}`}
    onClick={() => onClick(id)}
  >
    {label}
  </a>
);

export default MenuButton;