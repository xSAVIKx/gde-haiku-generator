'use client';

import {
  useEffect,
  useState,
  useRef,
  type ComponentProps,
  useActionState,
} from 'react';
import { useFormStatus } from 'react-dom';
import { Lightbulb, Users, Ticket, WandSparkles, Copy, Share2, Trash2 } from 'lucide-react';

import { createHaikuAction } from '@/app/actions';
import { AppLogo } from '@/components/app-logo';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { useToast } from '@/hooks/use-toast';
import { historyService } from '@/services/history';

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
    icon: <GoogleIcon className="size-5" />,
    description: 'Innovating for a better future, one search at a time.',
  },
  {
    name: 'GDE',
    icon: <Lightbulb className="size-5" />,
    description: 'Experts passionate about sharing knowledge and experience.',
  },
  {
    name: 'GDG',
    icon: <Users className="size-5" />,
    description: 'Community-run developer groups for learning and connection.',
  },
  {
    name: 'DevFest',
    icon: <Ticket className="size-5" />,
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
  
  const [displayHaiku, setDisplayHaiku] = useState<string | null>(null);
  const [haikuKey, setHaikuKey] = useState(0);
  const [canShare, setCanShare] = useState(false);
  const [defaultTheme, setDefaultTheme] = useState<Theme>('Google');

  useEffect(() => {
    setHistory(historyService.getHistory());
    setCanShare(!!navigator.share);
    // Set a random default theme on mount
    const randomTheme = themes[Math.floor(Math.random() * themes.length)].name;
    setDefaultTheme(randomTheme);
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
      const newHistory = historyService.addHaikuToHistory(formState.haiku);
      setHistory(newHistory);
      setDisplayHaiku(formState.haiku);
      setHaikuKey((prev) => prev + 1);
      formRef.current?.reset();
    }
  }, [formState, toast]);

  const handleCopy = (haiku: string) => {
    if (!haiku) return;
    navigator.clipboard.writeText(haiku);
    toast({
      title: 'Copied to clipboard!',
      description: 'You can now paste the haiku anywhere.',
    });
  };

  const handleShare = async (haiku: string) => {
    if (!haiku) return;
    if (!navigator.share) {
        toast({
            variant: 'destructive',
            title: 'Sharing not supported',
            description: 'Your browser does not support the Web Share API.',
        });
        return;
    }
    try {
      await navigator.share({
        title: 'Haiku by GDE Generator',
        text: haiku,
      });
    } catch (error) {
      // The user likely cancelled the share action, so we don't need to show an error.
    }
  };

  const handleRemoveHistory = (haiku: string) => {
    const newHistory = historyService.removeHaikuFromHistory(haiku);
    setHistory(newHistory);
    toast({
      title: 'Haiku removed from history.',
    });
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLFormElement>) => {
    if (event.key === 'Enter') {
      // We don't want to insert a newline, so we prevent the default behavior.
      if (!event.shiftKey && !event.ctrlKey && !event.altKey && !event.metaKey) {
        event.preventDefault();
        // The submit button is the only submittable element in the form,
        // so we can look for it and click it.
        const submitButton = (event.currentTarget as HTMLFormElement).querySelector<HTMLButtonElement>('button[type="submit"]');
        submitButton?.click();
      }
    }
  };

  return (
    <main className="container mx-auto px-4 py-8">
      <div className="max-w-md mx-auto">
        <header className="text-center mb-8 flex flex-col items-center gap-2">
          <div className="flex items-center justify-center gap-3">
            <AppLogo className="size-10 text-primary" />
            <h1 className="font-headline text-3xl md:text-4xl font-bold tracking-tight text-primary">
              GDE Haiku Generator
            </h1>
          </div>
          <p className="mt-2 text-md text-muted-foreground">
            Select a theme and let AI craft a 5-7-5 poem for you.
          </p>
        </header>

        <section className="mb-6">
          <Card className="min-h-[160px] flex flex-col justify-between animate-fade-in shadow-md">
            <CardContent className="p-6 w-full flex-grow flex items-center justify-center">
              {displayHaiku ? (
                <div
                  key={haikuKey}
                  className="animate-in fade-in-0 duration-1000"
                >
                  <blockquote className="text-center text-lg md:text-xl font-serif italic text-foreground">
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
            {displayHaiku && (
              <CardFooter className="p-2 border-t justify-end gap-2">
                <Button variant="ghost" size="icon" onClick={() => handleCopy(displayHaiku)} title="Copy haiku">
                  <Copy className="size-4" />
                </Button>
                {canShare && (
                  <Button variant="ghost" size="icon" onClick={() => handleShare(displayHaiku)} title="Share haiku">
                    <Share2 className="size-4" />
                  </Button>
                )}
              </CardFooter>
            )}
          </Card>
        </section>

        <Card className="shadow-lg overflow-hidden">
          <CardHeader className="p-4">
            <CardTitle className="text-xl">Create a New Haiku</CardTitle>
            <CardDescription>Choose your inspiration.</CardDescription>
          </CardHeader>
          <CardContent className="p-4 pt-0">
            <form action={formAction} ref={formRef} className="space-y-4" onKeyDown={handleKeyDown}>
              <RadioGroup
                name="theme"
                defaultValue={defaultTheme}
                className="grid grid-cols-2 gap-2"
              >
                {themes.map((theme) => (
                  <Label
                    key={theme.name}
                    htmlFor={theme.name}
                    className="flex flex-col items-center justify-center rounded-md border-2 border-muted bg-popover p-3 hover:bg-accent hover:text-accent-foreground has-[:checked]:border-primary has-[:checked]:bg-primary/5 cursor-pointer transition-colors"
                  >
                    <RadioGroupItem
                      value={theme.name}
                      id={theme.name}
                      className="sr-only"
                    />
                    <div className="mb-2 rounded-full border p-2 text-primary group-has-[:checked]:bg-primary group-has-[:checked]:text-primary-foreground">
                      {theme.icon}
                    </div>
                    <span className="mb-1 font-bold text-sm">{theme.name}</span>
                  </Label>
                ))}
              </RadioGroup>
              <SubmitButton />
            </form>
          </CardContent>
        </Card>

        <section className="mt-8">
          <h2 className="text-xl font-bold font-headline mb-3">
            Your Haiku History
          </h2>
          <div className="space-y-3">
            {history.length > 0 ? (
              history.map((haiku, index) => (
                <Card key={index} className="bg-card/80 flex flex-col">
                  <CardContent className="p-4 flex-grow">
                    <blockquote className="text-muted-foreground italic text-sm">
                      {haiku.split('\n').map((line, i) => (
                        <p key={i}>{line}</p>
                      ))}
                    </blockquote>
                  </CardContent>
                  <CardFooter className="p-2 border-t justify-end gap-1">
                     <Button variant="ghost" size="icon" onClick={() => handleCopy(haiku)} title="Copy haiku">
                       <Copy className="size-4" />
                     </Button>
                     {canShare && (
                       <Button variant="ghost" size="icon" onClick={() => handleShare(haiku)} title="Share haiku">
                         <Share2 className="size-4" />
                       </Button>
                     )}
                     <Button variant="ghost" size="icon" onClick={() => handleRemoveHistory(haiku)} title="Remove from history">
                       <Trash2 className="size-4" />
                     </Button>
                  </CardFooter>
                </Card>
              ))
            ) : (
              <p className="text-sm text-muted-foreground italic text-center">Your haiku history is empty.</p>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
