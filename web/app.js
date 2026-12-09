const ETAPAS = [
  {
    id: "cliente",
    titulo: "1. Conceber o Cliente",
    xp: 100,
    explicacao: "Todo sistema de supermercado comeca definindo o Cliente: sem nome valido ou idade positiva, o cadastro e rejeitado (ERRO em vermelho). Se tiver cadastro fidelidade ou idade >= 60, ganha +5% de desconto.",
    passos: [
      "A) Limpe o nome com .trim() e garanta que nao esteja vazio.",
      "B) Converta idade para numero inteiro maior que zero.",
      "C) Marque cadastro (fidelidade) e bonus60 (idade >= 60)."
    ],
    codigo: "function criarCliente(nome, idade, cadastro) {\n  const nomeLimpo = String(nome || \"\").trim();\n  if (!nomeLimpo) throw new Error(\"Nome do cliente e obrigatorio!\");\n  const idadeNum = Number(idade);\n  if (!Number.isInteger(idadeNum) || idadeNum <= 0) throw new Error(\"Idade deve ser maior que zero!\");\n  return { cliente: nomeLimpo, idade: idadeNum, cadastro: Boolean(cadastro), bonus60: idadeNum >= 60 };\n}\n\nreturn criarCliente(\"Carlos\", 65, true);"
  },
  {
    id: "subtotal",
    titulo: "2. Subtotal dos Itens",
    xp: 120,
    explicacao: "Antes de aplicar desconto, cada item da compra calcula preco * quantidade. Se quantidade ou preco forem <= 0, dispara ERRO.",
    passos: [
      "A) Valide quantidade >= 1 e preco > 0 em cada item.",
      "B) Multiplique preco * quantidade.",
      "C) Some todos os subtotais no valor original da compra."
    ],
    codigo: "function calcularSubtotal(itens) {\n  let total = 0;\n  for (const item of itens) {\n    if (item.quantidade <= 0 || item.preco <= 0) throw new Error(\"Item com quantidade ou preco invalido!\");\n    total += item.quantidade * item.preco;\n  }\n  return Number(total.toFixed(2));\n}\n\nreturn calcularSubtotal([{ nome: \"Arroz\", quantidade: 2, preco: 55 }]);"
  },
  {
    id: "desconto",
    titulo: "3. Motor de Descontos",
    xp: 150,
    explicacao: "O desconto base depende do total (<100 = 0%, 100..199.99 = 5%, >=200 = 10%) e soma +5% se o cliente tiver cadastro ou idade >= 60.",
    passos: [
      "A) Calcule o desconto base conforme a faixa de valor.",
      "B) Se cadastro ou idade >= 60, adicione +5%.",
      "C) Calcule o valor final apos o desconto."
    ],
    codigo: "function calcularDesconto(total, idade, cadastro) {\n  let pct = total < 100 ? 0 : (total < 200 ? 5 : 10);\n  if (Boolean(cadastro) || Number(idade) >= 60) pct += 5;\n  const finalValor = Number((total * (1 - pct / 100)).toFixed(2));\n  return { totalOriginal: total, descontoPct: pct, valorFinal: finalValor };\n}\n\nreturn calcularDesconto(220, 62, true);"
  },
  {
    id: "faturamento",
    titulo: "4. Faturamento & Media",
    xp: 130,
    explicacao: "Para consultar o faturamento sem quebrar quando ha 0 vendas, a media por venda so divide quando quantidade_vendas > 0.",
    passos: [
      "A) Receba quantidade_vendas e faturamento_total.",
      "B) Se quantidade_vendas <= 0, retorne media 0.",
      "C) Caso contrario, retorne faturamento_total / quantidade_vendas."
    ],
    codigo: "function resumoCaixa(qtdVendas, totalFat) {\n  if (qtdVendas < 0 || totalFat < 0) throw new Error(\"Valores nao podem ser negativos!\");\n  const media = qtdVendas > 0 ? Number((totalFat / qtdVendas).toFixed(2)) : 0;\n  return { quantidade_vendas: qtdVendas, faturamento_total: totalFat, media_por_venda: media };\n}\n\nreturn resumoCaixa(4, 520);"
  }
];

