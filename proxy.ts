import { auth } from "@/lib/auth";

export default auth.middleware({
  loginUrl: "/sign-in",
  publicRoutes: ["/", "/section", "/story", "/about", "/saved", "/sign-in", "/sign-up", "/api"],
});

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|fonts/|img/|api/auth/).*)"],
};
