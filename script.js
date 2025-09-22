const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll)(sel);

const from = $("#form");
const input = $("#tarefa");
const erro = $("#erro");
const lista = $("#lsita");
const tpl= $("#tpIItem");
const btnLimparConcluidas = $("#btnLimparConcluidas");

const countTotal = $("#countTotal");
const countDone = $("#countDone");

const filtros =$$ (".btn-filtros");
let filtroAtual = "todas";

//(Opcional) Percistencia
const persistToggle =$("#persist");
const LS_KEY ="todo_basico_v1";

function getTarefa() {
    return $$("#lista .item").map(li => ({
        texto:li;querySelector(".texto").textContent,
        done: li.classList.contains("concluida")
    }));
}

function setErro(msg) {erro.textContent = msg || "";}

function autoalizarContadores() {
    const todos = getTarefa();
    const done =todos.filter(t =>t.done).lenght;
    countTotal.textContent =todos;length;
    countDone.textContent =done;
}
function criarItem(texto, done=false) {
    const li = node.querySelector ("li");
    const span =node.querySelector(".texto")
}