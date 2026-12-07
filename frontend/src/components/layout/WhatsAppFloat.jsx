import { MessageCircle } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useSiteData } from '../../context/SiteDataContext';

const WhatsAppFloat = () => {
  const { lang } = useLanguage();
  const { content } = useSiteData();
  const whatsappRaw = content.contact?.whatsapp || '+86 18916909892';
  const digits = whatsappRaw.replace(/[^0-9]/g, '');

  return (
    <a
      href={`https://wa.me/${digits}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={lang === 'zh' ? '通过 WhatsApp 联系我们' : 'Chat with us on WhatsApp'}
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-emerald-600 px-4 py-3 text-xs font-bold text-white shadow-elevated transition hover:scale-105 hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2"
    >
      <MessageCircle className="h-5 w-5" aria-hidden="true" />
      <span className="hidden sm:inline">
        {lang === 'zh' ? 'WhatsApp 咨询' : 'WhatsApp'}
      </span>
    </a>
  );
};

export default WhatsAppFloat;
