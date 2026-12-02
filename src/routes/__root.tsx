import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { Header, Footer } from "../components/SiteChrome";
import { getProfile } from "../lib/content";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  return (
    <section className="wrap flex min-h-[60vh] flex-col justify-center py-24">
      <p className="label">404 / Not found</p>
      <h1 className="display mt-4 text-6xl md:text-8xl">Nothing here.</h1>
      <p className="mt-4 max-w-md text-muted-foreground">
        The page you asked for does not exist, or it moved.
      </p>
      <div className="mt-8">
        <Link to="/" className="btn-solid">
          Back to work
        </Link>
      </div>
    </section>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <section className="wrap flex min-h-[60vh] flex-col justify-center py-24">
      <p className="label">500 / Error</p>
      <h1 className="display mt-4 text-6xl md:text-8xl">It broke.</h1>
      <p className="mt-4 max-w-md text-muted-foreground">
        Something failed while rendering this page. Try again, or head home.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => {
            router.invalidate();
            reset();
          }}
          className="btn-solid"
        >
          Try again
        </button>
        <a href="/" className="btn">
          Go home
        </a>
      </div>
    </section>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  loader: async () => ({ profile: await getProfile() }),
  head: ({ loaderData }) => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      {
        title: `${loaderData?.profile?.name ?? "Naoufal Elouahabi"} — ${loaderData?.profile?.title ?? "Data & AI engineer"}`,
      },
      {
        name: "description",
        content:
          loaderData?.profile?.heroIntro ??
          "Portfolio of Naoufal Elouahabi — Data Science & AI student at EMSI Tanger. Data pipelines, entity resolution and ML systems.",
      },
      { name: "author", content: loaderData?.profile?.name ?? "Naoufal Elouahabi" },
      { name: "theme-color", content: "#f4f1e9" },
      { name: "msapplication-TileColor", content: "#1b3559" },
      { name: "msapplication-config", content: "/browserconfig.xml" },
      ...(loaderData?.profile?.photo
        ? [
            { property: "og:image", content: loaderData.profile.photo },
            { name: "twitter:image", content: loaderData.profile.photo },
          ]
        : []),
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,300..600;1,6..72,300..500&family=Inter+Tight:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap",
      },
      { rel: "icon", href: "/favicon.ico", sizes: "any" },
      { rel: "icon", href: "/favicon-96x96.png", type: "image/png", sizes: "96x96" },
      { rel: "icon", href: "/favicon-192x192.png", type: "image/png", sizes: "192x192" },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png", sizes: "180x180" },
      { rel: "manifest", href: "/site.webmanifest" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){try{var t=localStorage.getItem('theme');if(t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches)){document.documentElement.classList.add('dark');}}catch(e){}})();",
          }}
        />
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const { profile } = Route.useLoaderData();

  return (
    <QueryClientProvider client={queryClient}>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-foreground focus:px-4 focus:py-2 focus:text-background"
      >
        Skip to content
      </a>
      <Header profile={profile} />
      <main id="main">
        <Outlet />
      </main>
      <Footer profile={profile} />
    </QueryClientProvider>
  );
}
