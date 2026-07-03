import { MantineProvider, createTheme } from '@mantine/core'
import { RouterProvider } from '@tanstack/react-router'
import { SWRConfig } from 'swr'
import { router } from './router'

const theme = createTheme({
  primaryColor: 'blue',
  defaultRadius: 'md',
  fontFamily: "Inter, 'Segoe UI', Roboto, sans-serif",
  colors: {
    blue: [
      '#eef6ff',
      '#dcecff',
      '#bddcff',
      '#9ac9fb',
      '#74b5f5',
      '#56a5f0',
      '#429aee',
      '#2f86d4',
      '#1f76be',
      '#0b659f',
    ],
  },
  headings: {
    fontFamily: "Inter, 'Segoe UI', Roboto, sans-serif",
  },
  components: {
    Paper: {
      defaultProps: {
        radius: 'md',
      },
    },
    Button: {
      defaultProps: {
        radius: 'md',
      },
    },
  },
})

export function AppProviders() {
  return (
    <MantineProvider theme={theme}>
      <SWRConfig
        value={{
          revalidateOnFocus: false,
          revalidateIfStale: false,
        }}
      >
        <RouterProvider router={router} />
      </SWRConfig>
    </MantineProvider>
  )
}