const QUIZ_TRILHA = [
  {
    pergunta: "1. O que acontece se o nome do cliente vier vazio ou a idade for menor/igual a zero?",
    opcoes: [
      "O cadastro é rejeitado com erro de validação",
      "A idade vira 18 automaticamente sem aviso",
      "A venda é concluída com 20% de desconto"
    ],
    correta: 0,
    explicacaoErro: "Entradas inválidas (nome vazio ou idade <= 0) devem ser bloqueadas na validação para não corromper o cadastro."
  },
  {
    pergunta: "2. Como é calculado o subtotal de um item na compra?",
    opcoes: [
      "Somando preço + quantidade",
      "Multiplicando preço * quantidade",
      "Dividindo o total pela idade do cliente"
    ],
    correta: 1,
    explicacaoErro: "O subtotal de cada item é o preço unitário multiplicado pela quantidade comprada (preco * quantidade)."
  },
  {
    pergunta: "3. Qual desconto base se aplica a uma compra de R$ 150,00?",
    opcoes: [
      "0%",
      "5%",
      "10%"
    ],
    correta: 1,
    explicacaoErro: "Compras entre R$ 100,00 e R$ 199,99 têm 5% de desconto base."
  },
  {
    pergunta: "4. Um cliente de 65 anos com cadastro fidelidade ganha quantos bônus extras (+5%)?",
    opcoes: [
      "+5% aplicado uma única vez",
      "+10% somando os dois bônus separadamente",
      "Nenhum bônus extra"
    ],
    correta: 0,
    explicacaoErro: "A regra aplica +5% uma única vez quando o cliente tem cadastro OU idade >= 60."
  },
  {
    pergunta: "5. Por que verificamos quantidade_vendas > 0 antes de calcular a média do faturamento?",
    opcoes: [
      "Para evitar divisão por zero quando não há vendas",
      "Para transformar o valor em texto",
      "Para apagar o histórico de vendas"
    ],
    correta: 0,
    explicacaoErro: "Quando quantidade_vendas é 0, a média deve retornar 0 para evitar divisão por zero."
  }
];

const AULA_SQL = {
  porQue: "Por que aprender banco e SQL? Porque arrays e variáveis na memória somem quando o programa fecha. O banco guarda os dados de forma organizada e duradoura.",
  params: {
    host: "127.0.0.1 (localhost)",
    porta: 3303,
    usuario: "root",
    senha_exemplo: "alunolab",
    banco: "gamepy_supermercado",
    conexao_ativa: false
  },
  passos: [
    "1. Entenda os dados de conexão: endereço (host), porta (3303), usuário ('root'), senha ('alunolab') e nome do banco.",
    "2. Abra uma sessão/conexão e garanta que o banco exista antes de criar tabelas.",
    "3. Escolha tipos de dados corretos para cada coluna (texto, inteiro, moeda com DECIMAL, sim/não).",
    "4. Pratique lendo o que cada comando SQL faz antes de executar no seu ambiente."
  ],
  scriptModelo: `CREATE DATABASE IF NOT EXISTS gamepy_supermercado\n  DEFAULT CHARACTER SET utf8mb4;\n\nUSE gamepy_supermercado;\n\nCREATE TABLE IF NOT EXISTS clientes (\n  id INT AUTO_INCREMENT PRIMARY KEY,\n  nome VARCHAR(120) NOT NULL,\n  idade INT NOT NULL,\n  cadastro TINYINT(1) NOT NULL DEFAULT 0,\n  criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP\n);\n\nCREATE TABLE IF NOT EXISTS vendas (\n  id INT AUTO_INCREMENT PRIMARY KEY,\n  cliente_nome VARCHAR(120) NOT NULL,\n  valor_original DECIMAL(10, 2) NOT NULL,\n  desconto_pct DECIMAL(5, 2) NOT NULL,\n  valor_final DECIMAL(10, 2) NOT NULL,\n  criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP\n);`,
  comandos: [
    {
      comando: "CREATE DATABASE IF NOT EXISTS gamepy_supermercado;",
      oQueFaz: "Cria o banco de dados (schema) chamado gamepy_supermercado.",
      porQue: "IF NOT EXISTS evita erro caso o banco já tenha sido criado antes."
    },
    {
      comando: "USE gamepy_supermercado;",
      oQueFaz: "Seleciona o banco gamepy_supermercado como o banco ativo.",
      porQue: "Garante que as próximas tabelas e consultas sejam feitas no banco certo."
    },
    {
      comando: "CREATE TABLE IF NOT EXISTS clientes (...);",
      oQueFaz: "Cria uma tabela com colunas tipadas para guardar clientes.",
      porQue: "Organiza informações em linhas e colunas em vez de deixar dados soltos."
    },
    {
      comando: "id INT AUTO_INCREMENT PRIMARY KEY",
      oQueFaz: "Cria um identificador numérico inteiro que cresce sozinho (1, 2, 3...) e identifica cada linha sem repetir.",
      porQue: "Cada cliente ou venda precisa de um identificador único para não haver ambiguidade."
    },
    {
      comando: "DECIMAL(10, 2), VARCHAR(120), TINYINT(1), TIMESTAMP",
      oQueFaz: "DECIMAL(10,2) guarda valores em reais com 2 casas; VARCHAR guarda texto; TINYINT(1) guarda 0/1; TIMESTAMP guarda data e hora.",
      porQue: "Usar o tipo certo evita erro de arredondamento em dinheiro e mantém registro de horário."
    },
    {
      comando: "INSERT INTO / SELECT / DELETE",
      oQueFaz: "INSERT grava novas linhas; SELECT lê/consulta linhas; DELETE apaga linhas.",
      porQue: "São os comandos fundamentais para salvar, consultar e limpar dados no banco."
    }
  ]
};

