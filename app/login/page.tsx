"use client";

import { useState } from "react";
import { authClient } from "@/lib/auth-client";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  async function handleLogin() {
    const { error } = await authClient.signIn.email({
      email,
      password,
    });
    if (error) {
      setMessage("Ошибка входа");
    } else {
      setMessage("Вход выполнен!");
    }
  }
  return (
    <main style={{ padding: 40 }}>

      <h1 className="ga border rounded-xl p-3 text-center m-10">Вход</h1>
<div className="ga border rounded-xl mx-145">
      <input placeholder="  Email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <br /><br />
</div>
<div className="ga border rounded-xl mx-145 m-5">
      <input type="password" placeholder="  Пароль" value={password} onChange={(e) => setPassword(e.target.value)} />
      <br /><br />
</div>
<div className="ga border rounded-xl p-3 text-center mg-100 m-10">
      <button onClick={handleLogin}>Войти</button>
</div>
      <p>{message}</p>
    </main>
  );
}