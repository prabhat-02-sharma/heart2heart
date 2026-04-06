import { FormEvent, useEffect, useState } from 'react';
import { Heart, Mail, Image, Clock3, Package, PlusCircle } from 'lucide-react';

type FormState = {
  name: string;
  email: string;
  message: string;
};

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Contact', href: '#contact' },
];

const bySession = [
  { label: '30 minutes', price: '₹99' },
  { label: '60 minutes', price: '₹149' },
  { label: '90 minutes', price: '₹199' },
  { label: 'Emergency / Same Day', price: '₹249', highlight: true },
];

const byPackage = [
  { label: '3 sessions / week', price: '₹349' },
  { label: '8 sessions / month', price: '₹799' },
  { label: 'Unlimited text support / month', price: '₹499' },
];

const addOns = [
  { label: 'Follow up check-in', price: '₹29' },
  { label: 'Journaling prompts', price: '₹49' },
  { label: 'Anonymous session', price: '+ ₹49' },
];

const floatingHearts = [
  { left: '4%', delay: '0s', duration: '17s', size: '12px', opacity: 0.22 },
  { left: '11%', delay: '2s', duration: '21s', size: '10px', opacity: 0.18 },
  { left: '18%', delay: '5s', duration: '18s', size: '14px', opacity: 0.16 },
  { left: '26%', delay: '1s', duration: '22s', size: '11px', opacity: 0.2 },
  { left: '34%', delay: '3s', duration: '19s', size: '13px', opacity: 0.17 },
  { left: '42%', delay: '6s', duration: '23s', size: '9px', opacity: 0.14 },
  { left: '50%', delay: '4s', duration: '20s', size: '12px', opacity: 0.18 },
  { left: '58%', delay: '7s', duration: '24s', size: '10px', opacity: 0.15 },
  { left: '66%', delay: '2.5s', duration: '18s', size: '13px', opacity: 0.2 },
  { left: '74%', delay: '5.5s', duration: '22s', size: '11px', opacity: 0.16 },
  { left: '82%', delay: '1.5s', duration: '19s', size: '12px', opacity: 0.18 },
  { left: '90%', delay: '4.5s', duration: '21s', size: '10px', opacity: 0.15 },
];

