const api = (process.env.API_URL || "http://localhost:5000").replace(/\/+$/, "");

/** Proxying /api keeps auth cookies first-party, so there are no CORS problems. */
export default {
  async rewrites() {
    return [{ source: "/api/:path*", destination: `${api}/api/:path*` }];
  },
};
