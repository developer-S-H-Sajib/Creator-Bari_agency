import { useState, useEffect } from "react";
import messengerIcon from "@/assets/messenger-icon.png";
import whatsappIcon from "@/assets/whatsapp-icon.png";

const FloatingChatButtons = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 5000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={`fixed bottom-6 right-6 z-50 flex flex-col gap-3 transition-opacity duration-700 ${visible ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
      <a
        href="https://www.facebook.com/profile.php?id=61587570915862"
        target="_blank"
        rel="noopener noreferrer"
        className="icon-glow-messenger flex items-center justify-center w-14 h-14 rounded-full hover:scale-110 transition-transform"
        aria-label="Chat on Messenger"
      >
        <img src={messengerIcon} alt="Messenger" className="w-10 h-10 translate-y-1" />
      </a>
      <a
        href="https://wa.me/8801779754224"
        target="_blank"
        rel="noopener noreferrer"
        className="icon-glow-whatsapp flex items-center justify-center w-14 h-14 rounded-full hover:scale-110 transition-transform"
        aria-label="Chat on WhatsApp"
      >
        <img src={whatsappIcon} alt="WhatsApp" className="w-10 h-10" />
      </a>
    </div>
  );
};

export default FloatingChatButtons;
