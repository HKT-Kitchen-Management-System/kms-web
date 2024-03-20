'use client'
import { Order, Event, Customer } from "@prisma/client";
import { Page, Text, View, Document, Image } from '@react-pdf/renderer';
import { useStyles } from "./styles";
import { MenuWithItems } from "@/types";

export interface QuotePdfProps {
  order: Order
  event: Event
  customer: Customer
  menus: MenuWithItems[]
}

export function QuotePdf(props: QuotePdfProps) {
  const $styles = useStyles()
  if (typeof window === 'undefined') return null
  console.log(props)
  return (
    <Document style={$styles.document}>
      {
        props.menus.map((menu) => (
          <Page size="A4" style={$styles.page}>
            <View style={$styles.section}>
              <View style={$styles.sectionTitleContainer}>
                <Text style={$styles.menuTitle}>{menu.name.toUpperCase()} - ${menu.price.toFixed(2)} PP</Text>
              </View>
              <View>
                {
                  menu.items.map((meal) => (
                    <View style={$styles.mealContainer}>
                      <View style={$styles.mealTitleContainer}>
                        <Text style={$styles.title}>{meal.name.toUpperCase()}</Text>
                      </View>
                      <View style={$styles.mealDescriptionContainer}>
                        <Text style={$styles.body}>{meal.description}</Text>
                      </View>
                    </View>
                  ))
                }
              </View>
            </View>
          </Page>
        ))
      }
    </Document>
  )
}
