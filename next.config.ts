import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // A capa pode ser baixada por outros sites (ex.: painel da Kiwify ao subir a imagem do produto).
  async headers() {
    return [{ source: "/capa.png", headers: [{ key: "Access-Control-Allow-Origin", value: "*" }] }];
  },
};

export default nextConfig;
