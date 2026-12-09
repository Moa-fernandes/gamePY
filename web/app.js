const ETAPAS = [
  {
    id: "cliente",
    titulo: "1. Conceber o Cliente",
    xp: 100,
    explicacao: "Todo sistema de supermercado comeca definindo o Cliente: sem nome valido ou idade positiva, o cadastro e rejeitado (ERRO em vermelho). Se tiver cadastro fidelidade ou idade >= 60, ganha +5% de desconto.",
    motivo: "Por que validar nome e idade na entrada? Para impedir dados vazios ou valores negativos/zero antes de calcular descontos ou registrar vendas.",
    passos: [
      "A) Limpe o nome com .trim() e garanta que nao esteja vazio.",
      "B) Converta idade para numero inteiro maior que zero.",
      "C) Marque cadastro (fidelidade) e bonus60 (idade >= 60)."
    ],
    codigo: "function criarCliente(nome, idade, cadastro) {\n  const nomeLimpo = String(nome || \"\").trim();\n  if (!nomeLimpo) throw new Error(\"Nome do cliente e obrigatorio!\");\n  const idadeNum = Number(idade);\n  if (!Number.isInteger(idadeNum) || idadeNum <= 0) throw new Error(\"Idade deve ser maior que zero!\");\n  return { cliente: nomeLimpo, idade: idadeNum, cadastro: Boolean(cadastro), bonus60: idadeNum >= 60 };\n}\n\nreturn criarCliente(\"Carlos\", 65, true);"
  },
  {
    id: "arrays-itens",
    titulo: "2. Arrays de Produtos & Subtotal",
    xp: 120,
    explicacao: "Usamos arrays (listas) para guardar produtos e valores da compra. Itens indisponiveis sao ignorados e preco/quantidade <= 0 disparam ERRO.",
    motivo: "Por que usar arrays em vez de variaveis soltas? Porque uma compra tem varios itens e precisamos guardar cada produto e subtotal para exibir no resumo e somar o total.",
    passos: [
      "A) Crie arrays vazios: produtos = [] e valores = [].",
      "B) Ignore produtos indisponiveis; valide preco > 0 e quantidade > 0.",
      "C) Adicione com .push() e some o total da compra."
    ],
    codigo: "function registrarItens(itens) {\n  const produtos = [];\n  const valores = [];\n  for (const item of itens) {\n    if (item.disponivel === false) continue;\n    if (item.quantidade <= 0 || item.preco <= 0) throw new Error(\"Item com quantidade ou preco invalido!\");\n    produtos.push(item.nome);\n    valores.push(Number((item.quantidade * item.preco).toFixed(2)));\n  }\n  const total = Number(valores.reduce((a, b) => a + b, 0).toFixed(2));\n  return { produtos, valores, totalOriginal: total };\n}\n\nreturn registrarItens([\n  { nome: \"Arroz 5kg\", quantidade: 2, preco: 55, disponivel: true },\n  { nome: \"Leite\", quantidade: 1, preco: 8, disponivel: false }\n]);"
  },
  {
    id: "desconto",
    titulo: "3. Motor de Descontos",
    xp: 150,
    explicacao: "O desconto base depende do total (<100 = 0%, 100..199.99 = 5%, >=200 = 10%) e soma +5% se o cliente tiver cadastro ou idade >= 60 (aplicado apenas uma vez).",
    motivo: "Por que centralizar numa funcao com ||? Para evitar repetir if/elif e garantir que cliente cadastrado e 60+ receba +5% uma unica vez.",
    passos: [
      "A) Calcule o desconto base conforme a faixa de valor.",
      "B) Se cadastro ou idade >= 60, adicione +5% uma vez.",
      "C) Calcule o valor final apos o desconto."
    ],
    codigo: "function calcularDesconto(total, idade, cadastro) {\n  let pct = total < 100 ? 0 : (total < 200 ? 5 : 10);\n  if (Boolean(cadastro) || Number(idade) >= 60) pct += 5;\n  const finalValor = Number((total * (1 - pct / 100)).toFixed(2));\n  return { totalOriginal: total, descontoPct: pct, valorFinal: finalValor };\n}\n\nreturn calcularDesconto(220, 62, true);"
  },
  {
    id: "faturamento",
    titulo: "4. Array de Vendas & Encerramento",
    xp: 130,
    explicacao: "Guardamos os valores das vendas num array para consultar quantidade, faturamento total, media e exibir o fechamento do expediente ao encerrar o sistema.",
    motivo: "Por que verificar vendas.length > 0? Para impedir divisao por zero quando nenhuma venda foi realizada ainda e gerar o resumo final no encerramento.",
    passos: [
      "A) Receba o array de vendas realizadas.",
      "B) Se vendas.length === 0, informe que ainda nao ha vendas.",
      "C) No encerramento, mostre Total de vendas, Faturamento final e encerre o loop."
    ],
    codigo: "function encerrarSistema(vendas) {\n  const totalFat = Number(vendas.reduce((a, b) => a + Number(b), 0).toFixed(2));\n  const qtdVendas = vendas.length;\n  const media = qtdVendas > 0 ? Number((totalFat / qtdVendas).toFixed(2)) : 0;\n  return {\n    titulo: \"FECHAMENTO DO EXPEDIENTE\",\n    total_vendas: qtdVendas,\n    faturamento_final: totalFat,\n    media_por_venda: media,\n    status: \"Sistema encerrado com sucesso!\"\n  };\n}\n\nreturn encerrarSistema([170, 142.5, 80]);"
  }
];