const QUIZ_SQL = [
  {
    pergunta: "1. Qual comando cria o banco de dados sem gerar erro se ele já existir?",
    opcoes: [
      "CREATE DATABASE IF NOT EXISTS gamepy_supermercado;",
      "DROP DATABASE gamepy_supermercado;",
      "SELECT DATABASE FROM clientes;"
    ],
    correta: 0,
    explicacaoErro: "CREATE DATABASE IF NOT EXISTS cria o banco apenas se ele ainda não existir."
  },
  {
    pergunta: "2. Para que serve o comando USE gamepy_supermercado?",
    opcoes: [
      "Apagar todas as tabelas do servidor",
      "Selecionar o banco de dados ativo para os próximos comandos",
      "Reiniciar a porta 3303 do MySQL"
    ],
    correta: 1,
    explicacaoErro: "USE define qual banco de dados será o alvo padrão das tabelas e consultas seguintes."
  },
  {
    pergunta: "3. O que faz id INT AUTO_INCREMENT PRIMARY KEY?",
    opcoes: [
      "Gera automaticamente um identificador único e crescente para cada registro",
      "Formata o valor monetário em reais",
      "Bloqueia a inserção de textos"
    ],
    correta: 0,
    explicacaoErro: "PRIMARY KEY identifica cada linha e AUTO_INCREMENT gera o próximo número automaticamente."
  },
  {
    pergunta: "4. Qual tipo de dado é mais indicado para valores em dinheiro com centavos?",
    opcoes: [
      "DECIMAL(10, 2)",
      "TINYINT(1)",
      "VARCHAR(10)"
    ],
    correta: 0,
    explicacaoErro: "DECIMAL(10, 2) guarda valores decimais exatos com duas casas para dinheiro."
  },
  {
    pergunta: "5. Quais comandos representam inserir, consultar e apagar registros respectivamente?",
    opcoes: [
      "INSERT INTO, SELECT e DELETE",
      "USE, CREATE e SHOW",
      "ALTER, DROP e GRANT"
    ],
    correta: 0,
    explicacaoErro: "INSERT INTO insere, SELECT consulta e DELETE apaga registros da tabela."
  }
];

const LETRAS = ["A", "B", "C"];

let appState = {
  xp: 0,
  concluidas: [],
  atual: "cliente",
  clientes: [],
  vendas: [],
  faturamento: { quantidade_vendas: 3, faturamento_total: 891.0, media_por_venda: 297.0 },
  teorias: [],
  xpPremiadoPorQuestao: {},
  bonusQuizPremiado: {},
  quizEncerrado: {}
};

