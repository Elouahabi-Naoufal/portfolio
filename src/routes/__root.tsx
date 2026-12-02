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
import {
  getNavigation,
  getProfile,
  getSettings,
  themeCss,
  themeInitScript,
} from "../lib/content";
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
  loader: async () => {
    const [profile, settings, navigation] = await Promise.all([
      getProfile(),
      getSettings(),
      getNavigation(),
    ]);
    return { profile, settings, navigation };
  },
  head: ({ loaderData }) => {
    const profile = loaderData?.profile;
    const settings = loaderData?.settings;
    if (!profile || !settings) return {};
    const title = settings.seoTitle;
    const description = settings.seoDescription;
    const image = settings.ogImage;

    const iconLinks = settings.favicon
      ? [
          { rel: "icon", href: settings.favicon },
          { rel: "apple-touch-icon", href: settings.favicon },
        ]
      : [];

    return {
      meta: [
        { charSet: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        { title },
        { name: "description", content: description },
        { name: "author", content: profile?.name ?? settings.siteName },
        { name: "theme-color", content: settings.light.bg },
        { name: "msapplication-TileColor", content: settings.light.primary },
        { name: "msapplication-config", content: "/browserconfig.xml" },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        ...(image
          ? [
              { property: "og:image", content: image },
              { name: "twitter:image", content: image },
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
        ...iconLinks,
      ],
      styles: [{ children: themeCss(settings) }],
      scripts: [{ children: themeInitScript(settings.themeDefault) }],
    };
  },
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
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
  const { profile, settings, navigation } = Route.useLoaderData();

  return (
    <QueryClientProvider client={queryClient}>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-foreground focus:px-4 focus:py-2 focus:text-background"
      >
        Skip to content
      </a>
      <Header profile={profile} settings={settings} nav={navigation} />
      <main id="main">
        <Outlet />
      </main>
      <Footer profile={profile} settings={settings} nav={navigation} />
    </QueryClientProvider>
  );
}
