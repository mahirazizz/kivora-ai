import { Users } from 'lucide-react';
import { AUDIENCE_OPTIONS } from '../../utils/constants';

interface AudienceSelectorProps {
  selected: string;
  onSelect: (value: string) => void;
}

function AudienceSelector({ selected, onSelect }: AudienceSelectorProps) {
  return (
    <div>
      <div className="mb-3 text-sm font-medium text-slate-700">Audience</div>
      <div className="flex flex-wrap gap-2">
        {AUDIENCE_OPTIONS.map((option) => {
          const isSelected = selected === option;

          return (
            <button
              key={option}
              type="button"
              onClick={() => onSelect(option)}
              className={`inline-flex items-center gap-2 rounded-full border px-3 py-2 text-sm font-medium transition ${
                isSelected
                  ? 'border-indigo-200 bg-indigo-50 text-indigo-700'
                  : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
              }`}
            >
              <Users size={14} />
              {option}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default AudienceSelector;
