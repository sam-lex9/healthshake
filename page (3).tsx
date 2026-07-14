@import "tailwindcss";

:root {
  --background: #f6f7f9;
  --foreground: #16202a;
  --brand: #14a37c;
  --brand-dark: #0e8466;
}

@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-brand: var(--brand);
  --color-brand-dark: var(--brand-dark);
}

html,
body {
  background: var(--background);
  color: var(--foreground);
  font-family:
    system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
}

::-webkit-scrollbar {
  width: 10px;
  height: 10px;
}
::-webkit-scrollbar-thumb {
  background: #d6dadf;
  border-radius: 999px;
  border: 2px solid var(--background);
}
::-webkit-scrollbar-thumb:hover {
  background: #b9bfc6;
}
