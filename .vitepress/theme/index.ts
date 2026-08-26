import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import './custom.css'

// Extend the default VitePress theme with the ngchain "onchain terminal"
// palette (see custom.css). No component overrides — the default docs layout
// is the right shell for a specification.
export default {
  extends: DefaultTheme,
} satisfies Theme
