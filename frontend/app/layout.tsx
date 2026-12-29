import "./style.css";
import { bio } from "./data";
const title = bio.name + " — " + bio.role;
const description = bio.headline;
export const metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    type: "website",
    url: process.env.NEXT_PUBLIC_SITE_URL,
  },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: bio.name,
              jobTitle: bio.role,
            }),
          }}
        />
      </body>
    </html>
  );
}
