import React, { useMemo, useState } from "react";
import { Home, LogIn, Menu, Bike, BadgeDollarSign, PlusCircle, PencilLine, Trash2, Search, ArrowLeft, Eraser, Save, CheckCircle2, XCircle, List, ShieldCheck } from "lucide-react";

const initialMoto = [
  { id: 1, marca: "Honda", modelo: "CG 160 Fan", ano: 2022, km: 18500, valorCompra: 13500, valorVenda: 15990, situacao: "Disponível" },
  { id: 2, marca: "Yamaha", modelo: "Factor 150", ano: 2021, km: 22400, valorCompra: 11800, valorVenda: 14290, situacao: "Disponível" },
  { id: 3, marca: "Kawasaki", modelo: "Ninja 300", ano: 2020, km: 9800, valorCompra: 21000, valorVenda: 24990, situacao: "Vendida" },
];

const currency = (value) =>
  new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(Number(value || 0));

function Field({ label, children, hint }) {
  return (
    <div className="space-y-1.5">
      <label className="text-sm font-medium text-slate-700">{label}</label>
      {children}
      {hint ? <p className="text-xs text-slate-500">{hint}</p> : null}
    </div>
  );
}

function Input(props) {
  return (
    <input
      {...props}
      className={
        "w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-slate-400 focus:ring-4 focus:ring-slate-100 " +
        (props.className || "")
      }
    />
  );
}

function Select(props) {
  return (
    <select
      {...props}
      className={
        "w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-slate-400 focus:ring-4 focus:ring-slate-100 " +
        (props.className || "")
      }
    />
  );
}

function Button({ children, variant = "primary", icon: Icon, onClick, type = "button" }) {
  const styles = {
    primary: "bg-slate-900 text-white hover:bg-slate-800 shadow-sm",
    secondary: "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50",
    success: "bg-emerald-600 text-white hover:bg-emerald-500",
    danger: "bg-rose-600 text-white hover:bg-rose-500",
    ghost: "bg-transparent text-slate-700 hover:bg-slate-100",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      className={`inline-flex items-center gap-2 rounded-2xl px-4 py-3 text-sm font-medium transition ${styles[variant]}`}
    >
      {Icon ? <Icon size={16} /> : null}
      {children}
    </button>
  );
}

