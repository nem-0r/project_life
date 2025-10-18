import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import AnimatedSection from './AnimatedSection';

interface ExperienceCardProps {
  title: string;
  subjects?: string[];
  grades?: string;
  activities?: string[];
  icon?: React.ReactNode;
  delay?: number;
}

const ExperienceCard = ({ 
  title, 
  subjects, 
  grades, 
  activities, 
  icon,
  delay = 0 
}: ExperienceCardProps) => {
  return (
    <AnimatedSection animation="fade-up" delay={delay}>
      <Card className="hover-lift h-full">
        <CardHeader className="pb-4">
          <div className="flex items-center gap-3">
            {icon && (
              <div className="p-2 rounded-lg bg-primary/10 text-primary">
                {icon}
              </div>
            )}
            <CardTitle className="text-card-title">{title}</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {subjects && subjects.length > 0 && (
            <div>
              <h4 className="font-semibold text-lg mb-3 font-serif">Favorite Subjects</h4>
              <div className="flex flex-wrap gap-2">
                {subjects.map((subject, index) => (
                  <Badge 
                    key={index} 
                    variant="secondary" 
                    className="px-3 py-1 text-sm hover:bg-primary hover:text-primary-foreground transition-colors"
                  >
                    {subject}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {grades && (
            <div>
              <h4 className="font-semibold text-lg mb-2 font-serif">Academic Performance</h4>
              <p className="text-muted-foreground">{grades}</p>
            </div>
          )}

          {activities && activities.length > 0 && (
            <div>
              <h4 className="font-semibold text-lg mb-3 font-serif">Activities</h4>
              <ul className="space-y-2">
                {activities.map((activity, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                    <span className="text-muted-foreground">{activity}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </CardContent>
      </Card>
    </AnimatedSection>
  );
};

export default ExperienceCard;