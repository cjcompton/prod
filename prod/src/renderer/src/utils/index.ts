import clsx, { ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export const cn = (...args: ClassValue[]) => {
    return twMerge(clsx(...args));
}

/** Shared look for text, number and select inputs. */
export const fieldClass = 'rounded bg-white/10 px-2 py-1 outline-none focus:bg-white/20'
