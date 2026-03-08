import { MessageCircle } from "lucide-react";

const FloatingChatButtons = () => {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
      <a
        href="https://m.me/61587570915862"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center w-14 h-14 rounded-full bg-card border border-border shadow-lg hover:scale-110 transition-transform"
        aria-label="Chat on Messenger"
      >
        <MessageCircle size={24} className="text-primary" />
      </a>
      <a
        href="https://wa.me/8801779754224"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center w-14 h-14 rounded-full bg-primary shadow-lg hover:scale-110 transition-transform"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle size={24} className="text-primary-foreground" />
      </a>
    </div>
  );
};

export default FloatingChatButtons;
