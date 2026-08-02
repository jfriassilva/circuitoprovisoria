import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { LucideIcon } from 'lucide-react';
import { FadeIn } from '@/components/FadeIn';

interface StatCardProps {
  title: string;
  value: React.ReactNode;
  icon: LucideIcon;
  description?: string;
  delay?: number;
}

export function StatCard({ title, value, icon: Icon, description, delay = 0 }: StatCardProps) {
  return (
    <FadeIn delay={delay}>
      <Card className="bg-slate-900/50 backdrop-blur border-slate-800 hover:border-slate-700 transition-colors h-full">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-slate-400">
            {title}
          </CardTitle>
          <Icon className="h-4 w-4 text-emerald-500" />
        </CardHeader>
        <CardContent>
          <div className={`font-bold text-slate-100 ${
            typeof value === 'string' && value.length > 25
              ? 'text-xs sm:text-sm font-sans leading-snug'
              : (typeof value === 'string' && value.length > 15 ? 'text-base sm:text-lg font-mono' : 'text-2xl font-mono')
          }`}>
            {value}
          </div>
          {description && (
            <p className="text-xs text-slate-500 mt-1">{description}</p>
          )}
        </CardContent>
      </Card>
    </FadeIn>
  );
}
