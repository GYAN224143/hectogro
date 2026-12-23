import { motion, useReducedMotion } from "motion/react";
import { FaWhatsapp } from "react-icons/fa";
import siteConfig from "../../data/siteConfig";

function WhatsAppButton() {
  const shouldReduceMotion = useReducedMotion();
  const whatsappUrl = `https://wa.me/${siteConfig.whatsapp.phoneNumber}?text=${encodeURIComponent(siteConfig.whatsapp.message)}`;

  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with HECTOGRO on WhatsApp"
      title="Chat with us on WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/20 transition-colors hover:bg-[#20bd5a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#25D366] sm:bottom-7 sm:right-7"
      animate={
        shouldReduceMotion
          ? undefined
          : {
              scale: [1, 1.045, 1],
              transition: { duration: 1.6, repeat: Infinity, repeatDelay: 2.8 },
            }
      }
      whileHover={shouldReduceMotion ? undefined : { scale: 1.08 }}
      whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
    >
      <FaWhatsapp aria-hidden="true" className="h-7 w-7" />
    </motion.a>
  );
}

export default WhatsAppButton;
