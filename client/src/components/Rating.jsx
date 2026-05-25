import { FaStar, FaStarHalfAlt, FaRegStar } from 'react-icons/fa';

export default function Rating({ value = 0, text, color = '#f59e0b' }) {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    let icon = <FaRegStar />;
    if (value >= i) icon = <FaStar />;
    else if (value >= i - 0.5) icon = <FaStarHalfAlt />;
    stars.push(
      <span key={i} style={{ color }} className="text-sm">
        {icon}
      </span>
    );
  }
  return (
    <div className="flex items-center gap-1">
      <div className="flex items-center gap-0.5">{stars}</div>
      {text && <span className="text-xs text-gray-500">{text}</span>}
    </div>
  );
}
