export interface Option {
  label: string;
  value: number;
}

export interface Props {
  options: Option[];
  value: number | null;
  onChange: (value: number) => void;
  disabled?: boolean;
}
