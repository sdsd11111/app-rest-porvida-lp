import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
  weight: ["400", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "Pide, Sirve, Vuelve | Sistema para Restaurantes en 3 Clics",
  description:
    "Organiza tu restaurante en 3 clics: pedido, inventario y fidelización. Menú digital, comandas para cocina y clientes que vuelven. Sin mantenimiento.",
  keywords: [
    "sistema para restaurantes",
    "comandas de cocina digital",
    "software restaurante",
    "menú digital qr",
    "control de inventario restaurante",
    "fidelización de clientes restaurante",
    "activaqr",
    "pide sirve vuelve"
  ],
  authors: [{ name: "ActivaQR", url: "https://activaqr.com" }],
  creator: "ActivaQR",
  publisher: "ActivaQR",
  metadataBase: new URL("https://activaqr.com"),
  alternates: {
    canonical: "/sistema-para-restaurantes",
  },
  openGraph: {
    title: "Pide, Sirve, Vuelve | Sistema para Restaurantes en 3 Clics",
    description:
      "Organiza tu restaurante en 3 clics: pedido, inventario y fidelización. Menú digital, comandas para cocina y clientes que vuelven.",
    url: "https://activaqr.com/sistema-para-restaurantes",
    siteName: "ActivaQR - Pide, Sirve, Vuelve",
    images: [
      {
        url: "https://www.activaqr.com/images/ActivaQR_hero.webp",
        width: 1200,
        height: 630,
        alt: "Pide, Sirve, Vuelve - Sistema para Restaurantes",
      },
    ],
    locale: "es_EC",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pide, Sirve, Vuelve | Sistema para Restaurantes en 3 Clics",
    description:
      "Organiza tu restaurante en 3 clics: pedido, inventario y fidelización. Sin mantenimiento.",
    images: ["https://www.activaqr.com/images/ActivaQR_hero.webp"],
  },
  icons: {
    icon: "https://www.activaqr.com/favicon.ico",
    shortcut: "https://www.activaqr.com/favicon.ico",
    apple: "https://www.activaqr.com/images/logo.png",
  },
};

const softwareSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "name": "Pide, Sirve, Vuelve",
  "applicationCategory": "BusinessApplication",
  "operatingSystem": "Web",
  "description":
    "Sistema para restaurantes que organiza pedidos, comandas de cocina, inventario y fidelización de clientes en 3 clics.",
  "offers": {
    "@type": "Offer",
    "price": "600",
    "priceCurrency": "USD"
  },
  "brand": {
    "@type": "Brand",
    "name": "ActivaQR"
  }
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "¿Qué es Pide, Sirve, Vuelve?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Es un sistema para restaurantes que organiza el pedido, el inventario y la fidelización de clientes en 3 clics, sin necesitar capacitación larga ni mantenimiento técnico."
      }
    },
    {
      "@type": "Question",
      "name": "¿Cómo funciona el sistema de 3 clics?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Clic 1: el mesero registra el pedido. Clic 2: el sistema descuenta el inventario automáticamente según la receta del plato. Clic 3: se activa el proceso de fidelización con el cliente."
      }
    },
    {
      "@type": "Question",
      "name": "¿Cuánto cuesta el sistema?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "$600 por la instalación y el primer año completo. A partir del segundo año, la renovación es de $150 anuales."
      }
    },
    {
      "@type": "Question",
      "name": "¿Puedo pagar en cuotas?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Sí, el pago inicial de $600 se puede financiar hasta en 12 cuotas con tarjeta a través de Payphone."
      }
    },
    {
      "@type": "Question",
      "name": "¿Qué incluye la renovación de $150?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Hosting, dominio y mantenimiento del sistema. No pagas nada aparte durante ese año."
      }
    },
    {
      "@type": "Question",
      "name": "¿Hay algún cobro mensual?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. Solo hay dos pagos: el inicial (financiable) y la renovación anual."
      }
    },
    {
      "@type": "Question",
      "name": "¿Necesito capacitación para usarlo?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. Cualquier persona del restaurante lo usa con un clic, sin curva de aprendizaje larga."
      }
    },
    {
      "@type": "Question",
      "name": "¿Necesito personal técnico para mantenerlo?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No, el mantenimiento está incluido dentro del servicio."
      }
    },
    {
      "@type": "Question",
      "name": "¿Sirve para restaurantes pequeños o solo grandes cadenas?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Sirve para ambos: se adapta al número de mesas y platos del negocio."
      }
    },
    {
      "@type": "Question",
      "name": "¿Cómo ayuda a que los clientes vuelvan?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "El tercer clic está diseñado para cerrar la experiencia del cliente y generar que regrese, no solo que pague y se vaya."
      }
    },
    {
      "@type": "Question",
      "name": "¿Incluye menú digital y sitio web?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Sí, tu carta con fotos, precios y disponibilidad queda lista para que el cliente la vea desde su celular."
      }
    },
    {
      "@type": "Question",
      "name": "¿Cuánto tiempo toma implementarlo?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Depende de qué tan organizada tengas la información: desde 2 horas hasta 5 días si hay que levantar todo desde cero."
      }
    }
  ]
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${inter.variable} ${montserrat.variable} scroll-smooth`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      </head>
      <body className="bg-background text-foreground antialiased selection:bg-primary selection:text-white">
        {children}
      </body>
    </html>
  );
}
