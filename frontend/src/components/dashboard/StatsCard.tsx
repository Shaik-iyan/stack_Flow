import type { LucideIcon } from "lucide-react";
interface StatsCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  description: string;
}
function StatsCard({
  title,
  value,
  icon: Icon,
  description,
}: StatsCardProps) {
  return (
    <div className="bg-white p-5 rounded-xl shadow-sm border">

      <div className="flex justify-between items-center">
        <h3 className="text-gray-500 text-sm">{title}</h3>

        <Icon size={22} className="text-orange-500" />
      </div>

      <h2 className="text-2xl font-bold mt-4">
        {value}
      </h2>

      <p className="text-sm text-gray-500 mt-2">
        {description}
      </p>

    </div>
  );
}

export default StatsCard;