let appState = {
  xp: 0,
  concluidas: [],
  atual: "cliente",
  clientes: [],
  vendas: [],
  faturamento: { quantidade_vendas: 0, faturamento_total: 0, media_por_venda: 0 },
  teorias: []
};

try {
  const saved = localStorage.getItem("gamepy_vibrante_v1");
  if (saved) appState = Object.assign(appState, JSON.parse(saved));
} catch (e) {}

function setBanner(msg, tipo) {
  const b = document.getElementById("banner-status");
  b.textContent = msg;
  b.className = "banner " + (tipo || "info");
}

function setOutput(idBox, idTag, texto, tipo) {
  const box = document.getElementById(idBox);
  const tag = document.getElementById(idTag);
  box.textContent = texto;
  box.className = "output " + (tipo || "neutro");
  if (tag) {
    tag.textContent = tipo === "ok" ? "OK" : (tipo === "err" ? "ERRO" : "OUTPUT");
    tag.className = tipo === "ok" ? "tag-ok" : (tipo === "err" ? "tag-err" : "tag-run");
  }
}

function saveLocal() {
  try { localStorage.setItem("gamepy_vibrante_v1", JSON.stringify(appState)); } catch (e) {}
  renderHud();
}

function renderHud() {
  document.getElementById("hud-xp").textContent = String(appState.xp);
  document.getElementById("hud-cli").textContent = String(appState.clientes.length);
  document.getElementById("hud-vendas").textContent = String(appState.faturamento.quantidade_vendas);
  document.getElementById("hud-fat").textContent = "R$ " + Number(appState.faturamento.faturamento_total || 0).toFixed(2).replace(".", ",");
}

function getEtapaAtual() {
  return ETAPAS.find((e) => e.id === appState.atual) || ETAPAS[0];
}

function renderTrilha() {
  const lista = document.getElementById("etapas-lista");
  lista.innerHTML = "";
  ETAPAS.forEach((et) => {
    const feita = appState.concluidas.includes(et.id);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "etapa-btn" + (et.id === appState.atual ? " active" : "") + (feita ? " done" : "");
    btn.textContent = (feita ? "OK  " : "") + et.titulo + " (+" + et.xp + " XP)";
    btn.onclick = () => {
      appState.atual = et.id;
      saveLocal();
      renderTrilha();
      renderEtapa();
      setBanner("Etapa carregada: " + et.titulo, "info");
    };
    lista.appendChild(btn);
  });
}

