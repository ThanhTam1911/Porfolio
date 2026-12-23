import {Mail, MessageCircle, Phone} from 'lucide-react';
import {SocialLinkItem} from '../data/portfolioData';

interface SocialIconProps {
  id: SocialLinkItem['id'];
  className?: string;
}

export function SocialIcon({id, className = 'w-4 h-4'}: SocialIconProps) {
  switch (id) {
    case 'facebook':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
        </svg>
      );
    case 'email':
      return <Mail className={className} aria-hidden="true" />;
    case 'zalo':
      return <MessageCircle className={className} aria-hidden="true" />;
    case 'phone':
      return <Phone className={className} aria-hidden="true" />;
  }
}
