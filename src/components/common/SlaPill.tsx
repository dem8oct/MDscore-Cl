import React from 'react';
import { getSlaColor, getSlaText } from '../../utils/scoring';

interface SlaPillProps {
  slaDue: string;
}

export const SlaPill: React.FC<SlaPillProps> = ({ slaDue }) => {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getSlaColor(
        slaDue
      )}`}
    >
      {getSlaText(slaDue)}
    </span>
  );
};
