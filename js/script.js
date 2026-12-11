var btnTema = document.getElementById("btn-tema");
btnTema.addEventListener("click", function () {
  var html = document.documentElement;
  var escuro = html.getAttribute("data-bs-theme") !== "dark";
  html.setAttribute("data-bs-theme", escuro ? "dark" : "light");
  btnTema.textContent = escuro ? "Tema claro" : "Tema escuro";
});

var saudacao = document.getElementById("saudacao");
if (saudacao) {
  var hora = new Date().getHours();
  var msg = hora < 12 ? "Bom dia!" : hora < 18 ? "Boa tarde!" : "Boa noite!";
  saudacao.textContent = msg + " Bem-vindo à Garagem 68.";
}

var filtro = document.getElementById("filtro-comb");
if (filtro) {
  filtro.addEventListener("change", function () {
    document.querySelectorAll("#tabela-carros tbody tr").forEach(function (linha) {
      var mostrar = filtro.value === "todos" || linha.cells[3].textContent === filtro.value;
      linha.style.display = mostrar ? "" : "none";
    });
  });
}

document.querySelectorAll('[data-bs-toggle="tooltip"]').forEach(function (el) {
  new bootstrap.Tooltip(el);
});

var btnCalc = document.getElementById("sim-calcular");
if (btnCalc) {
  btnCalc.addEventListener("click", function () {
    var valor = parseFloat(document.getElementById("sim-valor").value) || 0;
    var entrada = parseFloat(document.getElementById("sim-entrada").value) || 0;
    var meses = parseInt(document.getElementById("sim-meses").value);
    var saida = document.getElementById("sim-resultado");
    if (entrada >= valor) { saida.textContent = "A entrada deve ser menor que o valor do carro."; return; }
    var parcela = (valor - entrada) / meses;
    saida.textContent = meses + "x de " + parcela.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  });
}

function cpfValido(cpf) {
  cpf = cpf.replace(/\D/g, "");
  if (cpf.length !== 11 || /^(\d)\1+$/.test(cpf)) return false;
  for (var t = 9; t < 11; t++) {
    var soma = 0;
    for (var i = 0; i < t; i++) soma += cpf[i] * (t + 1 - i);
    if ((soma * 10) % 11 % 10 != cpf[t]) return false;
  }
  return true;
}
function telefoneValido(tel) {
  return /^\(?\d{2}\)?\s?9?\d{4}-?\d{4}$/.test(tel.trim());
}
var form = document.getElementById("form-contato");
if (form) {
  form.addEventListener("submit", function (e) {
    var campoCpf = document.getElementById("cpf");
    var campoTel = document.getElementById("telefone");
    var okCpf = cpfValido(campoCpf.value);
    var okTel = telefoneValido(campoTel.value);
    campoCpf.classList.toggle("is-invalid", !okCpf);
    campoTel.classList.toggle("is-invalid", !okTel);
    document.getElementById("erro-cpf").textContent = "CPF inválido.";
    document.getElementById("erro-tel").textContent = "Telefone inválido. Use (68) 99999-9999.";
    if (!okCpf || !okTel) e.preventDefault();
  });
}