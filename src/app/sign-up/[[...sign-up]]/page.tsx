import { SignUp } from "@clerk/nextjs";

export default async function Page() {
  return (
    <div className="w-screen h-screen flex justify-center items-center">
      <SignUp afterSignUpUrl={'/sign-up/success'} />
    </div>
  )
}
