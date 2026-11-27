"use client";

import { useState } from "react";
import { authClient } from "@/lib/auth-client";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  async function handleRegister() {
    const { error } = await authClient.signUp.email({
      name,
      email,
      password,
    });

    if (error) {
      setMessage("Ошибка регистрации");
    } else {
      setMessage("Регистрация успешна!");
    }
  }

  return (
    <main style={{ padding: 40 }}>
      <h1 className="ga border rounded-xl p-3 text-center m-10">Регистрация</h1>
<div className="ga border rounded-xl mx-145 m-5">
      <input placeholder="Имя" value={name} onChange={(e) => setName(e.target.value)} />
      <br /><br />
</div>
<div className="ga border rounded-xl mx-145" m-5>
      <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <br /><br />
</div>
<div className="ga border rounded-xl mx-145 m-5">
      <input type="password" placeholder="Пароль" value={password} onChange={(e) => setPassword(e.target.value)} />
      <br /><br />
</div>
<div className="ga border rounded-xl p-3 text-center mg-100 m-10">
      <button onClick={handleRegister}>Зарегистрироваться</button>
</div>
      <p>{message}</p>
    </main>
  );
}