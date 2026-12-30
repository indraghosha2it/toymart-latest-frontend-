// import { VisaColor, MastercardColor, PaypalColor, ApplePayColor, GooglePayColor, AmexColor } from "@create-ui/assets/payments";
// import { Bkash, Nagad, Rocket } from 'react-bangla-pay-icons';

// const PAYMENT_BRANDS = {
//   visa: { Component: VisaColor },
//   mastercard: { Component: MastercardColor },
//   paypal: { Component: PaypalColor },
//   applepay: { Component: ApplePayColor },
//   googlepay: { Component: GooglePayColor },
//   amex: { Component: AmexColor },
//   bkash: { Component: Bkash },
//   nagad: { Component: Nagad },
//   rocket: { Component: Rocket },
// };

// export default function PaymentMethodMark({ method, className = 'h-5 w-8' }) {
//   const brand = PAYMENT_BRANDS[method];
//   if (!brand) return null;
//   const Icon = brand.Component;
//   return <Icon className={className} />;
// }




import {
  VisaColor,
  MastercardColor,
  PaypalColor,
  ApplePayColor,
  GooglePayColor,
} from "@create-ui/assets/payments";

import { Bkash, Nagad, Rocket } from "react-bangla-pay-icons";

const PAYMENT_BRANDS = {
  visa: { Component: VisaColor },
  mastercard: { Component: MastercardColor },
  paypal: { Component: PaypalColor },
  applepay: { Component: ApplePayColor },
  googlepay: { Component: GooglePayColor },
  amex: { Component: null },
  bkash: { Component: Bkash },
  nagad: { Component: Nagad },
  rocket: { Component: Rocket },
};

export default function PaymentMethodMark({
  method,
  className = "h-5 w-8",
}) {
  const brand = PAYMENT_BRANDS[method?.toLowerCase()];

  if (!brand) return null;

  if (method?.toLowerCase() === "amex") {
    return (
      <span
        className={`${className} inline-flex items-center justify-center rounded bg-[#006FCF] text-[9px] font-bold text-white`}
      >
        AMEX
      </span>
    );
  }

  const Icon = brand.Component;

  return <Icon className={className} />;
}
