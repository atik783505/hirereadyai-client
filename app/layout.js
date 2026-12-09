import './globals.css';
import { AuthProvider } from '../lib/auth';

export const metadata = {
  title: 'HireReady AI — CV Review, Job Match & Mock Interview',
  description: 'AI CV review, job match score and Bangla/English mock interview coach for Bangladeshi job seekers.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body><AuthProvider>{children}</AuthProvider></body>
    </html>
  );
}
