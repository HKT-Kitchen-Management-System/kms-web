'use client'
import { Order, Event, Customer } from "@prisma/client";
import { Page, Text, View } from '@react-pdf/renderer';
import { useStyles } from "./styles";
import { OrderWithMenuOptionsAndShifts } from "@/types";
import { useEffect, useState } from "react";
import React from 'react';

export interface MenuPdfProps {
  order: Order
  event: Event
  customer: Customer
  menu: OrderWithMenuOptionsAndShifts['menuOptions'][0]
}

export function MenuPdf(props: MenuPdfProps) {
  const $styles = useStyles()
  const [isClient, setIsClient] = useState<boolean>(false)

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
            props.menu.items.map((meal) => (
              <View key={meal.id + "mealContainer"} style={$styles.mealContainer}>
                <View key={meal.id + "mealTitleContainer"} style={$styles.mealTitleContainer}>
                  <Text key={meal.id + "title"} style={$styles.title}>{meal.name.toUpperCase()}</Text>
                </View>
                <View key={meal.id + "mealDescriptionContainer"} style={$styles.mealDescriptionContainer}>
                  <Text key={meal.id + "description"} style={$styles.body}>{meal.description}</Text>
                </View>
              </View>
            ))
          }
        </View>
      </View>
    </Page>
  )
}
