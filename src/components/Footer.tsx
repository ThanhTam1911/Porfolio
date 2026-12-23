import {ArrowUp} from 'lucide-react';
import {SITE_META} from '../data/portfolioData';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  return (
    <footer className="bg-[#0F3250] text-white/75 border-t border-white/10">
      <div className="container-serenity h-16 flex items-center justify-between gap-4">
        <p className="text-[13px] font-medium">{SITE_META.copyright}</p>
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Về đầu trang"
          className="inline-flex items-center gap-1.5 text-[13px] font-medium text-white/80 hover:text-[#83C5E8] transition-colors cursor-pointer"
        >
          <span>Về đầu trang</span>
          <ArrowUp className="w-4 h-4" />
        </button>
      </div>
    </footer>
  );
}
