import type { Config } from 'tailwindcss'

export default <Partial<Config>>{
  content: [
    './app/**/*.{vue,js,ts}',
    './nuxt.config.ts'
  ],
  theme: {
    extend: {
      colors: {
        midnight: {
          DEFAULT: '#0A2240',
          deep: '#071A33',
          light: '#12305A'
        },
        ultramarine: {
          DEFAULT: '#1D39F5',
          dark: '#152CC7',
          soft: '#EEF1FF'
        },
        champagne: {
          DEFAULT: '#D4AF7A',
          muted: '#C9A96E',
          soft: '#F7F1E6'
        },
        ink: '#000000',
        muted: '#000000',
        line: '#E2DFD7',
        canvas: '#F4F3EF',
        surface: '#F4F3EF',
        whatsapp: '#25D366',
        ok: '#1F8F4E'
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', '"Segoe UI"', 'sans-serif'],
        serif: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', '"Segoe UI"', 'sans-serif'],
        sans: ['"Geist"', 'system-ui', '-apple-system', '"Segoe UI"', 'sans-serif']
      },
      boxShadow: {
        card: '0 1px 2px rgba(10, 34, 64, 0.06), 0 8px 24px rgba(10, 34, 64, 0.08)',
        elevated: '0 2px 6px rgba(10, 34, 64, 0.08), 0 24px 48px rgba(10, 34, 64, 0.16)'
      }
    }
  }
}
