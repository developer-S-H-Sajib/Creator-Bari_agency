const MessengerIcon = () => (
  <svg viewBox="0 0 800 800" className="w-10 h-10" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="messengerGrad" x1="400" y1="0" x2="400" y2="800" gradientUnits="userSpaceOnUse">
        <stop stopColor="#00B2FF" />
        <stop offset="1" stopColor="#006AFF" />
      </linearGradient>
    </defs>
    <path d="M400 0C174.6 0 0 163.1 0 388.5c0 118.8 48.6 221.7 127.8 293.3c6.6 6 10.7 14.3 11.2 23.3l2.3 72.8c.7 23.3 24.7 38.5 45.8 29.1l81.2-35.8c6.9-3 14.6-3.5 21.8-1.5 35.4 9.7 73 14.9 110 14.9 225.4 0 400-163.1 400-388.5S625.4 0 400 0z" fill="url(#messengerGrad)"/>
    <path d="M160 495l117.5-186.5L405 393l117.5-186.5L640 305 522.5 491.5 395 407l-117.5 186.5L160 495z" fill="white"/>
  </svg>
);

const WhatsAppIcon = () => (
  <svg viewBox="0 0 175.216 175.552" className="w-10 h-10" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="waGrad" x1="85.915" y1="175.552" x2="85.915" y2="0" gradientUnits="userSpaceOnUse">
        <stop stopColor="#20B038" />
        <stop offset="1" stopColor="#60D66A" />
      </linearGradient>
    </defs>
    <path d="M87.184 0C39.17 0 0 39.17 0 87.484c0 16.263 4.474 31.465 12.22 44.533L0 175.552l44.999-11.768c12.48 6.97 26.8 10.952 42.185 10.952 48.314 0 87.484-39.17 87.484-87.484S135.498 0 87.184 0z" fill="url(#waGrad)"/>
    <path fillRule="evenodd" clipRule="evenodd" d="M62.973 49.652c-1.94-4.317-3.99-4.406-5.83-4.484-1.51-.066-3.238-.063-4.965-.063-1.727 0-4.535.648-6.908 3.241-2.373 2.593-9.06 8.851-9.06 21.584s9.276 25.04 10.57 26.768c1.294 1.727 17.896 28.634 44.197 39.045 21.843 8.65 26.303 6.928 31.048 6.496 4.745-.432 15.315-6.264 17.472-12.31 2.157-6.046 2.157-11.228 1.51-12.31-.648-1.079-2.374-1.727-4.965-3.022-2.59-1.294-15.315-7.56-17.688-8.422-2.374-.863-4.1-1.294-5.828 1.294-1.727 2.593-6.692 8.422-8.202 10.149-1.51 1.727-3.022 1.943-5.612.648-2.59-1.294-10.935-4.032-20.832-12.852-7.704-6.867-12.908-15.348-14.418-17.94-1.51-2.594-.16-3.996 1.134-5.286 1.163-1.16 2.59-3.022 3.885-4.533 1.294-1.51 1.727-2.593 2.59-4.32.863-1.727.432-3.238-.216-4.533-.648-1.294-5.7-13.925-7.883-18.994z" fill="white"/>
  </svg>
);

import { useState, useEffect } from "react";

const FloatingChatButtons = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 5000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={`fixed bottom-6 right-6 z-50 flex flex-col gap-3 transition-opacity duration-700 ${visible ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
      <a
        href="https://m.me/61587570915862"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center w-14 h-14 rounded-full hover:scale-110 transition-transform animate-bounce-soft"
        aria-label="Chat on Messenger"
      >
        <MessengerIcon />
      </a>
      <a
        href="https://wa.me/8801779754224"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center w-14 h-14 rounded-full hover:scale-110 transition-transform animate-bounce-soft [animation-delay:0.3s]"
        aria-label="Chat on WhatsApp"
      >
        <WhatsAppIcon />
      </a>
    </div>
  );
};

export default FloatingChatButtons;