function renderEtapa() {
  const et = getEtapaAtual();
  document.getElementById("etapa-titulo").textContent = et.titulo + " (+" + et.xp + " XP)";
  document.getElementById("etapa-explicacao").textContent = et.explicacao;
  document.getElementById("etapa-motivo").textContent = et.motivo || "";
  const pBox = document.getElementById("etapa-passos");
  pBox.innerHTML = "";
  et.passos.forEach((p) => {
    const d = document.createElement("div");
    d.className = "passo";
    d.textContent = p;
    pBox.appendChild(d);
  });
  document.getElementById("editor-code").value = et.codigo;
  const feita = appState.concluidas.includes(et.id);
  const btnConcluir = document.getElementById("btn-concluir");
  btnConcluir.disabled = feita;
  btnConcluir.textContent = feita ? "Etapa Concluída (OK)" : "Concluir Etapa (+" + et.xp + " XP)";
}

document.getElementById("btn-rodar").onclick = () => {
  const codigoUsuario = document.getElementById("editor-code").value;
  try {
    const fn = new Function(codigoUsuario);
    const resultado = fn();
    const formatado = typeof resultado === "object" ? JSON.stringify(resultado, null, 2) : String(resultado);
    setOutput("output-box", "out-tag", "SUCESSO (OK)\n\nOutput:\n" + formatado, "ok");
    setBanner("OK: Código executado com sucesso!", "ok");
  } catch (err) {
    setOutput("output-box", "out-tag", "FALHA NA EXECUÇÃO (ERRO)\n\nMotivo: " + err.message, "err");
    setBanner("ERRO: " + err.message, "err");
  }
};

document.getElementById("btn-reset").onclick = () => {
  const et = getEtapaAtual();
  document.getElementById("editor-code").value = et.codigo;
  setOutput("output-box", "out-tag", "Código base restaurado. Clique em Rodar Código.", "neutro");
  setBanner("Código base restaurado para " + et.titulo, "info");
};

document.getElementById("btn-concluir").onclick = () => {
  const et = getEtapaAtual();
  if (!appState.concluidas.includes(et.id)) {
    appState.concluidas.push(et.id);
    appState.xp += et.xp;
    saveLocal();
    renderTrilha();
    renderEtapa();
    setBanner("OK: Etapa concluída! +" + et.xp + " XP adicionados.", "ok");
  }
};

document.querySelectorAll(".tab").forEach((tab) => {
  tab.onclick = () => {
    document.querySelectorAll(".tab").forEach((t) => t.classList.remove("active"));
    document.querySelectorAll(".panel").forEach((p) => p.classList.remove("active"));
    tab.classList.add("active");
    document.getElementById("panel-" + tab.dataset.tab).classList.add("active");
  };
});

function renderClientesBox() {
  const box = document.getElementById("cli-output");
  const sel = document.getElementById("venda-cliente");
  sel.innerHTML = "<option value=''>Cliente Avulso (18 anos, sem cadastro)</option>";
  if (!appState.clientes.length) {
    box.textContent = "Nenhum cliente cadastrado ainda.";
    box.className = "output neutro";
    return;
  }
  box.className = "output ok";
  box.textContent = appState.clientes.map((c, i) => {
    const opt = document.createElement("option");
    opt.value = String(i);
    opt.textContent = `${c.nome} (${c.idade} anos${c.cadastro ? ", Fidelidade" : ""}${c.elegivel_bonus_60 ? ", 60+" : ""})`;
    sel.appendChild(opt);
    return `OK #${i + 1}: ${c.nome} | Idade: ${c.idade} | Cadastro: ${c.cadastro ? "Sim" : "Não"} | Bônus 60+: ${c.elegivel_bonus_60 ? "Sim" : "Não"}`;
  }).join("\n");
}

