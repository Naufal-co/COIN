import { Banknote, Landmark, PiggyBank } from 'lucide-react';
import { useRef, useState } from 'react';
import type { WalletAccount } from '../types/finance';
import { formatRupiahCompact } from '../utils/format';

interface WalletCardProps {
  wallet: WalletAccount;
  index: number;
  hideBalance: boolean;
  onSelect: (wallet: WalletAccount) => void;
}

interface TiltState {
  rotateX: number;
  rotateY: number;
  charX: number;
  charY: number;
  glareX: number;
  glareY: number;
  active: boolean;
}

const DEFAULT_TILT: TiltState = {
  rotateX: 0,
  rotateY: 0,
  charX: 0,
  charY: 0,
  glareX: 50,
  glareY: 50,
  active: false,
};

function WalletIcon({ type }: { type: WalletAccount['icon'] }) {
  if (type === 'cash') return <Banknote className="h-4 w-4 text-white/90" aria-hidden="true" />;
  if (type === 'savings') return <PiggyBank className="h-4 w-4 text-white/90" aria-hidden="true" />;
  return <Landmark className="h-4 w-4 text-white/90" aria-hidden="true" />;
}

export function WalletCard({ wallet, index, hideBalance, onSelect }: WalletCardProps) {
  const cardRef = useRef<HTMLButtonElement>(null);
  const [tilt, setTilt] = useState<TiltState>(DEFAULT_TILT);
  const [ripple, setRipple] = useState<{ id: number; x: number; y: number } | null>(null);
  const [pressed, setPressed] = useState(false);

  const updatePointerTilt = (clientX: number, clientY: number) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
    const py = Math.min(1, Math.max(0, (clientY - rect.top) / rect.height));
    setTilt({
      rotateX: (0.5 - py) * 12,
      rotateY: (px - 0.5) * 14,
      charX: (px - 0.5) * 8,
      charY: (py - 0.5) * 6,
      glareX: px * 100,
      glareY: py * 100,
      active: true,
    });
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    setPressed(true);
    updatePointerTilt(e.clientX, e.clientY);
    const el = cardRef.current;
    if (el) {
      const rect = el.getBoundingClientRect();
      setRipple({ id: Date.now(), x: e.clientX - rect.left, y: e.clientY - rect.top });
    }
  };

  const cardTransform = `rotateX(${tilt.rotateX.toFixed(2)}deg) rotateY(${tilt.rotateY.toFixed(2)}deg) scale(${
    pressed ? 0.965 : tilt.active ? 1.02 : 1
  }) translateY(${tilt.active ? -3 : 0}px)`;

  const charTransform = `translate3d(${tilt.charX.toFixed(1)}px, ${(
    tilt.charY - (tilt.active ? 6 : 0)
  ).toFixed(1)}px, 36px) scale(${pressed ? 0.97 : tilt.active ? 1.05 : 1}) rotate(${(
    tilt.charX * 0.25
  ).toFixed(1)}deg)`;

  const displayBalance = hideBalance ? 'Rp ••••••' : formatRupiahCompact(wallet.balance);

  return (
    <div className="tilt-stage">
      <button
        ref={cardRef}
        type="button"
        onClick={() => onSelect(wallet)}
        onPointerMove={(e) => updatePointerTilt(e.clientX, e.clientY)}
        onPointerDown={handlePointerDown}
        onPointerUp={() => setPressed(false)}
        onPointerLeave={() => {
          setPressed(false);
          setTilt(DEFAULT_TILT);
        }}
        onPointerCancel={() => {
          setPressed(false);
          setTilt(DEFAULT_TILT);
        }}
        style={{
          transform: cardTransform,
          transition: tilt.active
            ? 'transform 90ms cubic-bezier(0.2, 0.8, 0.2, 1), box-shadow 200ms ease'
            : 'transform 420ms cubic-bezier(0.16, 1, 0.3, 1), box-shadow 280ms ease',
          boxShadow: tilt.active
            ? `0 22px 38px -16px ${wallet.shadowRgba}`
            : `0 14px 28px -18px ${wallet.shadowRgba}`,
        }}
        className={`pos-card-3d group relative w-full text-left h-[126px] sm:h-[166px] rounded-[20px] sm:rounded-[26px] border border-white/28 ${wallet.gradientClass} focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FACC15] cursor-pointer overflow-visible touch-manipulation select-none`}
        aria-label={`Buka dompet ${wallet.name}, saldo ${formatRupiahCompact(wallet.balance)}`}
      >
        {/* Clipped interior gloss + crisp top-right sheen + pointer spotlight + ripple */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-[20px] sm:rounded-[26px]"
        >
          <span className="absolute inset-0 bg-gradient-to-tr from-black/40 via-transparent to-white/18" />
          <span
            style={{
              opacity: tilt.active ? 0.32 : 0,
              background: `radial-gradient(220px circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(255,255,255,0.82), transparent 62%)`,
              transition: 'opacity 200ms ease',
            }}
            className="absolute inset-0"
          />
          {ripple && (
            <span
              key={ripple.id}
              onAnimationEnd={() => setRipple(null)}
              style={{ left: ripple.x, top: ripple.y }}
              className="animate-touch-ripple absolute h-[110px] w-[110px] sm:h-[140px] sm:w-[140px] rounded-full bg-white/35"
            />
          )}
        </span>

        {/* Left Layer: Wallet title, provider & balance — z-30 keeps text ALWAYS above hero */}
        <div className="pos-layer-text relative z-30 flex h-full flex-col justify-between p-3.5 pr-[41%] sm:p-6 sm:pr-[43%]">
          <div className="min-w-0">
            <div className="flex items-center gap-1 sm:gap-2 text-white/85">
              <span className="hidden sm:inline-flex">
                <WalletIcon type={wallet.icon} />
              </span>
              <span className="text-[10.5px] sm:text-[12px] font-medium truncate">
                {wallet.provider ?? 'Tunai'}
              </span>
            </div>
            <h3 className="font-display mt-0.5 sm:mt-1 text-[24px] sm:text-[36px] font-extrabold uppercase tracking-[0.02em] leading-[0.95] text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.42)] truncate">
              {wallet.name}
            </h3>
          </div>

          <div className="space-y-0.5 min-w-0">
            <p className="font-mono text-[13.5px] sm:text-[21px] font-bold text-white tabular-nums tracking-tight whitespace-nowrap drop-shadow-[0_2px_6px_rgba(0,0,0,0.38)]">
              {displayBalance}
            </p>
            <p className="text-[10px] sm:text-[11.5px] font-medium text-white/80 truncate">
              <span className="sm:hidden">{wallet.characterName}</span>
              <span className="hidden sm:inline">
                {wallet.characterName} · {wallet.characterRole}
              </span>
            </p>
          </div>
        </div>

        {/* Right Layer: Properly sized pop-out hero confined strictly to right lane */}
        <div
          aria-hidden="true"
          style={{
            transform: charTransform,
            transition: tilt.active
              ? 'transform 110ms cubic-bezier(0.2, 0.8, 0.2, 1)'
              : 'transform 460ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
          className="pos-layer-char pointer-events-none absolute bottom-0 right-1 sm:right-3 z-20 h-[108px] w-[39%] max-w-[76px] sm:h-[168px] sm:w-[39%] sm:max-w-[148px] flex items-end justify-end"
        >
          <div
            style={{ animationDelay: `${index * 0.45}s` }}
            className="char-float flex h-full w-full items-end justify-end"
          >
            <img
              src={wallet.characterImage}
              alt={wallet.characterName}
              referrerPolicy="no-referrer"
              draggable={false}
              className="max-h-full max-w-full w-auto h-auto object-contain object-bottom drop-shadow-[0_8px_12px_rgba(0,0,0,0.36)]"
            />
          </div>
        </div>
      </button>
    </div>
  );
}
