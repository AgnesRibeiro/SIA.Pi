import { useState } from "react";
import { useNavigate } from "react-router";
import { Eye, EyeOff } from "lucide-react";
import imgSia from "figma:asset/11355a9c842f200f18eafb09573031656629929c.png";

export function LoginPage() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [showSenha, setShowSenha] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    navigate("/app");
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Top orange bar */}
      <div className="bg-[#ed6f20] h-14 w-full" />

      {/* Center content */}
      <div className="flex-1 flex flex-col items-center justify-center py-8 px-4">
        {/* Logo */}
        <div className="mb-1">
          <img
            src={imgSia}
            alt="SIA"
            className="h-52 md:h-60 object-contain"
          />
        </div>

        {/* System name */}
        <p className="text-black text-xl font-normal mb-6 text-center">
          Sistema Integrado Acadêmico
        </p>

        {/* Login card */}
        <div className="w-full max-w-md border-2 border-[#ddd] rounded-2xl p-8">
          <h2 className="text-[28px] font-bold text-black mb-1">
            Acesso ao Sistema
          </h2>

          <p className="text-[#8b7d7d] text-sm font-semibold mb-6">
            Digite suas credenciais para continuar
          </p>

          <form onSubmit={handleLogin} className="space-y-4">
            {/* Email */}
            <div className="flex flex-col gap-1">
              <label className="text-[#121a2c] text-base font-normal">
                Email
              </label>

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="example@senac.pe.edu.br"
                className="w-full h-12 px-3 border border-[#9ea1a8] rounded-xl text-sm placeholder:text-[#9ea1a8] focus:outline-none focus:border-[#004aad]"
              />
            </div>

            {/* Senha */}
            <div className="flex flex-col gap-1">
              <label className="text-[#121a2c] text-base font-normal">
                Senha
              </label>

              <div className="relative">
                <input
                  type={showSenha ? "text" : "password"}
                  value={senha}
                  onChange={(e) => setSenha(e.target.value)}
                  placeholder="Senha"
                  className="w-full h-12 px-3 pr-10 border border-[#9ea1a8] rounded-xl text-sm placeholder:text-[#9ea1a8] focus:outline-none focus:border-[#004aad]"
                />

                <button
                  type="button"
                  onClick={() => setShowSenha(!showSenha)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#4C4A53]"
                >
                  {showSenha ? (
                    <EyeOff size={20} />
                  ) : (
                    <Eye size={20} />
                  )}
                </button>
              </div>
            </div>

            {/* Forgot password */}
            <div className="flex justify-end">
              <button
                type="button"
                className="text-[#004aad] text-xs font-semibold hover:underline"
              >
                Esqueci minha senha
              </button>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full h-14 bg-[#004aad] rounded-2xl text-white font-extrabold text-lg hover:bg-[#003d91] transition-colors mt-2"
            >
              Entrar no Sistema
            </button>
          </form>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center">
          <p className="text-black text-sm">
            Sistema Integrado Acadêmico
          </p>

          <p className="text-black text-xs">
            versão 1.0 - 2026
          </p>
        </div>
      </div>
    </div>
  );
}