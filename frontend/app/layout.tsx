import './globals.css';

export const metadata = {
  title: 'Vinted Pulse',
  description: 'Dashboard d’achat-revente Vinted'
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
