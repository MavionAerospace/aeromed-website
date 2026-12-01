import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "AeroMed — Healthcare, beyond distance.",
  description:
    "A smarter approach to moving essential medical supplies through connected aerial logistics. A concept-stage initiative by Mavion Aerospace.",
    verification: {
    google: "google-site-verification" content="cW5-Bzx5IuPyYHRH5zHe6rXl4TQJ2j4-FSHHollCGzY",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main className="aeromed-main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
