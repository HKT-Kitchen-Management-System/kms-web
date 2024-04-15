import { colors } from "@/theme"

export function useStyles() {
  return {
    titleContainer: {},
    selectedMenuTableHead: {
      headCells: {
        style: {
          fontWeight: 'bold',
          backgroundColor: colors.teal,
          fontSize: '20px',
        }
      }
    },
    availableMenuTableHead: {
      headCells: {
        style: {
          fontWeight: 'bold',
          backgroundColor: colors.neutralGrey[200],
          fontSize: '20px',
        }
      }
    }
  }
}
