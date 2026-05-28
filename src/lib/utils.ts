type ClassValue = string | number | null | false | undefined | ClassValue[];

export function cn(...inputs: ClassValue[]): string {
  const flatten = (value: ClassValue): string => {
    if (!value) return "";
    if (Array.isArray(value)) return value.map(flatten).filter(Boolean).join(" ");
    return String(value);
  };
  return inputs.map(flatten).filter(Boolean).join(" ");
}