try {
  const saved = localStorage.getItem("gamepy_vibrante_v5");
  if (saved) appState = Object.assign(appState, JSON.parse(saved));
} catch (e) {}

function setBanner(msg, tipo) {
  const b = document.getElementById("banner-status");
  if (!b) return;
  b.textContent = msg;
  b.className = "banner " + (tipo || "info");
}

function setOutput(idBox, idTag, texto, tipo) {
  const box = document.getElementById(idBox);
  const tag = document.getElementById(idTag);
  if (box) {
    box.textContent = texto;
    box.className = "output " + (tipo || "neutro");
  }
  if (tag) {
    tag.textContent = tipo === "ok" ? "OK" : (tipo === "err" ? "ERRO" : "OUTPUT");
    tag.className = tipo === "ok" ? "tag-ok" : (tipo === "err" ? "tag-err" : "tag-run");
  }
}

function saveLocal() {
  try { localStorage.setItem("gamepy_vibrante_v5", JSON.stringify(appState)); } catch (e) {}
  renderHud();
}

function renderHud() {
  const qtdClientes = appState.clientes.length > 0 ? appState.clientes.length : 2;
  const qtdVendas = appState.faturamento && typeof appState.faturamento.quantidade_vendas === "number"
    ? appState.faturamento.quantidade_vendas
    : 3;
  const totalFat = appState.faturamento && typeof appState.faturamento.faturamento_total === "number"
    ? appState.faturamento.faturamento_total
    : 891.0;

  document.getElementById("hud-xp").textContent = String(appState.xp || 0);
  document.getElementById("hud-cli").textContent = String(qtdClientes);
  document.getElementById("hud-vendas").textContent = String(qtdVendas);
  document.getElementById("hud-fat").textContent = "R$ " + Number(totalFat).toFixed(2).replace(".", ",");
}

function ativarModulo(tabId) {
  document.querySelectorAll(".side-btn").forEach((b) => {
    b.classList.toggle("active", b.dataset.tab === tabId);
  });
  document.querySelectorAll(".panel").forEach((p) => {
    if (p.id === "panel-" + tabId) {
      p.classList.remove("hidden");
    } else {
      p.classList.add("hidden");
    }
  });
  const btnAtivo = document.querySelector(`.side-btn[data-tab="${tabId}"]`);
  if (btnAtivo) {
    setBanner("Módulo ativo: " + btnAtivo.textContent.trim(), "info");
  }
}

document.querySelectorAll(".side-btn").forEach((btn) => {
  btn.addEventListener("click", () => ativarModulo(btn.dataset.tab));
});

function zerarXp() {
  appState.xp = 0;
  appState.concluidas = [];
  appState.xpPremiadoPorQuestao = {};
  appState.bonusQuizPremiado = {};
  saveLocal();
  renderTrilha();
  renderEtapa();
  setBanner("OK: XP zerado com sucesso!", "ok");
}

function zerarFaturamento() {
  appState.vendas = [];
  appState.faturamento = { quantidade_vendas: 0, faturamento_total: 0, media_por_venda: 0 };
  saveLocal();
  setOutput("venda-output", "vnd-tag", "Faturamento zerado. Nenhuma venda registrada.", "neutro");
  setBanner("OK: Faturamento e vendas zerados!", "ok");
}

function zerarTudo() {
  appState.xp = 0;
  appState.concluidas = [];
  appState.clientes = [];
  appState.vendas = [];
  appState.faturamento = { quantidade_vendas: 0, faturamento_total: 0, media_por_venda: 0 };
  appState.xpPremiadoPorQuestao = {};
  appState.bonusQuizPremiado = {};
  saveLocal();
  renderTrilha();
  renderEtapa();
  renderClientesBox();
  setOutput("venda-output", "vnd-tag", "Contadores zerados. Nenhuma venda registrada.", "neutro");
  setBanner("OK: XP, clientes, vendas e faturamento zerados!", "ok");
}

document.getElementById("btn-zerar-xp").addEventListener("click", zerarXp);
document.getElementById("btn-zerar-fat").addEventListener("click", zerarFaturamento);
document.getElementById("btn-zerar-tudo").addEventListener("click", zerarTudo);

