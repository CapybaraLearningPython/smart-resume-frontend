import { createRouter, createWebHashHistory } from "vue-router";
import Login from "@/components/Login.vue";
import Frame from "@/components/Frame.vue";
import Candidates from "@/components/Candidates.vue";
import Positions from "@/components/Positions.vue";
import Staff from "@/components/Staff.vue";
import Resumes from "@/components/Resumes.vue";
import StaffRegistration from "@/components/StaffRegistration.vue";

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
          component: Resumes,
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
    {
      path: "/registration",
      name: "registration",
      component: StaffRegistration,
    },
  ],
});

export default router;
