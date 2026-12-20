import { Github, Linkedin, Mail, Phone } from 'lucide-react';
import type { SocialLink } from '../data';

interface SocialIconProps {
  name: SocialLink['icon'];
  className?: string;
}

export function SocialIcon({ name, className = 'h-4 w-4' }: SocialIconProps) {
  switch (name) {
    case 'github':
      return <Github className={className} aria-hidden="true" />;
    case 'linkedin':
      return <Linkedin className={className} aria-hidden="true" />;
    case 'mail':
      return <Mail className={className} aria-hidden="true" />;
    case 'phone':
      return <Phone className={className} aria-hidden="true" />;
  }
}
