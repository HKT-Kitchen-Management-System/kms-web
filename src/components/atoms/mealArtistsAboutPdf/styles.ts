import { colors } from "@/theme";
import { Font, StyleSheet } from "@react-pdf/renderer";
Font.register({ family: 'Roboto', src: 'http://fonts.gstatic.com/s/roboto/v16/zN7GBFwfMP4uA6AR0HCoLQ.ttf', fontWeight: 'heavy' })
export function useStyles() {
  const IMAGE_SIZE = 150;
  const IMAGE_CONTAINER_SIZE = IMAGE_SIZE + 10;
  return StyleSheet.create({
    mealArtistInfo: {
      height: '100%',
      width: '100%',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
    },
    mainContent: {
      width: '100%',
      paddingHorizontal: 50,
      marginTop: 50,
    },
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
      display: 'flex',
      fkexDirection: 'row',
    },
    mealArtistContainer: {
      justifyContent: 'space-between',
      width: '100%',
      display: 'flex',
      flexDirection: 'row',
    },
    page: {
      width: '100%',
      margin: 20,
      padding: 20,
    },
    section: {
      margin: 10,
      padding: 10,
      flexGrow: 1
    },
    imageContainer: {
      width: IMAGE_CONTAINER_SIZE,
      height: IMAGE_CONTAINER_SIZE,
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: '100%',
      backgroundColor: colors.teal,
      flexShrink: 0,
      overflow: 'hidden',
    },
    specialtyContainer: {
      width: '100%',
      flexWrap: 'wrap',
      maxWidth: 250,
    },
    subtitle: {
      fontSize: 30,
      fontWeight: 'bold',
    },
    image: {
      flexShrink: 0,
      width: IMAGE_SIZE,
      borderRadius: '100%',
    },
    mealDescriptionContainer: {},
    menuTitleLight: {
      color: colors.teal,
      fontSize: 50,
      fontWeight: 'heavy',
      family: 'Roboto'
    },
    menuTitleDark: {
      color: colors.dark,
      fontSize: 50,
      fontWeight: 'heavy',
      family: 'Roboto'
    },
    body: {
      fontSize: 20,
      fontStyle: 'italic',
      fontWeight: 'thin',
    }
  })
}

