"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";

export default function ConfirmEmailPage() {
  const router = useRouter();
  const [status, setStatus] = useState("loading");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const token = urlParams.get("token");
    const type = urlParams.get("type"); // expected "signup"
    if (!token || !type) {
      setStatus("error");
      setMessage("Invalid or missing confirmation parameters.");
      return;
    }
    // Verify the email confirmation token
    supabase.auth
      .verifyOtp({ token, type })
      .then(({ error }) => {
        if (error) {
          setStatus("error");
          setMessage(error.message);
        } else {
          setStatus("success");
          setMessage("Your email has been confirmed. You can now log in.");
        }
      })
      .catch((e) => {
        setStatus("error");
        setMessage(e.message);
      });
  }, []);

  const handleLogin = () => {
    router.push("/login");
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#FCF8F3] p-4">
      <div className="max-w-md rounded-lg bg-white p-6 shadow-lg">
        {status === "loading" && <p className="text-[#2D2219]">Verifying your email...</p>}
        {status === "success" && (
          <>
            <p className="text-[#2D2219] mb-4">{message}</p>
            <button
              onClick={handleLogin}
              className="mt-2 rounded bg-[#C9A84C] px-4 py-2 text-white hover:bg-[#A68B3D]"
            >
              Go to Login
            </button>
          </>
        )}
        {status === "error" && (
          <>
            <p className="text-red-600 mb-4">{message}</p>
            <button
              onClick={handleLogin}
              className="mt-2 rounded bg-[#C9A84C] px-4 py-2 text-white hover:bg-[#A68B3D]"
            >
              Go to Login
            </button>
          </>
        )}
      </div>
    </div>
  );
}
