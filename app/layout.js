import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "AeroMed — Healthcare, beyond distance.",
  description:
    "A smarter approach to moving essential medical supplies through connected aerial logistics. A concept-stage initiative by Mavion Aerospace.",
    verification: {
    google: "2hQnqPLMtLJMbsDuEtlafiBst_EBVP5lBkYjp4t5TL4",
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