export default function App() {
  const [screen, setScreen] = useState("login");
  const [menuOpen, setMenuOpen] = useState(true);
  const [motos, setMotos] = useState(initialMoto);
  const [selectedMoto, setSelectedMoto] = useState(initialMoto[0]);
  const [search, setSearch] = useState({ marca: "", modelo: "", ano: "", situacao: "" });
  const [loginForm, setLoginForm] = useState({ login: "", senha: "" });
  const [saleForm, setSaleForm] = useState({ cliente: "", cpf: "", telefone: "", motoId: String(initialMoto[1].id), valorVenda: "", formaPagamento: "PIX", dataVenda: new Date().toISOString().slice(0, 10) });
  const [motoForm, setMotoForm] = useState({ marca: "", modelo: "", ano: "", km: "", valorCompra: "", valorVenda: "", situacao: "Disponível" });

  const filtered = useMemo(() => {
    return motos.filter((m) => {
      const marca = m.marca.toLowerCase().includes(search.marca.toLowerCase());
      const modelo = m.modelo.toLowerCase().includes(search.modelo.toLowerCase());
      const ano = search.ano ? String(m.ano).includes(search.ano) : true;
      const situacao = search.situacao ? m.situacao === search.situacao : true;
      return marca && modelo && ano && situacao;
    });
  }, [motos, search]);

  const openMoto = (m) => {
    setSelectedMoto(m);
    setScreen("alterar");
    setMotoForm({
      marca: m.marca,
      modelo: m.modelo,
      ano: m.ano,
      km: m.km,
      valorCompra: m.valorCompra,
      valorVenda: m.valorVenda,
      situacao: m.situacao,
    });
  };

  const navItem = (key, label, Icon) => (
    <button
      key={key}
      onClick={() => setScreen(key)}
      className={`flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm font-medium transition ${screen === key ? "bg-slate-900 text-white" : "text-slate-700 hover:bg-slate-100"}`}
    >
      <Icon size={18} />
      {menuOpen ? label : null}
    </button>
  );

  const topBar = (
    <div className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3 md:px-6">
      <div className="flex items-center gap-3">
        <button onClick={() => setMenuOpen((v) => !v)} className="rounded-2xl border border-slate-200 p-2 hover:bg-slate-50">
          <Menu size={18} />
        </button>
        <div>
          <p className="text-sm font-semibold text-slate-900">Sistema de Gestão de Compra e Venda de Motocicletas</p>
          <p className="text-xs text-slate-500">Protótipo de interface</p>
        </div>
      </div>
      <div className="hidden items-center gap-2 rounded-2xl bg-slate-100 px-3 py-2 text-sm text-slate-600 md:flex">
        <ShieldCheck size={16} /> Proprietário autenticado
      </div>
    </div>
  );

  const shell = (content) => (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {topBar}
      <div className="flex min-h-[calc(100vh-64px)]">
        <aside className={`border-r border-slate-200 bg-white p-4 ${menuOpen ? "w-72" : "w-20"} transition-all`}>
          <div className="mb-4 rounded-3xl bg-slate-900 p-4 text-white">
            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-white/10 p-3"><Bike size={22} /></div>
              {menuOpen ? (
                <div>
                  <p className="text-sm text-white/70">Menu principal</p>
                  <p className="font-semibold">Motocicletas</p>
                </div>
              ) : null}
            </div>
          </div>
          <div className="space-y-2">
            {navItem("home", "Página Principal", Home)}
            <div className="pt-2 text-xs font-semibold uppercase tracking-wider text-slate-400">{menuOpen ? "Motocicletas" : ""}</div>
            {navItem("listar", "Listar Motocicletas", List)}
            {navItem("incluir", "Incluir Motocicleta", PlusCircle)}
            {navItem("alterar", "Alterar Motocicleta", PencilLine)}
            {navItem("excluir", "Excluir Motocicleta", Trash2)}
            {navItem("consultar", "Consultar Motocicleta", Search)}
            <div className="pt-2 text-xs font-semibold uppercase tracking-wider text-slate-400">{menuOpen ? "Negociações" : ""}</div>
            {navItem("venda", "Registrar Venda", BadgeDollarSign)}
          </div>
        </aside>
        <main className="flex-1 p-4 md:p-6">{content}</main>
      </div>
    </div>
  );

  if (screen === "login") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 p-4 text-white">
        <div className="mx-auto flex min-h-screen max-w-6xl items-center justify-center">
          <div className="grid w-full gap-6 overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 p-4 shadow-2xl backdrop-blur md:grid-cols-2 md:p-6">
            <div className="rounded-[1.75rem] bg-slate-900 p-8 md:p-10">
              <div className="mb-8 inline-flex rounded-2xl bg-white/10 p-3"><Bike size={26} /></div>
              <h1 className="text-3xl font-bold md:text-4xl">Gestão de Compra e Venda de Motocicletas</h1>
              <p className="mt-4 max-w-md text-sm leading-6 text-slate-300">
                Protótipo da interface humana com acesso por login, menu principal e telas do cadastro e da venda de motocicletas.
              </p>
              <div className="mt-8 grid gap-3 text-sm text-slate-300">
                <div className="rounded-2xl bg-white/5 p-4">• Tela inicial de acesso</div>
                <div className="rounded-2xl bg-white/5 p-4">• Menu principal com navegação</div>
                <div className="rounded-2xl bg-white/5 p-4">• Cadastro e negociação de motocicletas</div>
              </div>
            </div>

            <div className="rounded-[1.75rem] bg-white p-8 text-slate-900 shadow-xl md:p-10">
              <h2 className="text-2xl font-bold">Acesso ao sistema</h2>
              <p className="mt-2 text-sm text-slate-500">Informe seu login e senha para entrar.</p>

              <div className="mt-8 space-y-5">
                <Field label="Login">
                  <Input
                    value={loginForm.login}
                    onChange={(e) => setLoginForm({ ...loginForm, login: e.target.value })}
                    placeholder="Digite seu login"
                  />
                </Field>
                <Field label="Senha">
                  <Input
                    type="password"
                    value={loginForm.senha}
                    onChange={(e) => setLoginForm({ ...loginForm, senha: e.target.value })}
                    placeholder="Digite sua senha"
                  />
                </Field>
                <div className="flex flex-wrap gap-3 pt-2">
                  <Button
                    icon={LogIn}
                    onClick={() => setScreen("home")}
                  >
                    Entrar
                  </Button>
                  <Button
                    variant="secondary"
                    icon={Eraser}
                    onClick={() => setLoginForm({ login: "", senha: "" })}
                  >
                    Limpar
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (screen === "home") {
    return shell(
      <div className="grid gap-6">
        <div className="rounded-[2rem] bg-white p-6 shadow-sm ring-1 ring-slate-200">
          <h2 className="text-2xl font-bold">Página Principal</h2>
          <p className="mt-2 max-w-3xl text-sm text-slate-600">
            Use o menu lateral para acessar as funcionalidades autorizadas do proprietário da empresa.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {[
            { title: "Listar Motocicletas", desc: "Visualize os registros cadastrados.", icon: List, next: "listar" },
            { title: "Cadastrar Motocicleta", desc: "Inclua novas motocicletas no sistema.", icon: PlusCircle, next: "incluir" },
            { title: "Registrar Venda", desc: "Registre a negociação de uma motocicleta.", icon: BadgeDollarSign, next: "venda" },
          ].map((card) => (
            <button key={card.title} onClick={() => setScreen(card.next)} className="rounded-[2rem] border border-slate-200 bg-white p-6 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
              <card.icon size={24} className="mb-4" />
              <h3 className="text-lg font-semibold">{card.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{card.desc}</p>
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (screen === "venda") {
    const moto = motos.find((m) => String(m.id) === saleForm.motoId) || motos[0];
    return shell(
      <div className="mx-auto max-w-5xl rounded-[2rem] bg-white p-6 shadow-sm ring-1 ring-slate-200 md:p-8">
        <div className="mb-6 flex items-center gap-3">
          <BadgeDollarSign />
          <div>
            <h2 className="text-2xl font-bold">Registrar Venda de Motocicleta</h2>
            <p className="text-sm text-slate-500">Caso de uso principal do protótipo.</p>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="space-y-5">
            <h3 className="text-lg font-semibold text-slate-900">Dados do cliente</h3>
            <Field label="Cliente"><Input value={saleForm.cliente} onChange={(e) => setSaleForm({ ...saleForm, cliente: e.target.value })} /></Field>
            <Field label="CPF do Cliente"><Input value={saleForm.cpf} onChange={(e) => setSaleForm({ ...saleForm, cpf: e.target.value })} placeholder="000.000.000-00" /></Field>
            <Field label="Telefone do Cliente"><Input value={saleForm.telefone} onChange={(e) => setSaleForm({ ...saleForm, telefone: e.target.value })} placeholder="(00) 00000-0000" /></Field>
          </div>
          <div className="space-y-5">
            <h3 className="text-lg font-semibold text-slate-900">Dados da motocicleta e venda</h3>
            <Field label="Motocicleta">
              <Select value={saleForm.motoId} onChange={(e) => setSaleForm({ ...saleForm, motoId: e.target.value })}>
                {motos.map((m) => <option key={m.id} value={m.id}>{m.marca} - {m.modelo}</option>)}
              </Select>
            </Field>
            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Marca"><Input value={moto.marca} readOnly /></Field>
              <Field label="Modelo"><Input value={moto.modelo} readOnly /></Field>
              <Field label="Ano de Fabricação"><Input value={moto.ano} readOnly /></Field>
              <Field label="Valor da Venda"><Input value={saleForm.valorVenda} onChange={(e) => setSaleForm({ ...saleForm, valorVenda: e.target.value })} placeholder={currency(moto.valorVenda)} /></Field>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Forma de Pagamento">
                <Select value={saleForm.formaPagamento} onChange={(e) => setSaleForm({ ...saleForm, formaPagamento: e.target.value })}>
                  <option>PIX</option><option>Dinheiro</option><option>Cartão de Crédito</option><option>Cartão de Débito</option><option>Financiamento</option>
                </Select>
              </Field>
              <Field label="Data da Venda"><Input type="date" value={saleForm.dataVenda} onChange={(e) => setSaleForm({ ...saleForm, dataVenda: e.target.value })} /></Field>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <Button variant="success" icon={CheckCircle2} onClick={() => setMotos((prev) => prev.map((m) => m.id === moto.id ? { ...m, situacao: "Vendida", valorVenda: Number(saleForm.valorVenda || m.valorVenda) } : m))}>Registrar Venda</Button>
          <Button variant="secondary" icon={Eraser} onClick={() => setSaleForm({ ...saleForm, cliente: "", cpf: "", telefone: "", valorVenda: "" })}>Limpar</Button>
          <Button variant="ghost" icon={ArrowLeft} onClick={() => setScreen("home")}>Voltar</Button>
        </div>
      </div>
    );
  }

  if (screen === "listar") {
    return shell(
      <div className="rounded-[2rem] bg-white p-6 shadow-sm ring-1 ring-slate-200 md:p-8">
        <div className="mb-6 flex items-center gap-3">
          <List />
          <div>
            <h2 className="text-2xl font-bold">Listar Motocicletas</h2>
            <p className="text-sm text-slate-500">Visualização dos registros cadastrados.</p>
          </div>
        </div>

        <div className="mb-5 flex flex-wrap gap-3">
          <Button icon={PlusCircle} onClick={() => setScreen("incluir")}>Incluir</Button>
          <Button variant="secondary" icon={PencilLine} onClick={() => selectedMoto && openMoto(selectedMoto)}>Alterar</Button>
          <Button variant="secondary" icon={Trash2} onClick={() => selectedMoto && setScreen("excluir")}>Excluir</Button>
          <Button variant="secondary" icon={Search} onClick={() => setScreen("consultar")}>Consultar</Button>
          <Button variant="ghost" icon={ArrowLeft} onClick={() => setScreen("home")}>Voltar</Button>
        </div>

        <div className="overflow-hidden rounded-[1.5rem] border border-slate-200">
          <table className="min-w-full divide-y divide-slate-200">
            <thead className="bg-slate-50 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-4 py-3">Marca</th>
                <th className="px-4 py-3">Modelo</th>
                <th className="px-4 py-3">Ano</th>
                <th className="px-4 py-3">Quilometragem</th>
                <th className="px-4 py-3">Valor de Compra</th>
                <th className="px-4 py-3">Valor de Venda</th>
                <th className="px-4 py-3">Situação</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              {motos.map((m) => (
                <tr key={m.id} className={`cursor-pointer hover:bg-slate-50 ${selectedMoto?.id === m.id ? "bg-slate-100" : ""}`} onClick={() => setSelectedMoto(m)}>
                  <td className="px-4 py-3 text-sm">{m.marca}</td>
                  <td className="px-4 py-3 text-sm">{m.modelo}</td>
                  <td className="px-4 py-3 text-sm">{m.ano}</td>
                  <td className="px-4 py-3 text-sm">{m.km.toLocaleString("pt-BR")} km</td>
                  <td className="px-4 py-3 text-sm">{currency(m.valorCompra)}</td>
                  <td className="px-4 py-3 text-sm">{currency(m.valorVenda)}</td>
                  <td className="px-4 py-3 text-sm"><span className={`rounded-full px-3 py-1 text-xs font-medium ${m.situacao === "Disponível" ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-600"}`}>{m.situacao}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  if (screen === "incluir") {
    return shell(
      <div className="mx-auto max-w-5xl rounded-[2rem] bg-white p-6 shadow-sm ring-1 ring-slate-200 md:p-8">
        <div className="mb-6 flex items-center gap-3">
          <PlusCircle />
          <div>
            <h2 className="text-2xl font-bold">Incluir Motocicleta</h2>
            <p className="text-sm text-slate-500">Cadastro de nova motocicleta.</p>
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <Field label="Marca"><Input value={motoForm.marca} onChange={(e) => setMotoForm({ ...motoForm, marca: e.target.value })} /></Field>
          <Field label="Modelo"><Input value={motoForm.modelo} onChange={(e) => setMotoForm({ ...motoForm, modelo: e.target.value })} /></Field>
          <Field label="Ano de Fabricação"><Input value={motoForm.ano} onChange={(e) => setMotoForm({ ...motoForm, ano: e.target.value })} /></Field>
          <Field label="Quilometragem"><Input value={motoForm.km} onChange={(e) => setMotoForm({ ...motoForm, km: e.target.value })} /></Field>
          <Field label="Valor de Compra"><Input value={motoForm.valorCompra} onChange={(e) => setMotoForm({ ...motoForm, valorCompra: e.target.value })} /></Field>
          <Field label="Valor de Venda"><Input value={motoForm.valorVenda} onChange={(e) => setMotoForm({ ...motoForm, valorVenda: e.target.value })} /></Field>
          <Field label="Situação"><Select value={motoForm.situacao} onChange={(e) => setMotoForm({ ...motoForm, situacao: e.target.value })}><option>Disponível</option><option>Vendida</option><option>Indisponível</option></Select></Field>
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button icon={Save} onClick={() => {
            setMotos((prev) => [...prev, { id: Date.now(), ...motoForm, ano: Number(motoForm.ano), km: Number(motoForm.km), valorCompra: Number(motoForm.valorCompra), valorVenda: Number(motoForm.valorVenda) }]);
            setScreen("listar");
          }}>Salvar</Button>
          <Button variant="secondary" icon={Eraser} onClick={() => setMotoForm({ marca: "", modelo: "", ano: "", km: "", valorCompra: "", valorVenda: "", situacao: "Disponível" })}>Limpar</Button>
          <Button variant="ghost" icon={ArrowLeft} onClick={() => setScreen("listar")}>Voltar</Button>
        </div>
      </div>
    );
  }

  if (screen === "alterar") {
    return shell(
      <div className="mx-auto max-w-5xl rounded-[2rem] bg-white p-6 shadow-sm ring-1 ring-slate-200 md:p-8">
        <div className="mb-6 flex items-center gap-3">
          <PencilLine />
          <div>
            <h2 className="text-2xl font-bold">Alterar Motocicleta</h2>
            <p className="text-sm text-slate-500">Edite as informações do cadastro selecionado.</p>
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <Field label="Marca"><Input value={motoForm.marca} onChange={(e) => setMotoForm({ ...motoForm, marca: e.target.value })} /></Field>
          <Field label="Modelo"><Input value={motoForm.modelo} onChange={(e) => setMotoForm({ ...motoForm, modelo: e.target.value })} /></Field>
          <Field label="Ano de Fabricação"><Input value={motoForm.ano} onChange={(e) => setMotoForm({ ...motoForm, ano: e.target.value })} /></Field>
          <Field label="Quilometragem"><Input value={motoForm.km} onChange={(e) => setMotoForm({ ...motoForm, km: e.target.value })} /></Field>
          <Field label="Valor de Compra"><Input value={motoForm.valorCompra} onChange={(e) => setMotoForm({ ...motoForm, valorCompra: e.target.value })} /></Field>
          <Field label="Valor de Venda"><Input value={motoForm.valorVenda} onChange={(e) => setMotoForm({ ...motoForm, valorVenda: e.target.value })} /></Field>
          <Field label="Situação"><Select value={motoForm.situacao} onChange={(e) => setMotoForm({ ...motoForm, situacao: e.target.value })}><option>Disponível</option><option>Vendida</option><option>Indisponível</option></Select></Field>
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button icon={Save} onClick={() => {
            setMotos((prev) => prev.map((m) => m.id === selectedMoto.id ? { ...m, ...motoForm, ano: Number(motoForm.ano), km: Number(motoForm.km), valorCompra: Number(motoForm.valorCompra), valorVenda: Number(motoForm.valorVenda) } : m));
            setScreen("listar");
          }}>Salvar Alterações</Button>
          <Button variant="secondary" icon={XCircle} onClick={() => setScreen("listar")}>Cancelar</Button>
          <Button variant="ghost" icon={ArrowLeft} onClick={() => setScreen("listar")}>Voltar</Button>
        </div>
      </div>
    );
  }

  if (screen === "excluir") {
    return shell(
      <div className="mx-auto max-w-3xl rounded-[2rem] bg-white p-6 shadow-sm ring-1 ring-slate-200 md:p-8">
        <div className="mb-6 flex items-center gap-3">
          <Trash2 />
          <div>
            <h2 className="text-2xl font-bold">Excluir Motocicleta</h2>
            <p className="text-sm text-slate-500">Remover ou marcar como indisponível.</p>
          </div>
        </div>

        <div className="rounded-[1.5rem] border border-rose-200 bg-rose-50 p-5 text-rose-900">
          <p className="font-semibold">Deseja realmente excluir esta motocicleta?</p>
          <div className="mt-4 grid gap-3 text-sm md:grid-cols-2">
            <div><span className="font-medium">Marca:</span> {selectedMoto?.marca}</div>
            <div><span className="font-medium">Modelo:</span> {selectedMoto?.modelo}</div>
            <div><span className="font-medium">Ano de Fabricação:</span> {selectedMoto?.ano}</div>
            <div><span className="font-medium">Valor de Venda:</span> {currency(selectedMoto?.valorVenda)}</div>
            <div><span className="font-medium">Situação:</span> {selectedMoto?.situacao}</div>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <Button variant="danger" icon={Trash2} onClick={() => {
            setMotos((prev) => prev.filter((m) => m.id !== selectedMoto.id));
            setScreen("listar");
          }}>Confirmar Exclusão</Button>
          <Button variant="secondary" icon={XCircle} onClick={() => setScreen("listar")}>Cancelar</Button>
        </div>
      </div>
    );
  }

  if (screen === "consultar") {
    return shell(
      <div className="mx-auto max-w-6xl rounded-[2rem] bg-white p-6 shadow-sm ring-1 ring-slate-200 md:p-8">
        <div className="mb-6 flex items-center gap-3">
          <Search />
          <div>
            <h2 className="text-2xl font-bold">Consultar Motocicleta</h2>
            <p className="text-sm text-slate-500">Filtre motocicletas cadastradas no sistema.</p>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-4">
          <Field label="Marca"><Input value={search.marca} onChange={(e) => setSearch({ ...search, marca: e.target.value })} /></Field>
          <Field label="Modelo"><Input value={search.modelo} onChange={(e) => setSearch({ ...search, modelo: e.target.value })} /></Field>
          <Field label="Ano de Fabricação"><Input value={search.ano} onChange={(e) => setSearch({ ...search, ano: e.target.value })} /></Field>
          <Field label="Situação"><Select value={search.situacao} onChange={(e) => setSearch({ ...search, situacao: e.target.value })}><option value="">Todas</option><option>Disponível</option><option>Vendida</option><option>Indisponível</option></Select></Field>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <Button icon={Search}>Pesquisar</Button>
          <Button variant="secondary" icon={Eraser} onClick={() => setSearch({ marca: "", modelo: "", ano: "", situacao: "" })}>Limpar</Button>
          <Button variant="ghost" icon={ArrowLeft} onClick={() => setScreen("listar")}>Voltar</Button>
        </div>

        <div className="mt-8 overflow-hidden rounded-[1.5rem] border border-slate-200">
          <table className="min-w-full divide-y divide-slate-200">
            <thead className="bg-slate-50 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-4 py-3">Marca</th>
                <th className="px-4 py-3">Modelo</th>
                <th className="px-4 py-3">Ano</th>
                <th className="px-4 py-3">Quilometragem</th>
                <th className="px-4 py-3">Valor de Venda</th>
                <th className="px-4 py-3">Situação</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              {filtered.map((m) => (
                <tr key={m.id}>
                  <td className="px-4 py-3 text-sm">{m.marca}</td>
                  <td className="px-4 py-3 text-sm">{m.modelo}</td>
                  <td className="px-4 py-3 text-sm">{m.ano}</td>
                  <td className="px-4 py-3 text-sm">{m.km.toLocaleString("pt-BR")} km</td>
                  <td className="px-4 py-3 text-sm">{currency(m.valorVenda)}</td>
                  <td className="px-4 py-3 text-sm">{m.situacao}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  return shell(
    <div className="rounded-[2rem] bg-white p-6 shadow-sm ring-1 ring-slate-200">
      <h2 className="text-2xl font-bold">Página Principal</h2>
      <p className="mt-2 text-sm text-slate-600">Selecione uma opção no menu lateral.</p>
    </div>
  );
}
