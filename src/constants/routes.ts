export const routes = {
  home: "/",
  login: "/login",
  course: {
    list: "/courses",
    detail: "/courses/{id}",
    categoryDetail: "/courses/categories/{slug}",
    paths: "/courses/paths",
    pathDetail: "/courses/paths/{slug}",
  },
  marketplace: {
    list: "/marketplace",
    detail: "/marketplace/{id}",
  },
  blogs: {
    list: "/blogs",
  },
  userReviews: {
    list: "/user-reviews",
  },
  podcasts: {
    list: "/courses/آگاهی-های-پایه-و-شناختی",
  },
  special_courses: {
    list: '/courses/دوره-های-آموزشی-کاربردی-1366',
  },
  discussions: {
    list: '/courses/گفت-و-گو-های-آنلاین',
  },
  faq: "/about-us#faq",
  aboutUs: "/about-us",
  contactUs: "/contact-us",
  support: "/support",
  sessions: "/sessions",
  gratitudeWall: "/gratitude-wall",
  events: "/events",
  radio: "/radio",
  terms: "/terms",
  privacy: "/privacy",
}

export default routes
