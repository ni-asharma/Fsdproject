import './globals.css';
export const metadata = {
  title: 'Cyberium',
  description: 'A simple Twitter-like text posting app',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-100 text-gray-900">{children}</body>
    </html>
  );
}
