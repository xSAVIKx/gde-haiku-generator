'use client';

import {
  useEffect,
  useState,
  useRef,
  type ComponentProps,
  useActionState,
} from 'react';
import { useFormStatus } from 'react-dom';
import { Lightbulb, Users, Ticket, WandSparkles } from 'lucide-react';

import { createHaikuAction } from '@/app/actions';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '@/components/ui/skeleton';

const GoogleIcon = (props: ComponentProps<'svg'>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    {...props}
  >
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" />
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
  </svg>
);

type Theme = 'GDE' | 'GDG' | 'DevFest' | 'Google';

const themes: {
  name: Theme;
  icon: React.ReactNode;
  description: string;
}[] = [
  {
    name: 'Google',
    icon: <GoogleIcon className="size-6" />,
    description: 'Innovating for a better future, one search at a time.',
  },
  {
    name: 'GDE',
    icon: <Lightbulb className="size-6" />,
    description: 'Experts passionate about sharing knowledge and experience.',
  },
  {
    name: 'GDG',
    icon: <Users className="size-6" />,
    description: 'Community-run developer groups for learning and connection.',
  },
  {
    name: 'DevFest',
    icon: <Ticket className="size-6" />,
    description: 'Global tech conferences by local developer communities.',
  },
];

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button
      type="submit"
      disabled={pending}
      className="w-full transition-all"
      size="lg"
    >
      {pending ? (
        <>
          <WandSparkles className="mr-2 animate-spin" />
          Generating...
        </>
      ) : (
        <>
          <WandSparkles className="mr-2" />
          Generate Haiku
        </>
      )}
    </Button>
  );
}

const initialState = {
  haiku: null,
  error: null,
};

export default function Home() {
  const [formState, formAction] = useActionState(createHaikuAction, initialState);
  const [history, setHistory] = useState<string[]>([]);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);
  
  const [isClient, setIsClient] = useState(false);
  const [displayHaiku, setDisplayHaiku] = useState<string | null>(null);
  const [haikuKey, setHaikuKey] = useState(0);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (formState.error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: formState.error,
      });
    }
    if (formState.haiku) {
      if (!history.includes(formState.haiku)) {
        setHistory((prev) => [formState.haiku!, ...prev]);
      }
      setDisplayHaiku(formState.haiku);
      setHaikuKey((prev) => prev + 1);
      formRef.current?.reset();
    }
  }, [formState, toast, history]);

  return (
    <main className="container mx-auto px-4 py-8 md:py-16">
      <div className="max-w-2xl mx-auto">
        <header className="text-center mb-12">
          <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tight text-primary">
            GDE Haiku Generator
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Crafting 5-7-5 poetry with a touch of Google magic. Select a theme
            and let AI create a unique haiku for you.
          </p>
        </header>

        <Card className="mb-8 shadow-lg overflow-hidden">
          <CardHeader>
            <CardTitle>Create a New Haiku</CardTitle>
            <CardDescription>Choose your inspiration.</CardDescription>
          </CardHeader>
          <CardContent>
            <form action={formAction} ref={formRef} className="space-y-6">
              <RadioGroup
                name="theme"
                className="grid grid-cols-1 sm:grid-cols-2 gap-4"
              >
                {themes.map((theme) => (
                  <Label
                    key={theme.name}
                    htmlFor={theme.name}
                    className="flex flex-col items-center justify-center rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground has-[:checked]:border-primary has-[:checked]:bg-primary/5 cursor-pointer transition-colors"
                  >
                    <RadioGroupItem
                      value={theme.name}
                      id={theme.name}
                      className="sr-only"
                    />
                    <div className="mb-3 rounded-full border p-3 text-primary group-has-[:checked]:bg-primary group-has-[:checked]:text-primary-foreground">
                      {theme.icon}
                    </div>
                    <span className="mb-1 font-bold">{theme.name}</span>
                    <span className="text-center text-sm text-muted-foreground">
                      {theme.description}
                    </span>
                  </Label>
                ))}
              </RadioGroup>
              <SubmitButton />
            </form>
          </CardContent>
        </Card>

        <section>
          <h2 className="text-2xl font-bold font-headline mb-4">
            Generated Haiku
          </h2>
          <Card className="min-h-[160px] flex items-center justify-center animate-fade-in shadow-md">
            <CardContent className="p-6 w-full">
              {formState.haiku && isClient && displayHaiku === formState.haiku ? (
                <div
                  key={haikuKey}
                  className="animate-in fade-in-0 duration-1000"
                >
                  <blockquote className="text-center text-xl md:text-2xl font-serif italic text-foreground">
                    {displayHaiku.split('\n').map((line, index) => (
                      <p key={index}>{line}</p>
                    ))}
                  </blockquote>
                </div>
              ) : (
                <p className="text-center text-muted-foreground">
                  Your generated haiku will appear here.
                </p>
              )}
            </CardContent>
          </Card>
        </section>

        {history.length > 0 && (
          <section className="mt-12">
            <h2 className="text-2xl font-bold font-headline mb-4">
              Your Haiku History
            </h2>
            <div className="space-y-4">
              {history.map((haiku, index) => (
                <Card key={index} className="bg-card/80">
                  <CardContent className="p-4">
                    <blockquote className="text-muted-foreground italic">
                      {haiku.split('\n').map((line, i) => (
                        <p key={i}>{line}</p>
                      ))}
                    </blockquote>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
