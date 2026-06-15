import { createRouter, createWebHashHistory } from "vue-router";
import Login from "@/components/Login.vue";
import Frame from "@/components/Frame.vue";
import ParseResume from "@/components/ParseResume.vue";
import Candidates from "@/components/Candidates.vue";
import Positions from "@/components/Positions.vue";
import Staff from "@/components/Staff.vue";

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [
    { path: "/login", name: "login", component: Login },
    {
      path: "/",
      name: "frame",
      component: Frame,
      children: [
        {
          path: "parse_resume",
          name: "parse_resume",
          component: ParseResume,
        },
        {
          path: "candidates",
          name: "candidates",
          component: Candidates,
        },
        {
          path: "positions",
          name: "positions",
          component: Positions,
        },
        {
          path: "staff",
          name: "staff",
          component: Staff,
        },
      ],
    },
  ],
});

export default router;
