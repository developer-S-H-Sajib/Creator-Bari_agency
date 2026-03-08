import messengerIcon from "@/assets/messenger.jpg";
import whatsappIcon from "@/assets/whatsapp.jpg";

const FloatingChatButtons = () => {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
      <a
        href="https://m.me/61587570915862"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center w-14 h-14 rounded-full shadow-lg hover:scale-110 transition-transform animate-bounce-soft overflow-hidden"
        aria-label="Chat on Messenger"
      >
        <img src={messengerIcon} alt="Messenger" className="w-full h-full object-cover" />
      </a>
      <a
        href="https://wa.me/8801779754224"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center w-14 h-14 rounded-full shadow-lg hover:scale-110 transition-transform animate-bounce-soft [animation-delay:0.3s] overflow-hidden"
        aria-label="Chat on WhatsApp"
      >
        <img src={whatsappIcon} alt="WhatsApp" className="w-full h-full object-cover" />
      </a>
    </div>
  );
};

export default FloatingChatButtons;
