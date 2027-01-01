import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { createStaticHandler, createStaticRouter, StaticRouterProvider } from 'react-router';
import { routes } from '@/app/routes';

export { PAGES } from '@/app/page-meta';

const handler = createStaticHandler(routes);

export async function render(url: string): Promise<string> {
  const context = await handler.query(new Request(url));
  if (context instanceof Response) throw new Error(`${url} redirects and can't be prerendered`);
  return renderToString(
    <StrictMode>
      <StaticRouterProvider
        router={createStaticRouter(handler.dataRoutes, context)}
        context={context}
        hydrate={false}
      />
    </StrictMode>,
  );
}
