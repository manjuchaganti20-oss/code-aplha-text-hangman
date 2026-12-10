import { ButtonHTMLAttributes, MouseEvent, useState } from 'react';
import { soundEffects } from '../services/soundEffects';

interface RippleWave {
  id: number;
  x: number;
  y: number;
}

interface RippleButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  silent?: boolean;
}

export function RippleButton({
  children,
  className = '',
  onClick,
  silent = false,
  disabled,
  ...rest
}: RippleButtonProps) {
  const [ripples, setRipples] = useState<RippleWave[]>([]);

  function handleClick(event: MouseEvent<HTMLButtonElement>) {
    if (disabled) {
      return;
    }

    if (!silent) {
      soundEffects.unlock();
      soundEffects.playClick();
    }

    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX ? event.clientX - rect.left : rect.width / 2;
    const y = event.clientY ? event.clientY - rect.top : rect.height / 2;
    const id = Date.now() + Math.random();

    setRipples((prev) => [...prev.slice(-3), { id, x, y }]);
    window.setTimeout(() => {
      setRipples((prev) => prev.filter((item) => item.id !== id));
    }, 550);

    onClick?.(event);
  }

  return (
    <button
      {...rest}
      disabled={disabled}
      onClick={handleClick}
      className={`relative overflow-hidden ${className}`}
    >
      {ripples.map((wave) => (
        <span
          key={wave.id}
          aria-hidden="true"
          style={{ left: wave.x - 16, top: wave.y - 16 }}
          className="absolute w-8 h-8 rounded-full bg-white/35 pointer-events-none animate-ripple"
        />
      ))}
      <span className="relative z-10 inline-flex items-center justify-center gap-2">
        {children}
      </span>
    </button>
  );
}
