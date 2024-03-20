import { colors } from "@/theme";
import { StyleSheet } from "@react-pdf/renderer";

export function useStyles() {
  return StyleSheet.create({
    document: {
    },
    coverImage: {
      height: '100%',
      objectFit: 'cover',
      position: 'absolute',
      top: 0,
      left: 0,
      bottom: 0,
      right: 0,
      width: '100%',
      zIndex: -1

    },
    titleContainer: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      zIndex: 10,
      width: '90%',
    },
    page: {
      flexDirection: 'row',
    },
    section: {
      margin: 10,
      padding: 10,
      flexGrow: 1
    },
    sectionTitleContainer: {
      marginBottom: 10,
    },
    mealContainer: {
      marginTop: 30,
    },
    mealTitleContainer: {
    },
    mealDescriptionContainer: {},
    menuTitle: {
      color: colors.teal,
      fontSize: 32,
      marginTop: 20,
    },
    title: {
      color: colors.teal,
      letterSpacing: 4,
      fontSize: 20,
    },
    body: {
      fontSize: 12,
      fontStyle: 'italic',
      fontWeight: 'thin',
    }
  })
}

