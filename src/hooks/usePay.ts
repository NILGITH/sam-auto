// usePay.ts
"use client";

import { useState, useEffect, useCallback } from "react";
import { useKKiaPay } from "kkiapay-react";
import { useRouter } from "next/navigation";

type PaymentStatus = "idle" | "loading" | "success" | "error";

export function usePay() {
  const [paymentStatus, setPaymentStatus] = useState<PaymentStatus>("idle");
  const { openKkiapayWidget, addKkiapayListener, removeKkiapayListener, closeKkiapayWidget } = useKKiaPay();
  const router = useRouter();

  const open = useCallback(
    (paymentData: any) => {
      if (paymentData) {
        setPaymentStatus("loading");
        const data_params: any = {
          ...paymentData,
          api_key: process.env.NEXT_PUBLIC_KKIAPAY_PUBLIC_KEY!,
          theme: "#0095ff",
          sandbox: false,
        };
        openKkiapayWidget(data_params);
      }
    },
    [openKkiapayWidget]
  );

  const successHandler = useCallback((response: any) => {
    console.log(response);
    setPaymentStatus("success");
  }, []);

  const failureHandler = useCallback((error: any) => {
    console.log(error);
    setPaymentStatus("error");

    // Après 4 secondes, on ferme le widget et on redirige
    setTimeout(() => {
      if (closeKkiapayWidget) {
        closeKkiapayWidget();
      }
      router.push("/");
    }, 4000);
  }, [router, closeKkiapayWidget]);

  useEffect(() => {
    addKkiapayListener("success", successHandler);
    addKkiapayListener("failed", failureHandler);

    return () => {
      removeKkiapayListener("success");
      removeKkiapayListener("failed");
    };
  }, [
    addKkiapayListener,
    removeKkiapayListener,
    successHandler,
    failureHandler,
  ]);

  return {
    open,
    paymentStatus,
  };
}
