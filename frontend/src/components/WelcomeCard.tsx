import React from "react";

interface WelcomeCardProps {
  name: string;
}

const WelcomeCard: React.FC<WelcomeCardProps> = ({ name }) => {
  return (
    <div
      className="flex items-center justify-between p-6 rounded-xl
        text-white

        relative
        w-full
        bg-linear-to-r from-[#060B26] to-[#1A1F37]
        bg-[url('/src/assets/images/backgrounds/welcome.jpg')]
         bg-cover
         bg-center
        hover:scale-[1.03]
        
        shadow-md
        transition-all duration-300 ease-out
        hover:shadow-[0_0_25px_rgba(99,102,241,0.6)] max-w-162.5"
    >
      <div>
        <h2 className="text-lg font-medium">Welcome back,</h2>
        <h1 className="text-lg font-bold mt-1">{name}</h1>
        <p className="mt-2 text-sm">Glad to see you again!</p>
      </div>
      <div className="mt-4 text-center cursor-pointer text-yellow-400 font-bold">
        Tap to record →
      </div>
    </div>
  );
};

export default WelcomeCard;
