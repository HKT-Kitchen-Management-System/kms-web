'use client'
import { Text } from "@/components/atoms/text";
import { handlePageRespose } from "@/services/AuthService";


const messageMap = {
  UNAUTHORIZED: "You are not authorized to view this page",
  UNAUTHENTICATED: "You are not authenticated to view this page",
}

export function HandlePageError({ handlePageError }: { handlePageError: handlePageRespose }) {
  if (handlePageError.authorized && handlePageError.authenticated) {
    return null
  }
  return (
    <div className="transform -translate-x-1/2 -translate-y-1/2 absolute top-1/2 left-1/2">
      <div>
        <Text text={messageMap[!handlePageError.authenticated ? 'UNAUTHENTICATED' : 'UNAUTHORIZED']} variant="h1" />
      </div>
    </div>
  )
}
