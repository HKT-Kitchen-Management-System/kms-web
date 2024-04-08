'use client'
import { Text } from "@/components/atoms/text";
import { handlePageRespose } from "@/services/AuthService";


const messageMap = {
  UNAUTHORIZED: "You are not authorized to view this page",
  UNAUTHENTICATED: "You are not authenticated to view this page",
  DATA_ERROR: "Could not connect, please try again later"
}

export function HandlePageError({ handlePageError, dataError }: { handlePageError: handlePageRespose, dataError?: boolean }) {
  if (handlePageError.authorized && handlePageError.authenticated) {
    return null
  }
  return (
    <div className="transform -translate-x-1/2 -translate-y-1/2 absolute top-1/2 left-1/2">
      <div>
        <Text text={messageMap[!handlePageError.authenticated ? 'UNAUTHENTICATED' : !handlePageError.authorized ? 'UNAUTHORIZED' : 'DATA_ERROR']} variant="h5" color={'snow'} />
      </div>
    </div>
  )
}
