'use client'
import { User } from "@prisma/client";
import { Page, Text, View, Image } from '@react-pdf/renderer';
import React, { useMemo } from 'react';
import { useStyles } from "./styles";

export interface MealArtistsAboutPdfProps {
  users: User[]
}

const USERS_PER_PAGE = 3
export function MealArtistsAboutPdf(props: MealArtistsAboutPdfProps) {
  const $styles = useStyles()
  const usersGroupedBy4 = useMemo(() => {
    const groupedUsers: User[][] = []
    for (let i = 0; i < props.users.length; i += USERS_PER_PAGE) {
      // remove duplicates
      groupedUsers.push(props.users.slice(i, i + USERS_PER_PAGE))
    }
    return groupedUsers
  }, [props.users])
  return (
    <>
      {
        usersGroupedBy4.map((group: User[], index: number) => <AboutPage key={index} users={group} index={index} />)
      }
    </>
  )

  function AboutPage({ users, index }: { users: User[], index: number }) {

    return (
      <Page size="A4" style={$styles.page}>
        <View>
          {
            index === 0 && <Title />
          }
        </View>
        <View style={$styles.mainContent}>
          {
            users.map((user, index) => (<MealArtist key={index} user={user} index={index} />))
          }
        </View>
      </Page>
    )
  }

  function Title() {
    return (
      <>
        <View style={{ display: 'flex', flexDirection: 'row', gap: 10 }}>
          <Text style={$styles.menuTitleLight}>The</Text>
          <Text style={$styles.menuTitleDark}>meal artists</Text>
          <Text style={$styles.menuTitleLight}>that</Text>
        </View>
        <View>
          <Text style={$styles.menuTitleLight}>created your menu</Text>
        </View>
      </>
    )
  }

  function MealArtist({ user, index }: { user: User, index: number }) {
    return (
      <View style={$styles.mealArtistContainer}>
        {index % 2 === 0 && <MealArtistInfo user={user} />}
        <View style={$styles.imageContainer}>
          <Image style={$styles.image} source={`${user.picture}`} />
        </View>
        {index % 2 !== 0 && <MealArtistInfo user={user} />}
      </View>
    )
  }

  function MealArtistInfo({ user }: { user: User }) {
    return (
      <View style={$styles.mealArtistInfo}>
        <Text style={$styles.subtitle}>{user.firstName}</Text>
        <View style={$styles.specialtyContainer}>
          <Text wrap={true} style={$styles.body}>Specialty: {user.specialty}</Text>
        </View>
      </View>
    )
  }
}
