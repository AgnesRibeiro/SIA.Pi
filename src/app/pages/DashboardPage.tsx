import imgKey from "figma:asset/cd26225408f9e79f5b7eb1bfd3cd21f715d6fa33.png";
import imgKey1 from "figma:asset/82a4146fae8dfb2e6b7c181095f257c2a0f3f685.png";
import imgLandlord from "figma:asset/b959b521da184d0c7440c394efd6a1ad9b284bc7.png";
import imgRemoveKey from "figma:asset/85c267c7f68fe91a12fb91175738080249df21e6.png";

type StatusType = "Em uso" | "Pendente" | "Disponível";

const statusColors: Record<StatusType, string> = {
  "Em uso": "bg-[#ffc34c]",
  Pendente: "bg-[#cd2b2e]",
  Disponível: "bg-[#36bd0c]",
};

const activities = [
  {
    id: 1,
    chave: "LAB - 16",
    descricao: "Laboratório 16",
    retiradaPor: "Prof. Júlio Ribeiro da Silva",
    status: "Em uso" as StatusType,
    dataRetirada: "06/04/2026  09:02",
    previsaoDevolucao: "06/04/2026  12:00",
  },
  {
    id: 2,
    chave: "LAB - 20",
    descricao: "Laboratório 20",
    retiradaPor: "Prof. Maria Fernanda Oliveira Santos",
    status: "Em uso" as StatusType,
    dataRetirada: "06/04/2026  08:30",
    previsaoDevolucao: "06/04/2026  12:00",
  },
  {
    id: 3,
    chave: "AUD - 01",
    descricao: "Auditório Principal",
    retiradaPor: "Maria Eduarda de Alencar",
    status: "Em uso" as StatusType,
    dataRetirada: "06/04/2026  07:50",
    previsaoDevolucao: "06/04/2026  12:00",
  },
  {
    id: 4,
    chave: "SALA - 1402",
    descricao: "Sala 1404",
    retiradaPor: "Prof. Ana Beatriz Costa Almeida",
    status: "Pendente" as StatusType,
    dataRetirada: "06/04/2026  07:43",
    previsaoDevolucao: "06/04/2026  12:00",
  },
  {
    id: 5,
    chave: "ARM - TI",
    descricao: "Armário de TI",
    retiradaPor: "Carlos Eduardo Mendes",
    status: "Em uso" as StatusType,
    dataRetirada: "06/04/2026  07:40",
    previsaoDevolucao: "06/04/2026  12:00",
  },
];

function StatCard({
  count,
  label,
  color,
  icon,
}: {
  count: number;
  label: string;
  color: string;
  icon: string;
}) {
  return (
    <div className="bg-white rounded-2xl shadow-[0_4px_4px_rgba(0,0,0,0.25)] p-6 flex items-center gap-5 flex-1">
      <div className={`${color} rounded-2xl w-24 h-24 flex items-center justify-center flex-shrink-0`}>
        <img src={icon} alt="" className="w-16 h-16 object-contain" />
      </div>
      <div>
        <p className="text-[#001c42] text-4xl font-semibold leading-tight">{count}</p>
        <p className="text-[rgba(0,28,66,0.5)] text-lg font-semibold">{label}</p>
      </div>
    </div>
  );
}

export function DashboardPage() {
  return (
    <div className="p-4 md:p-8">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-[#001c42] text-4xl font-bold">Dashboard de Chaves</h1>
        <p className="text-[#636363] text-lg mt-1">
          Visão geral do sistema de gerenciamento de chaves
        </p>
      </div>

      {/* Stats cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-8">
        <StatCard count={100} label="Chaves Disponíveis" color="bg-[#36bd0c]" icon={imgKey} />
        <StatCard count={30} label="Chaves em Uso" color="bg-[#ffc34c]" icon={imgLandlord} />
        <StatCard count={10} label="Chaves Pendentes" color="bg-[#cd2b2e]" icon={imgRemoveKey} />
      </div>

      {/* Recent activities table */}
      <div className="mb-3">
        <h2 className="text-[#001c42] text-3xl font-semibold">Atividades Recente</h2>
        <p className="text-[#636363] text-lg">Atividades em tempo real</p>
      </div>

      <div className="bg-white border-2 border-[#dfdfdf] rounded-2xl overflow-x-auto">
        {/* Table header */}
        <div className="grid grid-cols-[80px_180px_1fr_200px_160px_200px] gap-4 px-6 py-4 border-b border-[#aaaaaa]">
          <span className="text-[#636363] text-base font-medium">Chave</span>
          <span className="text-[#636363] text-base font-medium">Descrição</span>
          <span className="text-[#636363] text-base font-medium">Retirada por</span>
          <span className="text-[#636363] text-base font-medium">Status</span>
          <span className="text-[#636363] text-base font-medium">Data/Hora Retirada</span>
          <span className="text-[#636363] text-base font-medium">Previsão Devolução</span>
        </div>

        {/* Table rows */}
        {activities.map((item) => (
          <div
            key={item.id}
            className="grid grid-cols-[80px_180px_1fr_200px_160px_200px] gap-4 px-6 py-4 border-b border-[#dfdfdf] last:border-0 items-center"
          >
            <div className="flex items-center gap-2">
              <img src={imgKey1} alt="" className="w-5 h-5 object-contain" />
              <span className="text-sm font-semibold text-black">{item.chave}</span>
            </div>
            <span className="text-sm font-semibold text-black">{item.descricao}</span>
            <span className="text-sm font-semibold text-black">{item.retiradaPor}</span>
            <div>
              <span
                className={`${statusColors[item.status]} text-white text-sm font-semibold px-4 py-1.5 rounded-2xl inline-block`}
              >
                {item.status}
              </span>
            </div>
            <span className="text-sm font-semibold text-black whitespace-pre-wrap">
              {item.dataRetirada}
            </span>
            <span className="text-sm font-semibold text-black whitespace-pre-wrap">
              {item.previsaoDevolucao}
            </span>
          </div>
        ))}
      </div>
</div>
  );
}
      