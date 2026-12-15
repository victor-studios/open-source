import DefaultTheme from "vitepress/theme";
import type { Theme } from "vitepress";
import { h } from "vue";
import NetlifyBadge from "./components/NetlifyBadge.vue";
import ProjectCards from "./components/ProjectCards.vue";
import NotOnNpm from "./components/NotOnNpm.vue";
import "./custom.css";

export default {
  extends: DefaultTheme,
  Layout: () =>
    h(DefaultTheme.Layout, null, {
      "layout-bottom": () => h(NetlifyBadge),
    }),
  enhanceApp({ app }) {
    app.component("ProjectCards", ProjectCards);
    app.component("NotOnNpm", NotOnNpm);
  },
} satisfies Theme;
