import { authMiddleware } from "@clerk/nextjs";

export default authMiddleware({
  publicRoutes: ["/book", "/", "/verify", '/sign-in', '/sign-up'],
  ignoredRoutes: ["/((?!api|trpc))(_next.*|.+\.[\w]+$)", "/api/uploadthing",]
});

export const config = {
  matcher: ["/((?!.+\\.[\\w]+$|_next).*)", "/", "/(api|trpc)(.*)"],
};
