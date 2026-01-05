import React from "react";

interface CardProps {
  title: string;
  amount: string;
  percentage: string;
  icon: React.ReactNode;
}

const Card: React.FC<CardProps> = ({ title, amount, percentage, icon }) => {
  return (
    <div
      className="
        relative
        w-full
        flex items-center justify-between
        p-4
        rounded-xl
        bg-linear-to-r from-[#060B26] to-[#1A1F37]
        text-white

        transition-all duration-300 ease-out
        hover:scale-[1.03]

        shadow-md
        hover:shadow-[0_0_25px_rgba(99,102,241,0.6)]
      "
    >
      <div>
        <p className="mb-1 text-sm text-[#AAB8C2]">{title}</p>
        <div className="flex items-center gap-1">
          <h2 className="text-2xl font-bold">{amount}</h2>
          <p className="text-sm font-bold text-green-500">{percentage}</p>
        </div>
      </div>

      <div className="w-12 h-12 rounded-lg bg-[#0075FF] flex items-center justify-center">
        {icon}
      </div>
    </div>
  );
};

export default Card;
