import { BUSINESS_CONTACT, buildWhatsAppUrl } from "@/data/siteContent";

const FLOATING_WHATSAPP_MESSAGE =
  "Hello Vrindavan Properties, I visited your website and would like to know more about your property services. Please assist me.";

export function FloatingWhatsAppButton() {
  const whatsappUrl = buildWhatsAppUrl(FLOATING_WHATSAPP_MESSAGE);

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with us on WhatsApp (${BUSINESS_CONTACT.phoneDisplay})`}
      title={`Chat with us — ${BUSINESS_CONTACT.phoneDisplay}`}
      className="group fixed right-4 bottom-[calc(4.5rem+env(safe-area-inset-bottom,0px))] z-50 inline-flex h-13 w-13 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_28px_rgba(17,39,51,0.28)] ring-2 ring-white/90 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1FB858] hover:shadow-[0_14px_34px_rgba(17,39,51,0.34)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 animate-fade-up-delay-1 md:right-6 md:bottom-6 md:h-auto md:w-auto md:gap-3 md:rounded-full md:py-2.5 md:pl-3 md:pr-4"
    >
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/15 md:h-9 md:w-9">
        <svg
          className="h-5 w-5 text-white transition-transform duration-300 group-hover:scale-105"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.141 5.266-1.375c1.469.797 3.109 1.219 4.766 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.531.078-1.203.109-1.938-.125-.453-.141-1.031-.328-1.766-.656-3.094-1.344-5.109-4.469-5.266-4.672-.156-.203-1.266-1.688-1.266-3.219 0-1.531.797-2.281 1.078-2.594.281-.313.609-.391.813-.391.203 0 .406 0 .578.016.188.016.438-.078.688.516.25.609.859 2.094.938 2.25.078.156.125.344.031.547-.094.203-.156.328-.313.516-.156.188-.328.406-.469.547-.156.156-.313.328-.141.641.172.313.781 1.297 1.672 2.094 1.156 1.031 2.125 1.344 2.438 1.5.313.156.484.125.672-.078.188-.203.766-.891.969-1.203.203-.313.406-.266.688-.156.281.109 1.797.844 2.109 1 .313.156.516.234.594.359.078.125.078.734-.172 1.438z" />
        </svg>
      </span>

      <span className="hidden flex-col leading-tight md:flex">
        <span className="font-display text-xs font-semibold tracking-wide text-white">
          Chat with us
        </span>
        <span className="text-[11px] font-medium text-white/95">
          {BUSINESS_CONTACT.phoneDisplay}
        </span>
      </span>
    </a>
  );
}
