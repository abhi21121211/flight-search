import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Flight Search - Find Your Best Deal',
  description: 'Search and compare flights easily',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50">
        <div className="min-h-screen">
          {children}
        </div>
        <footer className="bg-gray-800 text-gray-300 text-center py-4 mt-12">
          <p>&copy; 2026 Flight Search. All rights reserved.</p>
        </footer>
      </body>
    </html>
  );
}
