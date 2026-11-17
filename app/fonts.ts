import { Roboto } from "next/font/google";

// Small bold button labels in the Settings designs (Cancel, Go Back, Redirect me, ...) use Roboto.
export const roboto = Roboto({
  weight: ["400", "500", "700"],
  subsets: ["latin"],
});