function renderTeoriasCofre() {
  const box = document.getElementById("teo-lista");
  if (!appState.teorias || !appState.teorias.length) {
    box.textContent = "Nenhuma teoria salva ainda.";
    return;
  }
  box.className = "output ok";
  box.textContent = appState.teorias.map((t, idx) => (
    `${idx + 1}. ${t.titulo} [Tags: ${t.tags}]\n` +
    `   Motivo/Porquê: ${t.motivo || "Organiza a regra e os arrays do sistema."}\n` +
    `   Regra: ${t.conteudo}`
  )).join("\n\n");
}

function lerArquivoComoBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || "").split(",")[1] || "");
    reader.onerror = () => reject(new Error("Falha ao ler o arquivo PDF."));
    reader.readAsDataURL(file);
  });
}

async function zerarContadores() {
  try {
    const r = await fetch("/api/reset", { method: "POST", headers: { "Content-Type": "application/json" }, body: "{}" });
    if (r.ok) {
      const d = await r.json();
      appState.clientes = d.clientes || [];
      appState.vendas = d.vendas || [];
      appState.faturamento = d.faturamento || { quantidade_vendas: 0, faturamento_total: 0, media_por_venda: 0 };
    }
  } catch (e) {
    appState.clientes = [];
    appState.vendas = [];
    appState.faturamento = { quantidade_vendas: 0, faturamento_total: 0, media_por_venda: 0 };
  }
  appState.xp = 0;
  appState.concluidas = [];
  saveLocal();
  renderTrilha();
  renderEtapa();
  renderClientesBox();
  setOutput("venda-output", "vnd-tag", "Contadores zerados. Nenhuma venda registrada.", "neutro");
  setBanner("OK: Contadores de XP, Clientes, Vendas e Faturamento zerados!", "ok");
}

document.getElementById("btn-zerar-tudo").onclick = zerarContadores;

document.getElementById("btn-encerrar-sistema").onclick = () => {
  const qtd = appState.faturamento.quantidade_vendas || 0;
  const fat = Number(appState.faturamento.faturamento_total || 0).toFixed(2);
  document.getElementById("fechamento-resumo").textContent =
    `================================\n` +
    `    FECHAMENTO DO EXPEDIENTE\n` +
    `================================\n` +
    `Total de vendas: ${qtd}\n` +
    `Faturamento final: R$ ${fat}\n` +
    `XP acumulado na sessão: ${appState.xp}\n` +
    `================================\n` +
    `Sistema encerrado com sucesso!`;
  document.getElementById("modal-saida").classList.remove("hidden");
};

document.getElementById("btn-continuar-estudando").onclick = () => {
  document.getElementById("modal-saida").classList.add("hidden");
  setBanner("Que bom que ficou! Vamos continuar aprendendo.", "ok");
};

document.getElementById("btn-zerar-e-sair").onclick = async () => {
  await zerarContadores();
  document.getElementById("modal-saida").classList.add("hidden");
};

document.getElementById("btn-desligar-servidor").onclick = async () => {
  try {
    await fetch("/api/encerrar", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ desligar_servidor: true })
    });
  } catch (e) {}
  document.getElementById("modal-saida").classList.add("hidden");
  setBanner("Sistema encerrado com sucesso! Que pena, já vai embora? Quando quiser volte para aprendermos mais!", "info");
};

async function carregarEstadoServidor() {
  try {
    const r = await fetch("/api/estado");
    if (!r.ok) return;
    const d = await r.json();
    appState.clientes = d.clientes || [];
    appState.vendas = d.vendas || [];
    appState.faturamento = d.faturamento || appState.faturamento;
    appState.teorias = d.teorias || appState.teorias;
    saveLocal();
    renderClientesBox();
    renderTeoriasCofre();
  } catch (e) {
    setBanner("AVISO: Rode python .\\backend\\src\\api.py para conectar ao backend.", "err");
  }
}

