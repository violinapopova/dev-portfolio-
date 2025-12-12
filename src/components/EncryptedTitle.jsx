import { useScramble } from '../hooks/useScramble';

/**
 * COMPONENT: Encrypted Title
 * Displays text with Matrix-style decode animation
 */
export const EncryptedTitle = ({ text, className = "", tag: Tag = "h2" }) => {
  const ref = useScramble(text);
  // We use `min-h-[1.5em]` to prevent layout shift during animation
  return <Tag ref={ref} className={`${className} min-h-[1.5em]`} aria-label={text}></Tag>;
};

