import { useEffect, useState } from "react";
import "./index.css";

function hoje() {
  return new Date().toLocaleDateString("sv-Se");
}

function App() {
  const [registro, setRegistros] = useState(() => {
    const salvos = localStorage.getItem("registro");
    return salvos ? JSON.parse(salvos) : [];
  });

  const [form, setForm] = useState({
    data: hoje(),
    matricula: registro.at(-1)?.matricula ?? "",
    km: "",
    observacao: "",
  });

  useEffect(() => {
    localStorage.setItem("registro", JSON.stringify(registro));
  }, [registro]);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function salvar(e) {
    e.preventDefault();
    const novoRegistro = {
      ...form,
      matricula: form.matricula.trim().toUpperCase(),
      km: Number(form.km),
      id: Date.now(),
    };
    setRegistros([...registro, novoRegistro]);
    setForm({
      ...form,
      km: "",
      observacao: "",
    });
  }
  return (
    <main className="min-h-dvh w-full bg-black">
      <div className=" mx-auto min-h-dvh w-full  max-w-120  shadow-xl">
        <header className="px-4 py-5 mx-auto text-white text-center">
          <h1 className="text-2xl font-bold">Folhas de KMS Makro</h1>
        </header>

        {/* conteudo */}

        <form onSubmit={salvar}>
          <section className="text-white space-y-4 px-4 pb-10">
            <div className=" flex flex-col rounded-2xl bg-slate-900 p-5 gap-4">
              <p className="text-lg text-slate-300">Gestão de quilómetros</p>

              <p className="text-sm ">Data</p>
              <input
                name="data"
                value={form.data}
                onChange={handleChange}
                required
                type="date"
                className=" text-lg font-bold rounded-lg p-3 bg-slate-800"
              />
              <p className="text-sm">Matrícula</p>
              <input
                name="matricula"
                value={form.matricula}
                onChange={handleChange}
                required
                type="text"
                className="font-bold rounded-lg p-3 bg-slate-800 uppercase"
                placeholder="Ex: AA-00-BB"
              />
              <label htmlFor="km" className="text-sm">
                Kms
              </label>
              <input
                id="km"
                name="km"
                value={form.km}
                onChange={handleChange}
                required
                type="text"
                inputMode="numeric"
                placeholder="Ex: 500000"
                pattern="[0-9]*"
                className="rounded-lg bg-slate-800 p-3 font-bold text-lg "
              />

              <p className="text-sm">Observação (opcional)</p>
              <input
                name="observacao"
                value={form.observacao}
                onChange={handleChange}
                type="text"
                className="font-bold rounded-lg p-3 bg-slate-800"
                placeholder="Informações adicionais..."
              />
            </div>
          </section>

          <div className="grid grid-cols-2 gap-2 px-4 ">
            <button
              type="submit"
              className=" rounded-lg bg-blue-600 p-2 text-base font-semibold text-white "
            >
              Novo registro
            </button>
            <button
              type="button"
              className=" rounded-lg bg-red-900 p-4 text-base font-semibold text-white "
            >
              Gerar Pdf
            </button>
          </div>
        </form>
        <ul className="space-y-2 px-4 py-6 text-white">
          {registro.map((r) => (
            <li key={r.id} className="rounded-lg bg-slate-900 p-3">
              <p className=" font-bold">
                {r.data} | {r.matricula} | {r.km}
              </p>
              {r.observacao && (
                <p className="text-sm text-slate-400">{r.observacao}</p>
              )}
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}

export default App;
