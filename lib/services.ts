/** The four services, in the order used everywhere on the site.
 *  `anchor` is the section id on /services and must not change: the guides
 *  and search engines link to it. The position doubles as the brief's "need". */
export const SERVICES = [
  { id: "websites", anchor: "siti-web" },
  { id: "ecommerce", anchor: "ecommerce" },
  { id: "apps", anchor: "app" },
  { id: "automation", anchor: "automazione" },
] as const

export const NEED_AUTOMATION = "3"
export const NEED_AGENCY = "4"
