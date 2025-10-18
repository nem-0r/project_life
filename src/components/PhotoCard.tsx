import { Card } from '@/components/ui/card';
import AnimatedSection from './AnimatedSection';

interface PhotoCardProps {
  src: string;
  alt: string;
  caption?: string;
  className?: string;
}

const PhotoCard = ({ src, alt, caption, className = '' }: PhotoCardProps) => {
  return (
    <AnimatedSection animation="scale-in" className={className}>
      <Card className="overflow-hidden hover-lift group cursor-pointer">
        <div className="relative aspect-square overflow-hidden">
          <img
            src={src}
            alt={alt}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          {caption && (
            <div className="absolute bottom-4 left-4 right-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <p className="text-sm font-medium">{caption}</p>
            </div>
          )}
        </div>
      </Card>
    </AnimatedSection>
  );
};

export default PhotoCard;