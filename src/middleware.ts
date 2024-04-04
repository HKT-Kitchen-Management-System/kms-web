import { authMiddleware } from "@clerk/nextjs";

export default authMiddleware({
  publicRoutes: ["/book", "/", "/verify"],
  ignoredRoutes: ["/((?!api|trpc))(_next.*|.+\.[\w]+$)", "/api/uploadthing", "/api/send"]
});

export const config = {
  matcher: ["/((?!.+\\.[\\w]+$|_next).*)", "/", "/(api|trpc)(.*)"],
};
