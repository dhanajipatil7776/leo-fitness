import { GYM } from "../../lib/constants";

export const FloatingWhatsApp = () => {
  return (
    <a
      href={GYM.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Leo Fitness Centre on WhatsApp"
      data-testid="floating-whatsapp"
      className="fixed bottom-6 right-6 md:bottom-8 md:right-8 z-50 group"
    >
      <span className="relative grid place-items-center w-14 h-14 md:w-16 md:h-16 rounded-full bg-[#25D366] shadow-[0_10px_30px_-8px_rgba(37,211,102,0.6)] transition-transform duration-200 group-hover:scale-110">
        {/* Pulse rings */}
        <span className="absolute inset-0 rounded-full bg-[#25D366] wa-pulse-ring" />
        <span
          className="absolute inset-0 rounded-full bg-[#25D366] wa-pulse-ring"
          style={{ animationDelay: "0.6s" }}
        />
        {/* WhatsApp glyph */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 32 32"
          className="relative w-7 h-7 md:w-8 md:h-8 fill-white"
          aria-hidden="true"
        >
          <path d="M19.11 17.21c-.27-.13-1.6-.79-1.85-.88-.25-.09-.43-.13-.61.13-.18.27-.7.88-.86 1.06-.16.18-.31.2-.58.07-.27-.13-1.13-.42-2.16-1.34-.8-.71-1.34-1.59-1.5-1.86-.16-.27-.02-.41.12-.55.12-.12.27-.31.4-.47.13-.16.18-.27.27-.45.09-.18.04-.34-.02-.47-.07-.13-.61-1.47-.84-2.01-.22-.53-.45-.46-.61-.46-.16 0-.34-.02-.52-.02-.18 0-.47.07-.71.34-.25.27-.93.91-.93 2.22 0 1.31.96 2.58 1.09 2.76.13.18 1.89 2.89 4.59 4.06.64.28 1.14.45 1.53.58.64.2 1.22.17 1.68.1.51-.08 1.6-.65 1.83-1.28.23-.63.23-1.17.16-1.28-.07-.11-.25-.18-.52-.31zM16.05 4C9.4 4 4 9.4 4 16.05c0 2.13.56 4.21 1.62 6.04L4 28l6.07-1.59a12.02 12.02 0 0 0 5.97 1.6h.01c6.65 0 12.05-5.4 12.05-12.05C28.1 9.4 22.7 4 16.05 4zm0 22.05h-.01a9.99 9.99 0 0 1-5.09-1.4l-.36-.21-3.6.94.96-3.51-.24-.36a9.95 9.95 0 0 1-1.53-5.36c0-5.51 4.49-10 10.01-10 2.67 0 5.18 1.04 7.07 2.93a9.93 9.93 0 0 1 2.92 7.07c0 5.52-4.49 10-10.01 10z"/>
        </svg>
      </span>
      {/* Label tooltip */}
      <span className="hidden md:block absolute right-full top-1/2 -translate-y-1/2 mr-3 whitespace-nowrap bg-black/90 text-white font-heading text-[11px] tracking-widest px-3 py-2 border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity">
        CHAT ON WHATSAPP
      </span>
    </a>
  );
};
