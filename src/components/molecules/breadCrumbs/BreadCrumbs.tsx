'use client'
import { Text } from "@/components/atoms/text";
import { usePathname } from 'next/navigation';
import { useMemo } from "react";
import Link from "next/link";

export function BreadCrumbs() {
  const pathname = usePathname()
  const crumbs = useMemo(() => {
    return pathname.split('/').slice(1)
  }, [pathname])

  console.log('crumbs', crumbs)
  console.log('pathname', pathname)
  return (
    <div className="flex gap-4">
      {
        crumbs.map((crumb, index) => (
          <div key={index} className="flex w-full gap-4">
            {
              index !== crumbs.length - 1 &&
              <Link
                href={`/${crumbs.slice(0, index + 1).join('/')}`}
                className="hover:underline hover:text-white"
              >
                <Text variant="h6" text={crumb} color={'snow'} />
              </Link>
            }
            {
              index === crumbs.length - 1 &&
              <Text variant="h6" text={crumb} color={'snow'} />
            }
            {index !== crumbs.length - 1 && <Text variant="h6" text={'>'} color={'snow'} />}
          </div>
        ))
      }
    </div>
  )
}