document.getElementById("form-cliente").onsubmit = async (ev) => {
  ev.preventDefault();
  const payload = {
    nome: document.getElementById("cli-nome").value.trim(),
    idade: Number(document.getElementById("cli-idade").value),
    cadastro: document.getElementById("cli-fid").checked
  };
  try {
    const r = await fetch("/api/cliente", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
    const d = await r.json();
    if (!d.ok) {
      setOutput("cli-output", "cli-tag", "ERRO: " + d.erro, "err");
      setBanner("ERRO ao criar cliente: " + d.erro, "err");
      return;
    }
    appState.clientes = d.clientes;
    appState.xp += 30;
    saveLocal();
    renderClientesBox();
    ev.target.reset();
    document.getElementById("cli-fid").checked = true;
    setBanner("OK: Cliente criado com sucesso! +30 XP.", "ok");
  } catch (err) {
    setOutput("cli-output", "cli-tag", "ERRO de conexão: " + err.message, "err");
    setBanner("ERRO de conexão ao salvar cliente.", "err");
  }
};

document.getElementById("form-venda").onsubmit = async (ev) => {
  ev.preventDefault();
  const idx = document.getElementById("venda-cliente").value;
  const cli = idx !== "" ? appState.clientes[Number(idx)] : { nome: "Cliente Avulso", idade: 18, cadastro: false };
  const payload = {
    cliente: cli.nome,
    idade: cli.idade,
    cadastro: cli.cadastro,
    produtos: [{ nome: document.getElementById("venda-prod").value.trim(), quantidade: Number(document.getElementById("venda-qtd").value), preco: Number(document.getElementById("venda-preco").value) }]
  };
  try {
    const r = await fetch("/api/venda", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
    const d = await r.json();
    if (!d.ok) {
      setOutput("venda-output", "vnd-tag", "ERRO: " + d.erro, "err");
      setBanner("ERRO na venda: " + d.erro, "err");
      return;
    }
    appState.vendas.push(d.venda);
    appState.faturamento = d.faturamento;
    appState.xp += 40;
    saveLocal();
    const v = d.venda;
    setOutput("venda-output", "vnd-tag", `OK VENDA REGISTRADA\nCliente: ${v.cliente} (${v.idade} anos)\nValor Original: R$ ${Number(v.valor_original).toFixed(2)}\nDesconto Aplicado: ${v.desconto}% (-R$ ${Number(v.valor_desconto).toFixed(2)})\nValor Final: R$ ${Number(v.valor_final).toFixed(2)}`, "ok");
    setBanner("OK: Venda registrada! +40 XP.", "ok");
    ev.target.reset();
    document.getElementById("venda-qtd").value = "2";
  } catch (err) {
    setOutput("venda-output", "vnd-tag", "ERRO de conexão: " + err.message, "err");
    setBanner("ERRO ao comunicar com o backend.", "err");
  }
};

document.getElementById("btn-ler-pdf").onclick = async () => {
  const fileInput = document.getElementById("pdf-arquivo");
  const textoDireto = document.getElementById("pdf-texto").value.trim();
  const arquivo = fileInput.files && fileInput.files[0];

  if (!arquivo && !textoDireto) {
    setOutput("pdf-transcricao", "pdf-tag", "ERRO: Selecione um arquivo PDF ou cole o texto da avaliação.", "err");
    setBanner("ERRO: Nenhum PDF ou texto informado.", "err");
    return;
  }

  try {
    const pdfBase64 = arquivo ? await lerArquivoComoBase64(arquivo) : "";
    const nomeArquivo = arquivo ? arquivo.name : "avaliacao_colada.pdf";
    const r = await fetch("/api/teorias/pdf", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nome_arquivo: nomeArquivo, pdf_base64: pdfBase64, texto_direto: textoDireto })
    });
    const d = await r.json();
    if (!d.ok) {
      setOutput("pdf-transcricao", "pdf-tag", "ERRO: " + d.erro, "err");
      setBanner("ERRO ao ler PDF: " + d.erro, "err");
      return;
    }
    const res = d.resultado;
    appState.teorias = res.teorias || appState.teorias;
    appState.xp += 50;
    saveLocal();
    renderTeoriasCofre();

    const resumoPdf =
      `ARQUIVO: ${res.arquivo} (${res.total_linhas} linhas)\n\n` +
      `TÓPICOS DETECTADOS:\n- ` + (res.topicos_encontrados.length ? res.topicos_encontrados.join("\n- ") : "Requisitos gerais transcritos") +
      `\n\nTRANSCRIÇÃO:\n${res.texto_transcrito}`;

    setOutput("pdf-transcricao", "pdf-tag", resumoPdf, "ok");
    setBanner("OK: PDF transcrito e salvo no Cofre de Teorias! +50 XP.", "ok");
  } catch (err) {
    setOutput("pdf-transcricao", "pdf-tag", "ERRO: " + err.message, "err");
    setBanner("ERRO ao processar PDF: " + err.message, "err");
  }
};

