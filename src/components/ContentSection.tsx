import { ReactNode } from 'react';
import { LucideIcon } from 'lucide-react';

interface ContentSectionProps {
  id: string;
  title: string;
  icon?: LucideIcon;
  children: ReactNode;
  bgColor?: string;
}

export function ContentSection({ id, title, icon: Icon, children, bgColor = 'bg-white' }: ContentSectionProps) {
  return (
    <section id={id} className={`py-16 md:py-24 ${bgColor}`}>
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center gap-3 mb-8">
            {Icon && (
              <div className="w-12 h-12 bg-gradient-to-br from-amber-600 to-amber-700 rounded-xl flex items-center justify-center flex-shrink-0 shadow-md">
                <Icon className="w-6 h-6 text-white" />
              </div>
            )}
            <h2 className="text-slate-800">
              {title}
            </h2>
          </div>
          {children}
        </div>
      </div>
    </section>
  );
}