document.getElementById("btn-encerrar-sistema").addEventListener("click", () => {
  const qtd = appState.faturamento.quantidade_vendas || 0;
  const fat = Number(appState.faturamento.faturamento_total || 0).toFixed(2);
  document.getElementById("fechamento-resumo").textContent =
    `================================\n` +
    `    FECHAMENTO DO EXPEDIENTE\n` +
    `================================\n` +
    `Total de vendas: ${qtd}\n` +
    `Faturamento final: R$ ${fat}\n` +
    `XP acumulado: ${appState.xp}\n` +
    `================================\n` +
    `Sistema encerrado com sucesso!`;
  document.getElementById("modal-saida").classList.remove("hidden");
});

document.getElementById("btn-continuar-estudando").addEventListener("click", () => {
  document.getElementById("modal-saida").classList.add("hidden");
  setBanner("Que bom que ficou! Vamos continuar aprendendo.", "ok");
});

document.getElementById("btn-zerar-na-saida").addEventListener("click", () => {
  zerarTudo();
  document.getElementById("modal-saida").classList.add("hidden");
});

document.getElementById("btn-fechar-janela").addEventListener("click", () => {
  document.getElementById("modal-saida").classList.add("hidden");
  setBanner("Que pena, já vai embora? Quando quiser volte para aprendermos mais!", "info");
});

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
    btn.textContent = (feita ? "OK • " : "") + et.titulo + " (+" + et.xp + " XP)";
    btn.addEventListener("click", () => {
      appState.atual = et.id;
      saveLocal();
      renderTrilha();
      renderEtapa();
      setBanner("Etapa carregada: " + et.titulo, "info");
    });
    lista.appendChild(btn);
  });
}

