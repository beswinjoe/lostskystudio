import "./globals.css";
export const metadata = {
  title: "LostSky Studio",
  description: "Independent game development studio",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
