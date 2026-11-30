import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Badson Tattoo — Realismo y Blackwork | Est. 2019',
  description:
    'Estudio de tatuajes especializado en Realismo Negro y Gris, Blackwork y mangas completas. Agenda tu cita con Badson, artista verificado.',
  keywords: 'tatuajes, realismo, blackwork, manga completa, estudio tatuajes, badson tattoo',
  openGraph: {
    title: 'Badson Tattoo — Ink Your Soul',
    description: 'Arte permanente en la piel. Especialista en Realismo y Blackwork.',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body className="bg-zinc-950 text-white font-inter antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
        {/* Tawk.to Chat Widget — reemplaza tu property ID aquí */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              var Tawk_API=Tawk_API||{}, Tawk_LoadStart=new Date();
              (function(){
                var s1=document.createElement("script"),s0=document.getElementsByTagName("script")[0];
                s1.async=true;
                s1.src='https://embed.tawk.to/TU_PROPERTY_ID/default';
                s1.charset='UTF-8';
                s1.setAttribute('crossorigin','*');
                s0.parentNode.insertBefore(s1,s0);
              })();
            `,
          }}
        />
      </body>
    </html>
  );
}
