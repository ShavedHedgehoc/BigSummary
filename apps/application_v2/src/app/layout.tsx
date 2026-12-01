import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { Inter } from 'next/font/google';
import { AppProvider } from './_providers/app-provider';
import { cn } from '@/shared/lib';
import './styles/globals.css';

export const metadata: Metadata = {
  title: 'Summary 2.0',
  description: 'Summary application',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  viewportFit: 'cover',
};

const inter = Inter({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-sans',
});

const geistMono = localFont({
  src: './fonts/GeistMono[wght].woff2',
  variable: '--font-mono',
  weight: '100 900',
  display: 'swap',
  preload: false,
});

// export default function RootLayout({ children }: { children: React.ReactNode }) {
//   return (
//     <html lang="ru" className={cn(geistMono.variable, inter.variable)} suppressHydrationWarning>
//       <body
//         className={cn(
//           inter.className,
//           'bg-background text-foreground font-sans antialiased',
//           'min-h-svh h-svh w-screen overflow-hidden flex flex-col',
//         )}
//       >
//         <AppProvider>{children}</AppProvider>
//       </body>
//     </html>
//   );
// }
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="ru"
      className={cn(geistMono.variable, inter.variable, 'h-full overflow-hidden')}
      suppressHydrationWarning
    >
      <body
        className={cn(
          inter.className,
          'bg-background text-foreground font-sans antialiased',
          'fixed inset-0 w-full overflow-hidden flex flex-col min-h-0',
          'pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)] pl-[env(safe-area-inset-left)] pr-[env(safe-area-inset-right)]',
        )}
      >
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}
