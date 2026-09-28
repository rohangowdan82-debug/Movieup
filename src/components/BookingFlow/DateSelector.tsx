import React from 'react';
import { Calendar } from 'lucide-react';

interface DateItem {
  id: string;
  dayLabel: string; // "TODAY", "TOMORROW", "WED", etc.
  dateNumber: string; // "30"
  month: string; // "SEP"
  fullFormatted: string; // "30 Sep 2026"
}

interface DateSelectorProps {
  selectedDate: string;
  onSelectDate: (dateFormatted: string) => void;
}

export const DateSelector: React.FC<DateSelectorProps> = ({
  selectedDate,
  onSelectDate,
}) => {
  // Generate next 7 dates dynamically
  const dates: DateItem[] = React.useMemo(() => {
    const list: DateItem[] = [];
    const today = new Date();

    for (let i = 0; i < 7; i++) {
      const d = new Date(today);
      d.setDate(today.getDate() + i);

      const dayIndex = d.getDay();
      const dayNames = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
      const monthNames = [
        'JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN',
        'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'
      ];

      let dayLabel = dayNames[dayIndex];
      if (i === 0) dayLabel = 'TODAY';
      else if (i === 1) dayLabel = 'TOMORROW';

      const dateNumber = d.getDate().toString().padStart(2, '0');
      const month = monthNames[d.getMonth()];
      const fullFormatted = `${dateNumber} ${month} ${d.getFullYear()}`;

      list.push({
        id: fullFormatted,
        dayLabel,
        dateNumber,
        month,
        fullFormatted,
      });
    }
    return list;
  }, []);

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-neutral-400">
        <Calendar className="w-3.5 h-3.5 text-rose-500" />
        <span>SELECT DATE</span>
      </div>

      <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-none">
        {dates.map((item) => {
          const isSelected = selectedDate === item.fullFormatted;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectDate(item.fullFormatted)}
              className={`min-w-[84px] p-3 rounded-2xl border text-center transition-all duration-200 cursor-pointer shrink-0 flex flex-col items-center justify-center space-y-1 ${
                isSelected
                  ? 'bg-gradient-to-b from-rose-600 to-rose-700 text-white border-rose-400 shadow-xl shadow-rose-950/40 -translate-y-1'
                  : 'bg-white/[0.03] hover:bg-white/[0.08] text-neutral-300 border-white/10 hover:border-white/20'
              }`}
            >
              <span
                className={`text-[10px] font-bold tracking-wider uppercase ${
                  isSelected ? 'text-rose-100' : 'text-neutral-400'
                }`}
              >
                {item.dayLabel}
              </span>
              <span className="text-xl font-black font-mono tracking-tight">
                {item.dateNumber}
              </span>
              <span
                className={`text-[10px] font-medium tracking-wide ${
                  isSelected ? 'text-rose-200' : 'text-neutral-500'
                }`}
              >
                {item.month}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
