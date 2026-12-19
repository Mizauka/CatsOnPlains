import type { Theme } from 'vitepress'
import '@mizauka/valance-ui-vue/tokens.css'
import '@mizauka/valance-ui-vue/base.css'
import '@mizauka/valance-ui-vue/workbench.css'
import '@mizauka/valance-ui-vue/prose.css'
import '@mizauka/valance-ui-vue/style.css'
import './styles/tokens.css'
import Layout from './Layout.vue'

export default {
  Layout,
} satisfies Theme