function renderEtapa() {
  const et = getEtapaAtual();
  document.getElementById("etapa-titulo").textContent = et.titulo + " (+" + et.xp + " XP)";
  document.getElementById("etapa-explicacao").textContent = et.explicacao;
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

function renderQuiz(containerId, prefixo, perguntas) {
  const box = document.getElementById(containerId);
  if (!box) return;
  box.innerHTML = "";
  perguntas.forEach((item, qIdx) => {
    const card = document.createElement("div");
    card.className = "quiz-item";
    card.id = `${prefixo}-card-${qIdx}`;

    const qTitle = document.createElement("div");
    qTitle.className = "font-bold text-slate-100 text-sm mb-2";
    qTitle.textContent = item.pergunta;
    card.appendChild(qTitle);

    item.opcoes.forEach((optTexto, oIdx) => {
      const label = document.createElement("label");
      label.className = "quiz-opt";

      const radio = document.createElement("input");
      radio.type = "radio";
      radio.name = `${prefixo}_q_${qIdx}`;
      radio.value = String(oIdx);

      const span = document.createElement("span");
      span.textContent = `${LETRAS[oIdx]}) ${optTexto}`;

      label.appendChild(radio);
      label.appendChild(span);
      card.appendChild(label);
    });

    box.appendChild(card);
  });
}

function limparQuiz(prefixo, perguntas, resultadoId, tagId, revisaoId, textoPadrao) {
  appState.quizEncerrado[prefixo] = false;
  saveLocal();
  perguntas.forEach((_, qIdx) => {
    document.querySelectorAll(`input[name="${prefixo}_q_${qIdx}"]`).forEach((r) => { r.checked = false; });
    const card = document.getElementById(`${prefixo}-card-${qIdx}`);
    if (card) card.classList.remove("certa", "errada");
  });
  document.getElementById(revisaoId).innerHTML = "";
  setOutput(resultadoId, tagId, textoPadrao, "neutro");
  setBanner("Respostas do quiz limpas. Pronto para responder novamente!", "info");
}

function mostrarPontuacaoEErros(prefixo, perguntas, resultadoId, tagId, revisaoId, tituloQuiz, encerrando = false) {
  let acertos = 0;
  let xpGanho = 0;
  const errosList = [];
  const acertosList = [];
  const revisaoBox = document.getElementById(revisaoId);
  revisaoBox.innerHTML = "";

  perguntas.forEach((item, qIdx) => {
    const marcada = document.querySelector(`input[name="${prefixo}_q_${qIdx}"]:checked`);
    const escolha = marcada ? Number(marcada.value) : -1;
    const card = document.getElementById(`${prefixo}-card-${qIdx}`);
    if (card) card.classList.remove("certa", "errada");

    const chaveQuestao = `${prefixo}_q_${qIdx}`;
    const rev = document.createElement("div");

    if (escolha === item.correta) {
      acertos += 1;
      if (card) card.classList.add("certa");
      if (!appState.xpPremiadoPorQuestao[chaveQuestao]) {
        appState.xpPremiadoPorQuestao[chaveQuestao] = true;
        xpGanho += 25;
      }
      acertosList.push(`Questão ${qIdx + 1}`);
      rev.className = "revisao-card acerto";
      rev.innerHTML = `<strong>Questão ${qIdx + 1} • Certa (${LETRAS[item.correta]})</strong>: ${item.opcoes[item.correta]}`;
    } else {
      if (card) card.classList.add("errada");
      const marcadaTexto = escolha >= 0 ? `${LETRAS[escolha]}) ${item.opcoes[escolha]}` : "Não respondida";
      const certaTexto = `${LETRAS[item.correta]}) ${item.opcoes[item.correta]}`;
      errosList.push(`Questão ${qIdx + 1}`);
      rev.className = "revisao-card erro";
      rev.innerHTML =
        `<strong>Questão ${qIdx + 1} • Onde errou</strong><br/>` +
        `Sua resposta: ${marcadaTexto}<br/>` +
        `Resposta correta: <strong>${certaTexto}</strong><br/>` +
        `Motivo: ${item.explicacaoErro}`;
    }

    revisaoBox.appendChild(rev);
  });

  if (acertos === perguntas.length && !appState.bonusQuizPremiado[prefixo]) {
    appState.bonusQuizPremiado[prefixo] = true;
    xpGanho += 50;
  }

  if (xpGanho > 0) {
    appState.xp = (appState.xp || 0) + xpGanho;
  }

  if (encerrando) {
    appState.quizEncerrado[prefixo] = true;
  }

  saveLocal();

  const ondeErrouTexto = errosList.length ? errosList.join(", ") : "Nenhuma questão errada (gabarito completo!)";
  const acertosTexto = acertosList.length ? acertosList.join(", ") : "Nenhuma";
  const statusQuiz = encerrando ? "QUIZ ENCERRADO" : "PONTUAÇÃO & REVISÃO";

  setOutput(
    resultadoId,
    tagId,
    `${tituloQuiz} — ${statusQuiz}\n` +
      `Pontuação: ${acertos} / ${perguntas.length} (${Math.round((acertos / perguntas.length) * 100)}%)\n` +
      `XP recebido: +${xpGanho} XP\n` +
      `Acertou: ${acertosTexto}\n` +
      `Onde errou: ${ondeErrouTexto}`,
    acertos === perguntas.length ? "ok" : "err"
  );

  setBanner(
    `${tituloQuiz}: Pontuação ${acertos}/${perguntas.length} • Onde errou: ${ondeErrouTexto}.`,
    acertos === perguntas.length ? "ok" : "info"
  );
}

function renderAulaSql() {
  document.getElementById("sql-por-que").textContent = AULA_SQL.porQue;
  document.getElementById("sql-params-box").textContent = JSON.stringify(AULA_SQL.params, null, 2);
  document.getElementById("sql-script-modelo").textContent = AULA_SQL.scriptModelo;

  const passosBox = document.getElementById("sql-passos-box");
  passosBox.innerHTML = "";
  AULA_SQL.passos.forEach((p) => {
    const div = document.createElement("div");
    div.className = "passo";
    div.textContent = p;
    passosBox.appendChild(div);
  });

  const listaCmd = document.getElementById("sql-comandos-lista");
  listaCmd.innerHTML = "";
  AULA_SQL.comandos.forEach((item, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "sql-cmd-btn" + (idx === 0 ? " active" : "");
    btn.textContent = item.comando;
    btn.addEventListener("click", () => {
      document.querySelectorAll(".sql-cmd-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      setOutput(
        "sql-detalhe-out",
        "sql-detalhe-tag",
        `COMANDO SQL:\n${item.comando}\n\nO QUE ELE FAZ:\n${item.oQueFaz}\n\nPOR QUE USAR:\n${item.porQue}\n\n(Modo estudo: sem conexão ativa com banco de dados)`,
        "ok"
      );
    });
    listaCmd.appendChild(btn);
  });

  const primeiro = AULA_SQL.comandos[0];
  setOutput(
    "sql-detalhe-out",
    "sql-detalhe-tag",
    `COMANDO SQL:\n${primeiro.comando}\n\nO QUE ELE FAZ:\n${primeiro.oQueFaz}\n\nPOR QUE USAR:\n${primeiro.porQue}\n\n(Modo estudo: sem conexão ativa com banco de dados)`,
    "ok"
  );
}

document.getElementById("btn-pontuacao-trilha").addEventListener("click", () => {
  mostrarPontuacaoEErros("trilha", QUIZ_TRILHA, "quiz-trilha-resultado", "quiz-trilha-tag", "quiz-trilha-revisao", "QUIZ DA TRILHA DE CONCEPÇÃO", false);
});

document.getElementById("btn-encerrar-trilha").addEventListener("click", () => {
  mostrarPontuacaoEErros("trilha", QUIZ_TRILHA, "quiz-trilha-resultado", "quiz-trilha-tag", "quiz-trilha-revisao", "QUIZ DA TRILHA DE CONCEPÇÃO", true);
});

document.getElementById("btn-limpar-quiz-trilha").addEventListener("click", () => {
  limparQuiz("trilha", QUIZ_TRILHA, "quiz-trilha-resultado", "quiz-trilha-tag", "quiz-trilha-revisao", 'Responda as 5 perguntas acima e clique em "Mostrar Pontuação & Onde Errou".');
});

document.getElementById("btn-pontuacao-sql").addEventListener("click", () => {
  mostrarPontuacaoEErros("sql", QUIZ_SQL, "quiz-sql-resultado", "quiz-sql-tag", "quiz-sql-revisao", "QUIZ DE CONEXÃO & SQL", false);
});

document.getElementById("btn-encerrar-sql").addEventListener("click", () => {
  mostrarPontuacaoEErros("sql", QUIZ_SQL, "quiz-sql-resultado", "quiz-sql-tag", "quiz-sql-revisao", "QUIZ DE CONEXÃO & SQL", true);
});

document.getElementById("btn-limpar-quiz-sql").addEventListener("click", () => {
  limparQuiz("sql", QUIZ_SQL, "quiz-sql-resultado", "quiz-sql-tag", "quiz-sql-revisao", 'Responda as 5 perguntas acima e clique em "Mostrar Pontuação & Onde Errou".');
});

document.getElementById("btn-rodar").addEventListener("click", () => {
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
});

document.getElementById("btn-reset").addEventListener("click", () => {
  const et = getEtapaAtual();
  document.getElementById("editor-code").value = et.codigo;
  setOutput("output-box", "out-tag", 'Código base restaurado. Clique em "Rodar Código".', "neutro");
  setBanner("Código base restaurado para " + et.titulo, "info");
});

document.getElementById("btn-concluir").addEventListener("click", () => {
  const et = getEtapaAtual();
  if (!appState.concluidas.includes(et.id)) {
    appState.concluidas.push(et.id);
    appState.xp = (appState.xp || 0) + et.xp;
    saveLocal();
    renderTrilha();
    renderEtapa();
    setBanner("OK: Etapa concluída! +" + et.xp + " XP adicionados.", "ok");
  }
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
  box.textContent = appState.teorias.map((t, idx) => `${idx + 1}. ${t.titulo} [Tags: ${t.tags}]\n   Regra: ${t.conteudo}`).join("\n\n");
}

async function carregarEstadoServidor() {
  try {
    const r = await fetch("/api/estado");
    if (!r.ok) return;
    const d = await r.json();
    if (Array.isArray(d.clientes) && d.clientes.length) appState.clientes = d.clientes;
    if (Array.isArray(d.vendas) && d.vendas.length) appState.vendas = d.vendas;
    if (d.faturamento && d.faturamento.quantidade_vendas > 0) appState.faturamento = d.faturamento;
    if (Array.isArray(d.teorias) && d.teorias.length) appState.teorias = d.teorias;
    saveLocal();
    renderClientesBox();
    renderTeoriasCofre();
  } catch (e) {}
}

document.getElementById("form-cliente").addEventListener("submit", async (ev) => {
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
    appState.xp = (appState.xp || 0) + 30;
    saveLocal();
    renderClientesBox();
    ev.target.reset();
    document.getElementById("cli-fid").checked = true;
    setBanner("OK: Cliente criado com sucesso! +30 XP.", "ok");
  } catch (err) {
    setOutput("cli-output", "cli-tag", "ERRO de conexão: " + err.message, "err");
  }
});

document.getElementById("form-venda").addEventListener("submit", async (ev) => {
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
    appState.xp = (appState.xp || 0) + 40;
    saveLocal();
    const v = d.venda;
    setOutput("venda-output", "vnd-tag", `OK VENDA REGISTRADA\nCliente: ${v.cliente} (${v.idade} anos)\nValor Original: R$ ${Number(v.valor_original).toFixed(2)}\nDesconto Aplicado: ${v.desconto}% (-R$ ${Number(v.valor_desconto).toFixed(2)})\nValor Final: R$ ${Number(v.valor_final).toFixed(2)}`, "ok");
    setBanner("OK: Venda registrada! +40 XP.", "ok");
    ev.target.reset();
    document.getElementById("venda-qtd").value = "2";
  } catch (err) {
    setOutput("venda-output", "vnd-tag", "ERRO de conexão: " + err.message, "err");
  }
});