export default function App() {
  const [formState, setFormState] = useState<FormState>({
    name: '',
    email: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [pointerPosition, setPointerPosition] = useState({ x: 0.5, y: 0.35 });

  useEffect(() => {
    const handlePointerMove = (event: MouseEvent) => {
      setPointerPosition({
        x: event.clientX / window.innerWidth,
        y: event.clientY / window.innerHeight,
      });
    };

    window.addEventListener('mousemove', handlePointerMove);

    return () => {
      window.removeEventListener('mousemove', handlePointerMove);
    };
  }, []);

  const heartPointer = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='42' height='42' viewBox='0 0 42 42'%3E%3Cdefs%3E%3CradialGradient id='g' cx='34%25' cy='26%25' r='78%25'%3E%3Cstop offset='0%25' stop-color='%23FFF6FA'/%3E%3Cstop offset='22%25' stop-color='%23FFDDE8'/%3E%3Cstop offset='58%25' stop-color='%23F7D6E0'/%3E%3Cstop offset='100%25' stop-color='%23DFA9BA'/%3E%3C/radialGradient%3E%3CradialGradient id='shine' cx='28%25' cy='20%25' r='38%25'%3E%3Cstop offset='0%25' stop-color='%23FFFFFF' stop-opacity='.98'/%3E%3Cstop offset='100%25' stop-color='%23FFFFFF' stop-opacity='0'/%3E%3C/radialGradient%3E%3ClinearGradient id='edge' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop offset='0%25' stop-color='%23C77F97'/%3E%3Cstop offset='100%25' stop-color='%23A7647C'/%3E%3C/linearGradient%3E%3C/defs%3E%3Cellipse cx='21' cy='36' rx='10.8' ry='3.6' fill='%23000000' fill-opacity='.22'/%3E%3Cellipse cx='22' cy='37.2' rx='7.2' ry='2.2' fill='%23FFFFFF' fill-opacity='.1'/%3E%3Cpath fill='url(%23g)' stroke='url(%23edge)' stroke-width='1.35' d='M21 32.8c-.52 0-1.02-.15-1.42-.46C11.03 25.42 5.85 20.73 5.85 13.96c0-5.08 3.67-8.58 8.38-8.58 2.83 0 5.48 1.35 6.9 3.56 1.43-2.21 4.08-3.56 6.91-3.56 4.71 0 8.38 3.5 8.38 8.58 0 6.77-5.19 11.46-13.73 18.38-.4.31-.9.46-1.42.46Z'/%3E%3Cpath fill='url(%23shine)' d='M14.4 9.1c1.55-1.85 3.5-2.7 5.44-2.7 1.14 0 2.02.12 3.2.62-1.76.1-3.68 1.4-4.94 3.27-1.08 1.61-1.64 3.48-1.55 5.18-1.68-.88-2.65-2.7-2.65-4.7 0-.54.16-1.13.5-1.67Z'/%3E%3Cpath fill='none' stroke='%23FFFDFE' stroke-linecap='round' stroke-width='1.9' opacity='.95' d='M13.1 10.2c1.05-1.45 2.7-2.42 4.54-2.42'/%3E%3Cpath fill='none' stroke='%23FFFFFF' stroke-linecap='round' stroke-width='1.2' opacity='.8' d='M26.1 8.9c1.9.38 3.73 1.9 4.54 4.12'/%3E%3Cpath fill='none' stroke='%232B2020' stroke-opacity='.36' stroke-width='1.2' d='M21.2 10.46c1.46-2.13 3.79-3.5 6.35-3.5 4.14 0 7.27 3.02 7.27 7.3 0 5.72-4.28 9.87-12.58 16.6-.4.32-.78.4-1.06.4'/%3E%3Cpath fill='none' stroke='%23C06E8A' stroke-opacity='.45' stroke-width='.95' d='M10.7 15.4c0 4.86 3.82 8.37 10.3 13.74'/%3E%3C/svg%3E") 21 18, pointer`;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const subject = encodeURIComponent(`Heart2Heart message from ${formState.name || 'someone kind'}`);
    const body = encodeURIComponent(
      `Name: ${formState.name}\nEmail: ${formState.email}\n\nMessage:\n${formState.message}`,
    );

    window.location.href = `mailto:heart2heart.spillzy@gmail.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setFormState({ name: '', email: '', message: '' });
  };

  return (
    <div
      className="bg-[#EAF4F8] text-[#2B2020] antialiased [&_a]:cursor-[inherit] [&_button]:cursor-[inherit] [&_input]:cursor-[inherit] [&_textarea]:cursor-[inherit] [&_label]:cursor-[inherit]"
      style={{ cursor: heartPointer }}
    >
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          {floatingHearts.map((heart, index) => (
            <div
              key={`${heart.left}-${index}`}
              className="absolute -top-10 will-change-transform"
              style={{
                left: heart.left,
                animation: `heartFall ${heart.duration} linear infinite`,
                animationDelay: heart.delay,
                opacity: heart.opacity,
              }}
            >
              <div
                className="relative rotate-[-8deg]"
                style={{ width: heart.size, height: heart.size }}
              >
                <div className="absolute left-1/2 top-[18%] h-[58%] w-[58%] -translate-x-[92%] rounded-full bg-[#f1bccc] blur-[0.2px]" />
                <div className="absolute right-1/2 top-[18%] h-[58%] w-[58%] translate-x-[92%] rounded-full bg-[#f1bccc] blur-[0.2px]" />
                <div className="absolute left-1/2 top-[34%] h-[60%] w-[60%] -translate-x-1/2 rotate-45 bg-[#f1bccc]" />
              </div>
            </div>
          ))}
        </div>
        <div
          className="absolute inset-0 opacity-50 transition-transform duration-300 ease-out"
          style={{
            transform: `translate(${(pointerPosition.x - 0.5) * 20}px, ${(pointerPosition.y - 0.5) * 16}px)`,
          }}
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_18%,rgba(247,214,224,0.2),transparent_28%),radial-gradient(circle_at_82%_16%,rgba(217,238,245,0.28),transparent_24%),radial-gradient(circle_at_18%_72%,rgba(245,237,224,0.35),transparent_26%),radial-gradient(circle_at_78%_78%,rgba(247,214,224,0.16),transparent_24%)]" />

          <div
            className="absolute left-[6%] top-[7rem] h-[18rem] w-[12rem] scale-[0.72] opacity-35"
            style={{ transform: `translate(${(pointerPosition.x - 0.5) * -10}px, ${(pointerPosition.y - 0.5) * -8}px) rotate(-10deg)` }}
          >
            <div className="absolute left-1/2 top-[7rem] h-[9rem] w-[7px] -translate-x-1/2 rounded-full bg-[linear-gradient(180deg,rgba(118,154,124,0.12),rgba(104,141,111,0.42),rgba(82,120,92,0.18))]" />
            <div className="absolute left-[2.2rem] top-[10rem] h-[4rem] w-[2.8rem] rotate-[-28deg] rounded-[100%_0_100%_10%] bg-[linear-gradient(145deg,rgba(202,231,212,0.42),rgba(120,168,126,0.38),rgba(83,117,90,0.12))] blur-[0.2px]" />
            <div className="absolute right-[2rem] top-[9.3rem] h-[4.4rem] w-[2.9rem] rotate-[28deg] rounded-[0_100%_10%_100%] bg-[linear-gradient(215deg,rgba(195,226,206,0.44),rgba(115,162,121,0.35),rgba(83,117,90,0.1))] blur-[0.2px]" />
            <div className="absolute left-1/2 top-[1.2rem] h-[8.4rem] w-[7.4rem] -translate-x-1/2 rounded-[55%_55%_45%_45%/35%_35%_65%_65%] bg-[radial-gradient(circle_at_50%_20%,rgba(255,244,248,0.45),rgba(247,214,224,0.4)_26%,rgba(240,171,191,0.38)_58%,rgba(221,140,162,0.42)_100%)]" />
            <div className="absolute left-[1.1rem] top-[2.4rem] h-[6rem] w-[4.1rem] rotate-[-19deg] rounded-[65%_35%_60%_40%/40%_45%_55%_60%] bg-[radial-gradient(circle_at_38%_24%,rgba(255,245,248,0.4),rgba(247,214,224,0.38)_28%,rgba(238,149,170,0.34)_68%,rgba(211,104,132,0.38)_100%)]" />
            <div className="absolute right-[1rem] top-[2.4rem] h-[6rem] w-[4.1rem] rotate-[19deg] rounded-[35%_65%_40%_60%/45%_40%_60%_55%] bg-[radial-gradient(circle_at_62%_24%,rgba(255,245,248,0.42),rgba(247,214,224,0.36)_28%,rgba(241,160,181,0.34)_68%,rgba(219,116,144,0.38)_100%)]" />
            <div className="absolute left-1/2 top-[0rem] h-[4.9rem] w-[3.2rem] -translate-x-1/2 rounded-[60%_60%_45%_45%/28%_28%_72%_72%] bg-[radial-gradient(circle_at_50%_18%,rgba(255,250,252,0.44),rgba(250,220,229,0.34)_22%,rgba(244,171,191,0.32)_60%,rgba(222,122,150,0.36)_100%)]" />
          </div>

          <div
            className="absolute right-[8%] top-[6.5rem] h-[29rem] w-[20rem] opacity-32"
            style={{ transform: `translate(${(pointerPosition.x - 0.5) * 12}px, ${(pointerPosition.y - 0.5) * 10}px) rotate(${(pointerPosition.x - 0.5) * 5}deg)` }}
          >
            <div className="absolute left-1/2 top-[11rem] h-[16rem] w-[10px] -translate-x-1/2 rounded-full bg-[linear-gradient(180deg,rgba(118,154,124,0.12),rgba(104,141,111,0.42),rgba(82,120,92,0.16))]" />
            <div className="absolute left-[4.2rem] top-[16.5rem] h-[7rem] w-[4.6rem] rotate-[-28deg] rounded-[100%_0_100%_10%] bg-[linear-gradient(145deg,rgba(202,231,212,0.42),rgba(120,168,126,0.38),rgba(83,117,90,0.12))] blur-[0.2px]" />
            <div className="absolute right-[4rem] top-[15.3rem] h-[7.8rem] w-[4.8rem] rotate-[28deg] rounded-[0_100%_10%_100%] bg-[linear-gradient(215deg,rgba(195,226,206,0.44),rgba(115,162,121,0.38),rgba(83,117,90,0.12))] blur-[0.2px]" />
            <div className="absolute left-1/2 top-[1.5rem] h-[15rem] w-[13rem] -translate-x-1/2 rounded-[55%_55%_45%_45%/35%_35%_65%_65%] bg-[radial-gradient(circle_at_50%_20%,rgba(255,244,248,0.44),rgba(247,214,224,0.4)_26%,rgba(240,171,191,0.38)_58%,rgba(221,140,162,0.42)_100%)]" />
            <div className="absolute left-[1.9rem] top-[3.3rem] h-[10.5rem] w-[7.2rem] rotate-[-19deg] rounded-[65%_35%_60%_40%/40%_45%_55%_60%] bg-[radial-gradient(circle_at_38%_24%,rgba(255,245,248,0.42),rgba(247,214,224,0.36)_28%,rgba(238,149,170,0.34)_68%,rgba(211,104,132,0.38)_100%)]" />
            <div className="absolute right-[1.8rem] top-[3.3rem] h-[10.5rem] w-[7.2rem] rotate-[19deg] rounded-[35%_65%_40%_60%/45%_40%_60%_55%] bg-[radial-gradient(circle_at_62%_24%,rgba(255,245,248,0.42),rgba(247,214,224,0.36)_28%,rgba(241,160,181,0.34)_68%,rgba(219,116,144,0.38)_100%)]" />
            <div className="absolute left-1/2 top-[0.2rem] h-[8.3rem] w-[5rem] -translate-x-1/2 rounded-[60%_60%_45%_45%/28%_28%_72%_72%] bg-[radial-gradient(circle_at_50%_18%,rgba(255,250,252,0.45),rgba(250,220,229,0.34)_22%,rgba(244,171,191,0.32)_60%,rgba(222,122,150,0.36)_100%)]" />
          </div>

          <div
            className="absolute left-[30%] top-[28rem] h-[16rem] w-[11rem] scale-[0.6] opacity-28"
            style={{ transform: `translate(${(pointerPosition.x - 0.5) * 8}px, ${(pointerPosition.y - 0.5) * -9}px) rotate(8deg)` }}
          >
            <div className="absolute left-1/2 top-[6rem] h-[9rem] w-[6px] -translate-x-1/2 rounded-full bg-[linear-gradient(180deg,rgba(118,154,124,0.1),rgba(104,141,111,0.36),rgba(82,120,92,0.14))]" />
            <div className="absolute left-1/2 top-[1rem] h-[7.5rem] w-[6.3rem] -translate-x-1/2 rounded-[55%_55%_45%_45%/35%_35%_65%_65%] bg-[radial-gradient(circle_at_50%_20%,rgba(255,244,248,0.36),rgba(247,214,224,0.32)_26%,rgba(240,171,191,0.28)_58%,rgba(221,140,162,0.32)_100%)]" />
            <div className="absolute left-[1rem] top-[2rem] h-[5rem] w-[3.5rem] rotate-[-19deg] rounded-[65%_35%_60%_40%/40%_45%_55%_60%] bg-[radial-gradient(circle_at_38%_24%,rgba(255,245,248,0.34),rgba(247,214,224,0.28)_28%,rgba(238,149,170,0.24)_68%,rgba(211,104,132,0.3)_100%)]" />
            <div className="absolute right-[1rem] top-[2rem] h-[5rem] w-[3.5rem] rotate-[19deg] rounded-[35%_65%_40%_60%/45%_40%_60%_55%] bg-[radial-gradient(circle_at_62%_24%,rgba(255,245,248,0.34),rgba(247,214,224,0.28)_28%,rgba(241,160,181,0.24)_68%,rgba(219,116,144,0.3)_100%)]" />
          </div>

          <div
            className="absolute right-[20%] bottom-[10rem] h-[17rem] w-[12rem] scale-[0.65] opacity-24"
            style={{ transform: `translate(${(pointerPosition.x - 0.5) * -7}px, ${(pointerPosition.y - 0.5) * 8}px) rotate(-6deg)` }}
          >
            <div className="absolute left-1/2 top-[6.5rem] h-[10rem] w-[6px] -translate-x-1/2 rounded-full bg-[linear-gradient(180deg,rgba(118,154,124,0.1),rgba(104,141,111,0.34),rgba(82,120,92,0.12))]" />
            <div className="absolute left-1/2 top-[0.8rem] h-[8rem] w-[6.8rem] -translate-x-1/2 rounded-[55%_55%_45%_45%/35%_35%_65%_65%] bg-[radial-gradient(circle_at_50%_20%,rgba(255,244,248,0.34),rgba(247,214,224,0.3)_26%,rgba(240,171,191,0.26)_58%,rgba(221,140,162,0.3)_100%)]" />
            <div className="absolute left-[1rem] top-[2rem] h-[5.2rem] w-[3.5rem] rotate-[-19deg] rounded-[65%_35%_60%_40%/40%_45%_55%_60%] bg-[radial-gradient(circle_at_38%_24%,rgba(255,245,248,0.3),rgba(247,214,224,0.26)_28%,rgba(238,149,170,0.22)_68%,rgba(211,104,132,0.28)_100%)]" />
            <div className="absolute right-[1rem] top-[2rem] h-[5.2rem] w-[3.5rem] rotate-[19deg] rounded-[35%_65%_40%_60%/45%_40%_60%_55%] bg-[radial-gradient(circle_at_62%_24%,rgba(255,245,248,0.3),rgba(247,214,224,0.26)_28%,rgba(241,160,181,0.22)_68%,rgba(219,116,144,0.28)_100%)]" />
          </div>
        </div>
      </div>

      <style>{`
        @keyframes heartFall {
          0% {
            transform: translate3d(0, -8vh, 0) rotate(0deg);
          }
          25% {
            transform: translate3d(10px, 25vh, 0) rotate(8deg);
          }
          50% {
            transform: translate3d(-8px, 55vh, 0) rotate(-6deg);
          }
          75% {
            transform: translate3d(12px, 82vh, 0) rotate(7deg);
          }
          100% {
            transform: translate3d(-6px, 112vh, 0) rotate(-4deg);
          }
        }
      `}</style>

      <header className="absolute inset-x-0 top-0 z-20">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-6 md:px-10 lg:px-16">
          <a href="#home" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F7D6E0] shadow-sm shadow-black/5">
              <Heart className="h-5 w-5 fill-[#2B2020] text-[#2B2020]" />
            </div>
            <span className="font-['Playfair_Display'] text-lg font-semibold italic tracking-[0.02em] md:text-xl">Heart2Heart</span>
          </a>
          <nav className="hidden items-center gap-3 md:flex">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="rounded-full border border-white/70 bg-white/55 px-5 py-3 text-[11px] font-medium uppercase tracking-[0.15em] text-[#2B2020]/85 shadow-[0_10px_30px_rgba(255,255,255,0.45),0_6px_18px_rgba(43,32,32,0.06),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-sm transition duration-300 hover:-translate-y-0.5 hover:bg-[#F7D6E0]/80 hover:text-[#2B2020] hover:shadow-[0_0_0_1px_rgba(247,214,224,0.45),0_0_22px_rgba(247,214,224,0.85),0_8px_24px_rgba(247,214,224,0.35)]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main>
        <section
          id="home"
          className="relative overflow-hidden bg-[#EAF4F8] px-6 pb-24 pt-36 md:px-10 md:pb-28 md:pt-44 lg:px-16 lg:pb-32"
        >
          <div className="pointer-events-none absolute inset-x-0 top-0 z-0 h-44 overflow-hidden md:h-56">
            <div className="absolute left-[8%] top-8 h-20 w-20 rounded-full bg-[#F7D6E0]/28 blur-2xl" />
            <div className="absolute left-[18%] top-3 h-12 w-12 rounded-full bg-[#D9EEF5]/70 blur-xl" />
            <div className="absolute right-[10%] top-10 h-24 w-24 rounded-full bg-[#F5EDE0]/80 blur-2xl" />
            <div className="absolute right-[20%] top-2 h-14 w-14 rounded-full bg-[#F7D6E0]/20 blur-xl" />
            <div className="absolute left-1/2 top-6 h-px w-40 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#2B2020]/20 to-transparent" />
            <div className="absolute left-[32%] top-12 text-[#efb4c6]/85">
              <Heart className="h-4 w-4 fill-current" />
            </div>
            <div className="absolute left-[38%] top-20 text-[#efb4c6]/70">
              <Heart className="h-3 w-3 fill-current" />
            </div>
            <div className="absolute right-[30%] top-14 text-[#efb4c6]/80">
              <Heart className="h-5 w-5 fill-current" />
            </div>
            <div className="absolute right-[24%] top-24 text-[#D9EEF5]">
              <Heart className="h-3.5 w-3.5 fill-current text-[#D9EEF5]" />
            </div>
            <div className="absolute left-1/2 top-24 h-10 w-56 -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(247,214,224,0.22),transparent_68%)] blur-xl" />
          </div>
          <div className="mx-auto max-w-7xl">
            <div className="relative z-10 max-w-4xl">
              <div className="pointer-events-none absolute -left-10 top-10 h-40 w-40 rounded-full bg-[#F7D6E0]/20 blur-3xl" />
              <div className="pointer-events-none absolute right-[8%] top-24 h-32 w-32 rounded-full bg-[#D9EEF5]/55 blur-3xl" />
              <div className="pointer-events-none absolute left-[4%] top-[8.5rem] text-[#efb4c6]/80">
                <Heart className="h-5 w-5 fill-current" />
              </div>
              <div className="pointer-events-none absolute right-[16%] top-[11rem] text-[#efb4c6]/68">
                <Heart className="h-4 w-4 fill-current" />
              </div>
              <div className="pointer-events-none absolute left-[10%] top-[17rem] text-[#c9e5ee]">
                <Heart className="h-3.5 w-3.5 fill-current text-[#c9e5ee]" />
              </div>
              <div className="pointer-events-none absolute right-[12%] top-[19rem] text-[#efb4c6]/78">
                <Heart className="h-4.5 w-4.5 fill-current" />
              </div>
              <div className="pointer-events-none absolute left-[14%] top-[23rem] h-px w-28 bg-gradient-to-r from-transparent via-[#2B2020]/12 to-transparent" />
              <div className="pointer-events-none absolute left-[8%] top-[24.5rem] h-16 w-44 rounded-full bg-[radial-gradient(circle,rgba(247,214,224,0.2),transparent_70%)] blur-2xl" />
              <div className="pointer-events-none absolute right-[10%] top-[25.5rem] h-20 w-48 rounded-full bg-[radial-gradient(circle,rgba(217,238,245,0.34),transparent_70%)] blur-2xl" />

              <p className="mb-6 text-[11px] font-medium uppercase tracking-[0.15em] text-[#2B2020]/70">
                Investment in yourself
              </p>
              <h1 className="max-w-4xl font-serif text-[clamp(4.5rem,10vw,6rem)] font-bold leading-[0.92] tracking-tight text-[#2B2020]">
                Heart<span className="italic font-semibold">2</span>Heart
              </h1>
              <div className="my-8 h-px w-32 bg-[#2B2020]/20" />
              <p className="font-serif text-3xl italic text-[#2B2020]/85 md:text-4xl">
                A safe place for your heart
              </p>
              <p className="mt-8 max-w-2xl text-[16px] leading-8 text-[#2B2020]/80">
                Tell me what&apos;s on your mind. I am here to listen.
              </p>
              <div className="mt-10">
                <a
                  href="https://www.instagram.com/_._heart2heart_._/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center rounded-full bg-[#2B2020] px-8 py-4 text-lg font-semibold italic tracking-[0.02em] text-[#F5EDE0] shadow-[0_10px_24px_rgba(28,26,24,0.18)] transition duration-300 hover:-translate-y-0.5 hover:opacity-95 hover:shadow-[0_0_0_1px_rgba(247,214,224,0.35),0_0_26px_rgba(247,214,224,0.8),0_12px_28px_rgba(28,26,24,0.22)]"
                >
                  Speak your heart
                </a>
              </div>
            </div>
          </div>
        </section>

        <div className="flex justify-center bg-[#EAF4F8]">
          <div className="h-px w-28 bg-[#2B2020]/15" />
        </div>

        <section id="about" className="bg-[#EAF4F8] px-6 py-16 md:px-10 lg:px-16">
          <div className="mx-auto max-w-4xl text-center">
            <p className="font-serif text-2xl italic text-[#2B2020]/85 md:text-3xl">
              “Heart2Heart — A sacred sanctuary for the soul.”
            </p>
          </div>
        </section>

        <section className="bg-[#EAF4F8] px-6 pb-20 md:px-10 lg:px-16">
          <div className="mx-auto max-w-7xl">
            <div className="mb-10 text-center">
              <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.15em] text-[#2B2020]/65">
                Heart2Heart promise
              </p>
              <h2 className="font-serif text-[clamp(2.35rem,5vw,3.7rem)] font-bold tracking-[0.06em] text-[#2B2020]">
                I LISTEN. I ADVICE. I CARE
              </h2>
              <p className="mt-4 font-serif text-[clamp(1.35rem,3vw,1.95rem)] italic text-[#2B2020]/80">
                No judgement
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              {[
                'You do not have to carry everything alone.',
                'Your feelings are valid, even when they are hard to explain.',
                'Healing can be soft, slow, and still be real.',
                'It is okay to rest your heart here for a while.',
              ].map((quote, index) => (
                <div
                  key={quote}
                  className={`rounded-[28px] border border-white/60 px-6 py-7 shadow-[0_10px_30px_rgba(43,32,32,0.06)] transition-all duration-300 hover:-translate-y-1 ${
                    index % 2 === 0 ? 'bg-[#F7D6E0]/75' : 'bg-[#D9EEF5]/90'
                  }`}
                >
                  <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/65 text-lg shadow-sm">
                    💗
                  </div>
                  <p className="font-serif text-[22px] italic leading-relaxed text-[#2B2020]">
                    “{quote}”
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="pricing" className="bg-[#F5EDE0] px-6 py-24 md:px-10 md:py-28 lg:px-16 lg:py-32">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto max-w-3xl text-center">
              <p className="mb-6 text-[11px] font-medium uppercase tracking-[0.15em] text-[#2B2020]/70">
                Investment in yourself
              </p>
              <h2 className="font-serif text-[clamp(2.5rem,5vw,3.25rem)] font-bold tracking-tight text-[#2B2020]">
                Pricing &amp; Packages
              </h2>
            </div>

            <div className="mt-14 grid max-w-5xl gap-8 md:grid-cols-2 xl:grid-cols-3 xl:items-stretch mx-auto">
              <article className="rounded-[30px] bg-[#D9EEF5] px-7 py-10 md:px-8 md:py-12 shadow-[0_10px_30px_rgba(0,0,0,0.08)] transition duration-300 hover:-translate-y-1 min-h-[540px] flex flex-col">
                <div className="mb-10 flex items-center gap-3">
                  <Clock3 className="h-5 w-5 text-[#2B2020]" />
                  <h3 className="font-serif text-3xl font-bold">By Session</h3>
                </div>
                <div className="space-y-4 mt-2 flex-1">
                  {bySession.map((item) => (
                    <div
                      key={item.label}
                      className={`flex items-center justify-between gap-4 rounded-[22px] px-4 py-4 ${
                        item.highlight ? 'bg-[#F7D6E0]' : 'bg-white/50'
                      }`}
                    >
                      <span className="text-[15px] leading-7 text-[#2B2020]">{item.label}</span>
                      <span className="text-right text-[15px] font-bold">{item.price}</span>
                    </div>
                  ))}
                </div>
              </article>

              <article className="rounded-[30px] bg-[#1C1A18] px-7 py-10 md:px-8 md:py-12 text-[#F5EDE0] shadow-[0_10px_30px_rgba(0,0,0,0.1)] transition duration-300 hover:-translate-y-1 min-h-[540px] flex flex-col">
                <div className="mb-10 flex items-center gap-3">
                  <Package className="h-5 w-5 text-[#F5EDE0]" />
                  <h3 className="font-serif text-3xl font-bold">By Package</h3>
                </div>
                <div className="space-y-4 mt-2 flex-1">
                  {byPackage.map((item) => (
                    <div key={item.label} className="flex items-center justify-between gap-4 rounded-[22px] bg-white/5 px-4 py-4">
                      <span className="text-[15px] leading-7 text-[#F5EDE0]">{item.label}</span>
                      <span className="text-right text-[15px] font-bold">{item.price}</span>
                    </div>
                  ))}
                </div>
                <p className="mt-8 font-serif text-base italic text-[#F5EDE0]/80">
                  Best value for consistent healing
                </p>
              </article>

              <article className="rounded-[30px] bg-[#D9EEF5] px-7 py-10 md:px-8 md:py-12 shadow-[0_10px_30px_rgba(0,0,0,0.08)] transition duration-300 hover:-translate-y-1 min-h-[540px] flex flex-col md:col-span-2 xl:col-span-1">
                <div className="mb-10 flex items-center gap-3">
                  <PlusCircle className="h-5 w-5 text-[#2B2020]" />
                  <h3 className="font-serif text-3xl font-bold">Add-ons</h3>
                </div>
                <div className="space-y-4 mt-2 flex-1">
                  {addOns.map((item) => (
                    <div key={item.label} className="flex items-center justify-between gap-4 rounded-[22px] bg-white/50 px-4 py-4">
                      <span className="text-[15px] leading-7 text-[#2B2020]">{item.label}</span>
                      <span className="text-right text-[15px] font-bold">{item.price}</span>
                    </div>
                  ))}
                </div>
              </article>
            </div>
          </div>
        </section>

        <div className="flex justify-center bg-[#F5EDE0]">
          <div className="h-px w-28 bg-[#2B2020]/15" />
        </div>

        <section id="contact" className="bg-[#1C1A18] px-6 py-24 text-[#F5EDE0] md:px-10 md:py-28 lg:px-16 lg:py-32">
          <div className="mx-auto max-w-6xl">
            <div className="mx-auto max-w-3xl text-center">
              <div className="mb-6 flex justify-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full border border-white/10 bg-white/5">
                  <Heart className="h-6 w-6 fill-[#F7D6E0] text-[#F7D6E0]" />
                </div>
              </div>
              <h2 className="font-serif text-[clamp(2.7rem,6vw,4.5rem)] font-bold leading-tight tracking-tight text-[#F5EDE0]">
                Your heart is
                <br />
                safe here
              </h2>
              <p className="mt-6 font-serif text-xl italic text-[#F5EDE0]/80 md:text-2xl">
                “Tell me what&apos;s on your mind. I am here to listen.”
              </p>
            </div>

            <div className="mt-14 grid gap-6 md:grid-cols-2">
              <a
                href="mailto:heart2heart.spillzy@gmail.com"
                className="group rounded-[30px] border border-white/10 bg-[linear-gradient(135deg,rgba(247,214,224,0.28),rgba(217,238,245,0.18))] p-1 shadow-[0_12px_32px_rgba(0,0,0,0.16)] transition duration-300 hover:-translate-y-1"
              >
                <div className="rounded-[26px] bg-[linear-gradient(135deg,rgba(247,214,224,0.42),rgba(255,255,255,0.08))] px-6 py-6 backdrop-blur-sm">
                  <div className="mb-4 inline-flex items-center gap-3 rounded-full bg-[#F5EDE0]/16 px-4 py-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.18)]">
                    <Mail className="h-5 w-5 text-[#F5EDE0]" />
                    <span className="text-[11px] uppercase tracking-[0.15em] text-[#F5EDE0]/80">Email</span>
                  </div>
                  <p className="text-[15px] leading-8 text-[#F5EDE0] transition group-hover:text-white">heart2heart.spillzy@gmail.com</p>
                </div>
              </a>
              <a
href="https://instagram.com/_._heart2heart_._"
                className="group rounded-[30px] border border-white/10 bg-[linear-gradient(135deg,rgba(217,238,245,0.25),rgba(247,214,224,0.22))] p-1 shadow-[0_12px_32px_rgba(0,0,0,0.16)] transition duration-300 hover:-translate-y-1"
              >
                <div className="rounded-[26px] bg-[linear-gradient(135deg,rgba(217,238,245,0.16),rgba(247,214,224,0.28))] px-6 py-6 backdrop-blur-sm">
                  <div className="mb-4 inline-flex items-center gap-3 rounded-full bg-[#F5EDE0]/16 px-4 py-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.18)]">
                    <Image className="h-5 w-5 text-[#F5EDE0]" />
                    <span className="text-[11px] uppercase tracking-[0.15em] text-[#F5EDE0]/80">Instagram</span>
                  </div>
                  <p className="text-[15px] leading-8 text-[#F5EDE0] transition group-hover:text-white">_._heart2heart_._</p>
                </div>
              </a>
            </div>

            <form onSubmit={handleSubmit} className="mx-auto mt-14 max-w-4xl rounded-[28px] bg-white/5 p-6 shadow-[0_4px_24px_rgba(0,0,0,0.06)] md:p-8">
              <div className="grid gap-6 md:grid-cols-2">
                <label className="block">
                  <span className="mb-3 block font-serif text-[18px] font-semibold italic tracking-[0.04em] text-[#F5EDE0]">Your Name</span>
                  <input
                    type="text"
                    value={formState.name}
                    onChange={(e) => setFormState((prev) => ({ ...prev, name: e.target.value }))}
                    placeholder="How should I call you?"
                    className="w-full rounded-[14px] border-0 bg-[#2A2724] px-4 py-4 text-[15px] text-[#F5EDE0] placeholder:text-[#F5EDE0]/45 focus:outline-none focus:ring-2 focus:ring-[#F7D6E0]/40"
                    required
                  />
                </label>
                <label className="block">
                  <span className="mb-3 block font-serif text-[18px] font-semibold italic tracking-[0.04em] text-[#F5EDE0]">Your Email</span>
                  <input
                    type="email"
                    value={formState.email}
                    onChange={(e) => setFormState((prev) => ({ ...prev, email: e.target.value }))}
                    placeholder="Where can I reach you?"
                    className="w-full rounded-[14px] border-0 bg-[#2A2724] px-4 py-4 text-[15px] text-[#F5EDE0] placeholder:text-[#F5EDE0]/45 focus:outline-none focus:ring-2 focus:ring-[#F7D6E0]/40"
                    required
                  />
                </label>
              </div>

              <label className="mt-6 block">
                <span className="mb-3 block font-serif text-[18px] font-semibold italic tracking-[0.04em] text-[#F5EDE0]">Your Message</span>
                <textarea
                  value={formState.message}
                  onChange={(e) => setFormState((prev) => ({ ...prev, message: e.target.value }))}
                  placeholder="What is weighing on your heart today?"
                  rows={6}
                  className="w-full rounded-[14px] border-0 bg-[#2A2724] px-4 py-4 text-[15px] leading-8 text-[#F5EDE0] placeholder:text-[#F5EDE0]/45 focus:outline-none focus:ring-2 focus:ring-[#F7D6E0]/40"
                  required
                />
              </label>

              <div className="mt-3 flex flex-col items-center justify-center gap-4 text-center">
                <button
                  type="submit"
                  className="inline-flex min-w-[320px] items-center justify-center rounded-full bg-[#F5EDE0] px-10 py-5 text-lg font-semibold text-[#1C1A18] shadow-[0_10px_24px_rgba(0,0,0,0.18)] transition duration-300 hover:-translate-y-0.5 hover:opacity-95 hover:shadow-[0_0_0_1px_rgba(245,237,224,0.45),0_0_30px_rgba(247,214,224,0.75),0_12px_30px_rgba(245,237,224,0.18)]"
                >
                  Send your message with love
                </button>
                <p className="max-w-3xl font-['Playfair_Display'] text-xl font-semibold italic leading-9 tracking-[0.01em] text-[#F5EDE0]/88 md:text-[1.6rem]">
                  Don&apos;t wanna spend just spill what&apos;s inside your Heart
                </p>
                <a
                  href="https://instagram.com/_._heart2heart_._"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center rounded-full bg-[#F7D6E0] px-6 py-3 text-lg font-serif font-bold text-[#1C1A18] shadow-[0_8px_18px_rgba(247,214,224,0.2)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_0_1px_rgba(247,214,224,0.4),0_0_22px_rgba(247,214,224,0.8)]"
                >
                  Spillzyyy (I will reply)
                </a>
                {submitted && <p className="text-base text-[#F5EDE0]/75">Your message has been held with care.</p>}
              </div>
            </form>
          </div>
        </section>
      </main>

      <footer className="bg-[#F5EDE0] px-6 py-14 text-[#2B2020] md:px-10 lg:px-16">
        <div className="mx-auto max-w-6xl text-center">
          <div className="mx-auto flex w-fit items-center gap-3 rounded-full border border-[#2B2020]/10 bg-white/40 px-5 py-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F7D6E0]">
              <Heart className="h-4 w-4 fill-[#2B2020] text-[#2B2020]" />
            </div>
            <span className="font-serif text-xl font-bold">Heart2Heart</span>
          </div>

          <p className="mt-6 font-serif text-xl italic">Heart2Heart — A sacred sanctuary for the soul.</p>

          <div className="mt-8 flex items-center justify-center gap-5">
            <a href="mailto:heart2heart.spillzy@gmail.com" className="rounded-full bg-white/50 p-3 transition hover:bg-white/80">
              <Mail className="h-4 w-4" />
            </a>
            <a href="https://instagram.com/_._heart2heart_._" className="rounded-full bg-white/50 p-3 transition hover:bg-white/80">
              <Image className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-[11px] uppercase tracking-[0.15em] text-[#2B2020]/70">
            <a href="#">Privacy</a>
            <img src="/favicon.jpeg"
            className="w-30 h-15"/>
            <a href="#contact">Support</a>
          </div>

          <div className="mt-10 flex items-center justify-center gap-4 text-[#2B2020]/45">
            <div className="h-px w-16 bg-[#2B2020]/15 md:w-24" />
            <div className="flex items-center gap-2">
              <Heart className="h-3.5 w-3.5 fill-[#F7D6E0] text-[#F7D6E0]" />
              <div className="h-2 w-2 rounded-full bg-[#D9EEF5]" />
              <Heart className="h-3.5 w-3.5 fill-[#F7D6E0] text-[#F7D6E0]" />
            </div>
            <div className="h-px w-16 bg-[#2B2020]/15 md:w-24" />
          </div>

          <p className="mt-8 text-[10px] uppercase tracking-[0.18em] text-[#2B2020]/60">
            © 2024 Heart2Heart Sanctuary · You are not alone
          </p>
        </div>
      </footer>
    </div>
  );
}
