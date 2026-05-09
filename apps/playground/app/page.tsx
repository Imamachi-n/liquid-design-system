"use client";

import { useEffect, useState } from "react";
import { Moon, Plus, Sun, Trash2 } from "lucide-react";

import { Button } from "@liquid/ui";

export default function Home() {
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  return (
    <main className="mx-auto flex max-w-4xl flex-col gap-12 px-6 py-16">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Liquid Playground</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            @liquid/ui の検証用 Next.js 15 アプリ
          </p>
        </div>
        <Button
          variant="outline"
          size="icon"
          aria-label={theme === "light" ? "ダークモードに切替" : "ライトモードに切替"}
          onClick={() => setTheme((t) => (t === "light" ? "dark" : "light"))}
        >
          {theme === "light" ? <Moon /> : <Sun />}
        </Button>
      </header>

      <section className="flex flex-col gap-6">
        <h2 className="text-xl font-semibold">Button — All variants</h2>
        <div className="grid gap-3">
          {(["default", "secondary", "outline", "ghost", "link", "destructive"] as const).map(
            (variant) => (
              <div key={variant} className="flex items-center gap-3">
                <code className="w-28 text-xs text-muted-foreground">{variant}</code>
                <Button variant={variant}>Button</Button>
                <Button variant={variant} size="sm">
                  Small
                </Button>
                <Button variant={variant} size="lg">
                  Large
                </Button>
                <Button variant={variant} disabled>
                  Disabled
                </Button>
              </div>
            ),
          )}
        </div>
      </section>

      <section className="flex flex-col gap-6">
        <h2 className="text-xl font-semibold">Button with icons</h2>
        <div className="flex items-center gap-3">
          <Button>
            <Plus />
            Add item
          </Button>
          <Button variant="outline" size="icon" aria-label="Delete">
            <Trash2 />
          </Button>
        </div>
      </section>
    </main>
  );
}