document.getElementById("form-teoria").addEventListener("submit", async (ev) => {
  ev.preventDefault();
  const payload = {
    titulo: document.getElementById("teo-titulo").value.trim(),
    tags: document.getElementById("teo-tags").value.trim(),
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
    saveLocal();
    renderTeoriasCofre();
    ev.target.reset();
    setBanner("OK: Teoria guardada permanentemente no Cofre!", "ok");
  } catch (err) {
    setBanner("ERRO ao salvar teoria: " + err.message, "err");
  }
});

document.getElementById("btn-aplicar-teoria").addEventListener("click", () => {
  const problema = document.getElementById("teo-problema").value.trim();
  if (!problema) {
    setOutput("teo-plano", "teo-tag", "ERRO: Digite um problema de negócio antes de aplicar.", "err");
    return;
  }
  const termos = problema.toLowerCase().split(/[^a-z0-9à-ú]+/).filter((p) => p.length >= 3);
  const ranqueadas = (appState.teorias || []).map((t) => {
    const texto = `${t.titulo} ${t.tags} ${t.conteudo}`.toLowerCase();
    const score = termos.reduce((acc, w) => acc + (texto.includes(w) ? 1 : 0), 0);
    return { score, t };
  }).sort((a, b) => b.score - a.score);

  const usadas = ranqueadas.filter((x) => x.score > 0).map((x) => x.t);
  const escolhidas = usadas.length ? usadas : (appState.teorias || []).slice(0, 2);

  const plano = escolhidas.map((t, i) => `${i + 1}. [${t.titulo}] -> ${t.conteudo}`).join("\n\n");
  const codigoGerado = escolhidas.map((t) => `# Teoria aplicada: ${t.titulo}\n${t.codigo || "def resolver_regra(entrada):\n    return entrada"}`).join("\n\n");

  setOutput("teo-plano", "teo-tag", "PROBLEMA: " + problema + "\n\n" + plano, "ok");
  document.getElementById("teo-codigo-out").textContent = codigoGerado;
  document.getElementById("teo-codigo-out").className = "output run";
  setBanner("OK: Teorias lidas e aplicadas ao problema de negócio!", "ok");
});

renderHud();
renderTrilha();
renderEtapa();
renderQuiz("quiz-trilha-container", "trilha", QUIZ_TRILHA);
renderAulaSql();
renderQuiz("quiz-sql-container", "sql", QUIZ_SQL);
renderClientesBox();
renderTeoriasCofre();
carregarEstadoServidor();
ativarModulo("lab");
