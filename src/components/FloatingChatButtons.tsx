const MessengerIcon = () => (
  <svg viewBox="0 0 24 24" width="28" height="28" fill="none">
    <path d="M12 2C6.36 2 2 6.13 2 11.7c0 2.91 1.2 5.42 3.15 7.2.16.15.26.36.27.58l.05 1.82c.02.64.68 1.06 1.26.8l2.04-.9c.17-.08.37-.1.55-.06.88.24 1.82.37 2.78.37 5.64 0 10-4.13 10-9.7S17.64 2 12 2z" fill="#0084FF"/>
    <path d="M6.53 14.5l2.68-4.25c.43-.68 1.33-.85 1.96-.37l2.13 1.6c.2.15.47.15.66 0l2.88-2.18c.38-.29.88.18.62.59l-2.68 4.25c-.43.68-1.33.85-1.96.37l-2.13-1.6a.53.53 0 00-.66 0l-2.88 2.18c-.38.29-.88-.18-.62-.59z" fill="white"/>
  </svg>
);

const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" width="28" height="28" fill="none">
    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2z" fill="#25D366"/>
    <path d="M17.47 14.38c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.27-.47-2.42-1.49-.89-.8-1.5-1.78-1.67-2.08-.18-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.09 3.19 5.07 4.47.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.13-.27-.2-.57-.35z" fill="white"/>
  </svg>
);

const FloatingChatButtons = () => {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
      <a
        href="https://m.me/61587570915862"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center w-14 h-14 rounded-full bg-card border border-border shadow-lg hover:scale-110 transition-transform animate-bounce-soft"
        aria-label="Chat on Messenger"
      >
        <MessengerIcon />
      </a>
      <a
        href="https://wa.me/8801779754224"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] shadow-lg hover:scale-110 transition-transform animate-bounce-soft [animation-delay:0.3s]"
        aria-label="Chat on WhatsApp"
      >
        <WhatsAppIcon />
      </a>
    </div>
  );
};

export default FloatingChatButtons;
