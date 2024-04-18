import { authMiddleware } from "@clerk/nextjs";

export default authMiddleware({
  ignoredRoutes: ["/((?!api|trpc))(_next.*|.+\.[\w]+$)", "/api/uploadthing", "/api/send", "/api/check-meal-artist-availability-responses"],
  publicRoutes: ["/book", "/", "/verify", '/sign-in', '/sign-up', '/u/(.*)'],

});

export const config = {
  matcher: ["/((?!.+\\.[\\w]+$|_next).*)", "/", "/(api|trpc)(.*)"],
};
