import { useEffect, useMemo, type ReactNode } from 'react';
import { DgaProvider, NotificationToast } from '@dev-dga/react';
import { dirFor, type Locale } from '@/i18n/locale';
import { LocaleContext } from '@/i18n/locale-context';
import { ModeContext, setStoredMode, useStoredMode } from './mode';

export function Providers({ locale, children }: { locale: Locale; children: ReactNode }) {
  const mode = useStoredMode();
  const modeValue = useMemo(() => ({ mode, setMode: setStoredMode }), [mode]);

  useEffect(() => {
    const el = document.documentElement;
    el.dataset.theme = mode;
    el.style.colorScheme = mode;
  }, [mode]);

  return (
    <LocaleContext value={locale}>
      <ModeContext value={modeValue}>
        <DgaProvider dir={dirFor(locale)} locale={locale} mode={mode}>
          {children}
          <NotificationToast />
        </DgaProvider>
      </ModeContext>
    </LocaleContext>
  );
}
