import { useState, useEffect } from "react";
import { loadStripe } from "@stripe/stripe-js";
import { Elements } from "@stripe/react-stripe-js";
import service from "../services/index.services";
import CheckoutForm from "./CheckoutForm";

// Fuera del componente, para no crear Stripe en cada render
const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY);

function PaymentIntent(props) {
  const { buildId } = props;
  const [clientSecret, setClientSecret] = useState("");

  useEffect(() => {
    handleUseEffect();
  }, []);

  const handleUseEffect = async () => {
    const response = await service.post("/payment/create-payment-intent", { buildId });
    setClientSecret(response.data.clientSecret);
  };

  // Tema oscuro de Stripe, para que encaje con la web
  const options = {
    clientSecret,
    appearance: { theme: "night" },
  };

  return (
    <div>
      {clientSecret ? (
        <Elements options={options} stripe={stripePromise}>
          <CheckoutForm />
        </Elements>
      ) : (
        <p className="texto-suave">Preparando el pago...</p>
      )}
    </div>
  );
}

export default PaymentIntent;