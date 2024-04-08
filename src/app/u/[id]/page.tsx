import { Services } from "@/services";
import { redirect } from 'next/navigation'


export default async function Page({ params }: { params: { id: string } }) {
  const id = parseInt(params.id)

  if (!id) {
    return (
      <div>
        Something went wrong
      </div>
    )
  }

  const url = await Services.URLShortener.getURL(id)

  if (!url) {
    return (
      <div>
        Something went wrong
      </div>
    )
  }

  redirect(`${url.originalURL}`)
}
