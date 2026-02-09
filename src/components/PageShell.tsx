import { GlassCard } from "./GlassCard";

interface PageShellProps {
  title: string;
  description?: string;
  children?: React.ReactNode;
}

export default function PageShell({ title, description, children }: PageShellProps) {
  return (
    <div className="max-w-4xl mx-auto animate-fade-in">
      <GlassCard className="p-8">
        <h1 className="font-heading text-2xl font-semibold mb-1">{title}</h1>
        {description && (
          <p className="text-muted-foreground mb-6">{description}</p>
        )}
        {children || (
          <div className="py-12 text-center text-muted-foreground">
            This section is under development.
          </div>
        )}
      </GlassCard>
    </div>
  );
}
