import { AppWindow, ShoppingBag, TabletSmartphone } from "lucide-react"
import Spark from "./spark"

/** Icon and colour of each service, in the order of SERVICES. The last colour is
 *  white, so its icon needs dark ink. */
export const SERVICE_ICONS = [
  { color: "var(--blue)", icon: <AppWindow size={23} strokeWidth={1.8} /> },
  { color: "var(--orange)", icon: <ShoppingBag size={23} strokeWidth={1.8} /> },
  { color: "var(--green)", icon: <TabletSmartphone size={23} strokeWidth={1.8} /> },
  { color: "#ffffff", icon: <Spark /> },
]
