import { useState } from "react";
import { PaymentElement, useStripe, useElements } from "@stripe/react-stripe-js";

function CheckoutForm() {
  const stripe = useStripe();
  const elements = useElements();

  const [message, setMessage] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();

    // Stripe todavía no ha cargado
    if (!stripe || !elements) {
      return;
    }

    setIsLoading(true);

    const { error } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        // A dónde vuelve el usuario cuando el pago se aprueba
        return_url: `${import.meta.env.VITE_CLIENT_URL}/payment-success`,
      },
    });

    // Solo llegamos aquí si hay un error inmediato (tarjeta rechazada, datos mal…)
    if (error) {
      setMessage(error.message);
    }

    setIsLoading(false);
  };

  return (
    <form onSubmit={handleSubmit}>
      <PaymentElement options={{ layout: "tabs" }} />

      <button disabled={isLoading || !stripe || !elements}>
        {isLoading ? "Procesando..." : "Pagar 50 €"}
      </button>

      {message && <p className="mensaje-error">{message}</p>}
    </form>
  );
}

export default CheckoutForm;