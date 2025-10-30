import { Card, CardContent } from './ui/card';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface FigureCardProps {
  name: string;
  role: string;
  bio: string[];
  image: string;
}

export function FigureCard({ name, role, bio, image }: FigureCardProps) {
  return (
    <Card className="overflow-hidden hover:shadow-xl transition-shadow duration-300">
      <CardContent className="p-0">
        <div className="flex flex-col md:flex-row">
          <div className="md:w-1/3 relative">
            <ImageWithFallback
              src={image}
              alt={name}
              className="w-full h-64 md:h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent"></div>
          </div>
          <div className="md:w-2/3 p-6">
            <h3 className="text-slate-800 mb-2">
              {name}
            </h3>
            <div className="inline-block bg-amber-50 text-amber-800 px-3 py-1 rounded-full text-sm mb-4 border border-amber-200">
              {role}
            </div>
            <div className="space-y-3">
              {bio.map((paragraph, index) => (
                <p key={index} className="text-gray-700 leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
