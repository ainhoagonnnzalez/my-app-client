import { useEffect, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import service from "../services/index.services";

function PaymentSuccess() {
  const navigate = useNavigate();
  const location = useLocation();
  const [isFetching, setIsFetching] = useState(true);

  useEffect(() => {
    handleUseEffect();
  }, []);

  const handleUseEffect = async () => {
    // Stripe nos devuelve estos datos en la URL (?payment_intent=...&payment_intent_client_secret=...)
    const params = new URLSearchParams(location.search);
    const paymentIntentInfo = {
      clientSecret: params.get("payment_intent_client_secret"),
      paymentIntentId: params.get("payment_intent"),
    };

    try {
      await service.patch("/payment/update-payment-intent", paymentIntentInfo);
      setIsFetching(false);
    } catch (error) {
      console.log(error);
      navigate("/error");
    }
  };

  if (isFetching) {
    return <p className="contenedor">Confirmando el pago...</p>;
  }

  return (
    <div className="contenedor">
      <div className="tarjeta" style={{ maxWidth: "520px", margin: "40px auto", textAlign: "center" }}>
        <h1>¡Reserva confirmada!</h1>
        <p className="texto-suave">
          Hemos recibido tu señal de 50 €. El taller se pondrá en contacto contigo para concretar la cita.
        </p>
        <Link to="/my-builds" className="boton-link">Ver mis builds</Link>
      </div>
    </div>
  );
}

export default PaymentSuccess;