document.getElementById("form-teoria").onsubmit = async (ev) => {
  ev.preventDefault();
  const payload = {
    titulo: document.getElementById("teo-titulo").value.trim(),
    tags: document.getElementById("teo-tags").value.trim(),
    motivo: document.getElementById("teo-motivo").value.trim(),
    conteudo: document.getElementById("teo-conteudo").value.trim(),
    codigo: document.getElementById("teo-codigo").value.trim()
  };
  try {
    const r = await fetch("/api/teorias", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
    const d = await r.json();
    if (!d.ok) {
      setBanner("ERRO ao guardar teoria: " + d.erro, "err");
      return;
    }
    appState.teorias = d.teorias;
    appState.xp += 35;
    saveLocal();
    renderTeoriasCofre();
    ev.target.reset();
    setBanner("OK: Teoria guardada permanentemente no Cofre! +35 XP.", "ok");
  } catch (err) {
    setBanner("ERRO ao salvar teoria: " + err.message, "err");
  }
};

document.getElementById("btn-aplicar-teoria").onclick = () => {
  const problema = document.getElementById("teo-problema").value.trim();
  if (!problema) {
    setOutput("teo-plano", "teo-tag", "ERRO: Digite um problema de negócio antes de aplicar.", "err");
    setBanner("ERRO: Descreva o problema de negócio.", "err");
    return;
  }
  const termos = problema.toLowerCase().split(/[^a-z0-9à-ú]+/).filter((p) => p.length >= 3);
  const ranqueadas = (appState.teorias || []).map((t) => {
    const texto = `${t.titulo} ${t.tags} ${t.motivo || ""} ${t.conteudo}`.toLowerCase();
    const score = termos.reduce((acc, w) => acc + (texto.includes(w) ? 1 : 0), 0);
    return { score, t };
  }).sort((a, b) => b.score - a.score);

  const usadas = ranqueadas.filter((x) => x.score > 0).map((x) => x.t);
  const escolhidas = usadas.length ? usadas : (appState.teorias || []).slice(0, 2);

  const plano = escolhidas.map((t, i) => (
    `${i + 1}. [${t.titulo}]\n` +
    `   Motivo / Porquê: ${t.motivo || "Organiza a responsabilidade e evita erros."}\n` +
    `   Regra: ${t.conteudo}`
  )).join("\n\n");

  const codigoGerado =
    `# Arrays principais do sistema\n` +
    `produtos_compra = []\n` +
    `valores_compra = []\n` +
    `vendas_realizadas = []\n\n` +
    escolhidas.map((t) => `# Teoria: ${t.titulo}\n# Motivo: ${t.motivo || "Reutilização e clareza"}\n${t.codigo || "def resolver_regra(entrada):\n    return entrada"}`).join("\n\n");

  setOutput("teo-plano", "teo-tag", "PROBLEMA: " + problema + "\n\n" + plano, "ok");
  document.getElementById("teo-codigo-out").textContent = codigoGerado;
  document.getElementById("teo-codigo-out").className = "output run";
  setBanner("OK: Teorias lidas, motivos exibidos e código com arrays gerado!", "ok");
};

renderHud();
renderTrilha();
renderEtapa();
renderClientesBox();
renderTeoriasCofre();
carregarEstadoServidor();
