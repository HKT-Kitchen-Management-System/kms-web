'use client'
import { MenuWithItems } from "@/types";
import { Customer, Event, Order } from "@prisma/client";
import { Page, Text, View } from '@react-pdf/renderer';
import React, { useEffect, useMemo, useState } from 'react';
import { useStyles } from "./styles";

export interface MenuPdfProps {
  order: Order
  event: Event | null
  customer?: Customer
  menu: MenuWithItems
  menuItems: MenuWithItems['items']
}

export function MenuPdf(props: MenuPdfProps) {
  const $styles = useStyles()
  const [isClient, setIsClient] = useState<boolean>(false)
  const items = useMemo(() => {
    const items: any = []
    for (let i = 0; i < props.menuItems.length; i++) {
      if (items.find((item: any) => item.key === props.menuItems[i].id)) continue
      const meal = props.menuItems[i]
      items.push(
        <View key={meal.id + "mealContainer"} style={$styles.mealContainer}>
          <View key={meal.id + "mealTitleContainer"} style={$styles.mealTitleContainer}>
            <Text key={meal.id + "title"} style={$styles.title}>{meal.name.toUpperCase()}</Text>
          </View>
          <View key={meal.id + "mealDescriptionContainer"} style={$styles.mealDescriptionContainer}>
            <Text key={meal.id + "description"} style={$styles.body}>{meal.description}</Text>
          </View>
        </View>
      )
    }
    return items
  }, [props.menuItems, $styles.body, $styles.mealContainer, $styles.mealDescriptionContainer, $styles.mealTitleContainer, $styles.title])

  useEffect(() => {
    setIsClient(true)
  }, [])

  if (!isClient) return null
  return (
    <Page size="A4" style={$styles.page}>
      <View style={$styles.section}>
        <View style={$styles.sectionTitleContainer}>
          <Text style={$styles.menuTitle}>{props.menu.name.toUpperCase()} - ${props.menu.price.toFixed(2)} PP</Text>
        </View>
        <View>
          {
            items.map((item: any, index: number) => (
              <React.Fragment key={index}>
                {item}
              </React.Fragment>
            ))
          }
        </View>
      </View>
    </Page>
  )
}
