import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useThemeCustomization } from '@/hooks/useThemeCustomization';
import { RotateCcw } from 'lucide-react';

export default function SettingsTab() {
  const { colors, updateColor, reset } = useThemeCustomization();

  const colorFields = [
    { key: 'primary' as const, label: 'Primary Color', description: 'Main brand color used for buttons and highlights' },
    { key: 'secondary' as const, label: 'Secondary Color', description: 'Secondary brand color for accents' },
    { key: 'accent' as const, label: 'Accent Color', description: 'Accent color for special elements' },
    { key: 'ambient1' as const, label: 'Ambient Color 1', description: 'First ambient background blob color' },
    { key: 'ambient2' as const, label: 'Ambient Color 2', description: 'Second ambient background blob color' },
    { key: 'ambient3' as const, label: 'Ambient Color 3', description: 'Third ambient background blob color' },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h2 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
          Settings
        </h2>
        <p className="text-muted-foreground mt-2">
          Customize your theme colors and preferences
        </p>
      </div>

      <Card className="transition-all duration-200 hover:shadow-glow">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-xl bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Theme Customization
              </CardTitle>
              <CardDescription className="mt-1">
                Adjust OKLCH color values to personalize your experience
              </CardDescription>
            </div>
            <Button
              onClick={reset}
              variant="outline"
              size="sm"
              className="transition-all duration-200 hover:scale-105"
            >
              <RotateCcw className="h-4 w-4 mr-2" />
              Reset to Defaults
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid gap-6 sm:grid-cols-2">
            {colorFields.map(({ key, label, description }) => (
              <div key={key} className="space-y-2">
                <Label htmlFor={key} className="text-sm font-medium">
                  {label}
                </Label>
                <Input
                  id={key}
                  value={colors[key]}
                  onChange={(e) => updateColor(key, e.target.value)}
                  placeholder="e.g., 0.65 0.24 220"
                  className="font-mono text-sm transition-all duration-200 focus:shadow-glow"
                />
                <p className="text-xs text-muted-foreground">{description}</p>
                <div
                  className="h-12 rounded-md border transition-all duration-200 hover:scale-105"
                  style={{ backgroundColor: `oklch(${colors[key]})` }}
                />
              </div>
            ))}
          </div>

          <div className="rounded-lg border bg-muted/50 p-4 space-y-2">
            <h4 className="text-sm font-semibold">OKLCH Format Guide</h4>
            <p className="text-xs text-muted-foreground">
              OKLCH colors use the format: <code className="font-mono bg-background px-1 py-0.5 rounded">L C H</code>
            </p>
            <ul className="text-xs text-muted-foreground space-y-1 ml-4 list-disc">
              <li><strong>L</strong> (Lightness): 0.0 to 1.0 (0 = black, 1 = white)</li>
              <li><strong>C</strong> (Chroma): 0.0 to 0.4 (saturation intensity)</li>
              <li><strong>H</strong> (Hue): 0 to 360 (color angle: 0=red, 120=green, 240=blue)</li>
            </ul>
            <p className="text-xs text-muted-foreground mt-2">
              Example: <code className="font-mono bg-background px-1 py-0.5 rounded">0.65 0.24 220</code> creates a vibrant cyan-blue
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
