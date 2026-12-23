/** @type {import('next').NextConfig} */
const nextConfig = {
  // app.inventagency.co está retirado como sitio público: cotizaba en dólares, cobraba la primera
  // llamada y decía cosas que ya no coinciden con www.inventagency.co. Las páginas públicas llevan
  // a la web; /login y los paneles siguen en pie para quien ya tenga cuenta.
  async redirects() {
    return ["/", "/book", "/quote", "/register"].map((source) => ({
      source,
      destination: "https://www.inventagency.co",
      permanent: true,
    }));
  },
  async headers() {
    return [{ source: "/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] }];
  },
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
