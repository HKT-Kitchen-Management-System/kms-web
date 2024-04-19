'use client'
import { Text } from "@/components/atoms/text";
import { usePathname } from 'next/navigation';
import { useMemo } from "react";
import Link from "next/link";

const breadCrumbMap: Record<string, string> = {
  users: 'Users',
  orders: 'Orders',
  meals: 'Meals',
  mealArtists: 'Meal Artists',
  home: 'Home',
  menus: 'Menus',
  availabilities: 'Meal Artists Availabilities',
  events: 'Event Order Fulfillment',
  'my-orders': 'My Orders',
  availability: 'My Availability',
  'disabled-users': 'Disabled Users',
  'unregistered': 'Unregistered Users',
  'meal-artists': 'Meal Artists',
  'quote': 'Quote Preview',
}

function getBreadCrumbName(path: string, previousPath: string) {
  if (Object.keys(breadCrumbMap).includes(path)) {
    return breadCrumbMap[path]
  }

  if (previousPath === 'orders') {
    return `ORD_${path}`
  }

  if (previousPath === 'menus') {
    return `MENU_${path}`
  }

  return path
}

export function BreadCrumbs() {
  const pathname = usePathname()
  const crumbs = useMemo(() => {
    return pathname.split('/').slice(1)
  }, [pathname])
  return (
    <div className="flex gap-4 w-full">
      {
        crumbs.map((crumb, index) => (
          <div key={index} className="flex gap-4">
            {
              index !== crumbs.length - 1 &&
              <Link
                href={`/${crumbs.slice(0, index + 1).join('/')}`}
                className="hover:underline hover:text-white"
              >
                <Text variant="h6" text={getBreadCrumbName(crumb, crumbs[index - 1])} color={'snow'} />
              </Link>
            }
            {
              index === crumbs.length - 1 &&
              <Text variant="h6" text={getBreadCrumbName(crumb, crumbs[index - 1])} color={'snow'} />
            }
            {index !== crumbs.length - 1 && <Text variant="h6" text={'>'} color={'snow'} />}
          </div>
        ))
      }
    </div>
  )
}
