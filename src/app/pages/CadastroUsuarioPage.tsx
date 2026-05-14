import { useState } from "react";
import { useNavigate } from "react-router";

function FormField({
  label,
  placeholder,
  type = "text",
}: {
  label: string;
  placeholder: string;
  type?: string;
}) {
  const [val, setVal] = useState("");
  return (
    <div className="flex flex-col gap-1">
      <label className="text-black text-sm opacity-80">{label}</label>
      <input
        type={type}
        value={val}
        onChange={(e) => setVal(e.target.value)}
        placeholder={placeholder}
        className="w-full h-11 px-3 bg-[#e6e6e6] rounded-lg text-sm text-black/40 focus:outline-none focus:ring-1 focus:ring-[#004aad]"
      />
    </div>
  );
}

function RadioOption({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <label className="flex items-center gap-2 cursor-pointer">
      <div
        onClick={onChange}
        className={`w-5 h-5 rounded border border-[#bcbcbc] flex-shrink-0 cursor-pointer ${
          checked ? "bg-[#004aad] border-[#004aad]" : "bg-transparent"
        }`}
      />
      <span className="text-black text-sm opacity-80">{label}</span>
    </label>
  );
}

export function CadastroUsuarioPage() {
  const navigate = useNavigate();
  const [tipoUsuario, setTipoUsuario] = useState("funcionario");
  const [statusAcesso, setStatusAcesso] = useState("ativo");

  return (
    <div className="p-8">
      <div className="mb-6">
        <h1 className="text-[#001c42] text-4xl font-semibold">Cadastro de Usuário</h1>
        <p className="text-[#636363] text-lg mt-1">Cadastro de novo usuário</p>
      </div>

      <div className="bg-white border-2 border-[#dfdfdf] rounded-2xl p-8">
        <div className="grid grid-cols-2 gap-6">
          <FormField label="Nome Completo" placeholder="Insira o nome completo" />
          <div />
          <FormField label="E-mail Institucional" placeholder="Insira e-mail" type="email" />
          <FormField label="Matrícula" placeholder="Insira o número de matrícula" />
          <FormField label="CPF" placeholder="Insira número de documento" />
          <FormField label="Telefone" placeholder="(xx) xxxxx-xxxx" />
          <FormField label="Departamento" placeholder="Insira o departamento" />
          <FormField label="Função" placeholder="Insira a função" />
        </div>

        <div className="grid grid-cols-2 gap-6 mt-6">
          <div>
            <p className="text-black text-sm opacity-80 mb-2">Tipo de Usuário</p>
            <div className="flex gap-6">
              <RadioOption
                label="Funcionário"
                checked={tipoUsuario === "funcionario"}
                onChange={() => setTipoUsuario("funcionario")}
              />
              <RadioOption
                label="Professor(a)"
                checked={tipoUsuario === "professor"}
                onChange={() => setTipoUsuario("professor")}
              />
            </div>
          </div>
          <div>
            <p className="text-black text-sm opacity-80 mb-2">Status do Acesso</p>
            <div className="flex gap-6">
              <RadioOption
                label="Ativo"
                checked={statusAcesso === "ativo"}
                onChange={() => setStatusAcesso("ativo")}
              />
              <RadioOption
                label="Inativo"
                checked={statusAcesso === "inativo"}
                onChange={() => setStatusAcesso("inativo")}
              />
            </div>
          </div>
        </div>

        <div className="flex justify-center gap-6 mt-10">
          <button
            onClick={() => navigate("/app/usuarios")}
            className="bg-[rgba(0,74,173,0.5)] border-2 border-[#004aad] text-white font-bold text-lg px-16 py-3 rounded-2xl hover:bg-[rgba(0,74,173,0.7)] transition-colors"
          >
            Cancelar
          </button>
          <button className="bg-[#004aad] border-2 border-[#004aad] text-white font-bold text-lg px-16 py-3 rounded-2xl hover:bg-[#003d91] transition-colors">
            Cadastrar
          </button>
        </div>
      </div>
    </div>
  );
}
