import { load } from "@cashfreepayments/cashfree-js";
export const cashfree = await load({
  mode: "production", //or "sandbox  production site"
});
