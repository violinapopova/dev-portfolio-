import { type ElementType } from 'react';
import { useScramble } from '../hooks/useScramble';

interface EncryptedTitleProps {
  text: string;
  className?: string;
  tag?: ElementType;
}

/**
 * COMPONENT: Encrypted Title
 * Displays text with Matrix-style decode animation
 */
export const EncryptedTitle = ({ text, className = "", tag: Tag = "h2", style }: EncryptedTitleProps & { style?: React.CSSProperties }) => {
  const ref = useScramble(text);
  // We use `min-h-[1.5em]` to prevent layout shift during animation
  return <Tag ref={ref} className={`${className} min-h-[1.5em]`} style={style} aria-label={text}></Tag>;
};

