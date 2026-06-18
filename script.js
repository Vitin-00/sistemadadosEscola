let salas = JSON.parse(localStorage.getItem("salas")) || [];
let alunos = JSON.parse(localStorage.getItem("alunos")) || [];
let presencas = JSON.parse(localStorage.getItem("presencas")) || [];

function salvar() {
    localStorage.setItem("salas", JSON.stringify(salas));
    localStorage.setItem("alunos", JSON.stringify(alunos));
    localStorage.setItem("presencas", JSON.stringify(presencas));
}

function msg(texto, tipo) {
    document.getElementById("mensagem").innerHTML =
    `<div class="alert alert-${tipo}">${texto}</div>`;
}

function cadastrarSala() {
    const nome = nomeSala.value.trim();

    if (!nome) return msg("Digite o nome da sala","danger");

    if (salas.some(s => s.nome === nome))
        return msg("Sala já existe","danger");

    salas.push({
        id: Date.now(),
        nome
    });

    salvar();
    nomeSala.value = "";
    carregar();
}

function cadastrarAluno() {

    const nome = nomeAluno.value.trim();
    const salaId = Number(salaAluno.value);

    if (!nome || !salaId)
        return msg("Preencha todos os campos","danger");

    alunos.push({
        id: Date.now(),
        nome,
        salaId
    });

    salvar();
    nomeAluno.value = "";
    carregar();
}

function registrarPresenca(presente) {

    const alunoId = Number(presencaAluno.value);
    const data = dataPresenca.value;

    if (!alunoId || !data)
        return msg("Selecione aluno e data","danger");

    let registro = presencas.find(
        p => p.alunoId === alunoId && p.data === data
    );

    const item = {
        presente,
        timestamp: new Date().toISOString()
    };

    if (registro) {
        registro.historico.push(item);
    } else {
        presencas.push({
            alunoId,
            data,
            historico:[item]
        });
    }

    salvar();
    msg("Presença registrada","success");
}

function calcularFrequencia(id){

    const lista = presencas.filter(
        p => p.alunoId === id
    );

    if(!lista.length) return 0;

    let presentes = 0;

    lista.forEach(p=>{
        if(p.historico.at(-1).presente)
            presentes++;
    });

    return ((presentes/lista.length)*100);
}

function gerarRelatorios(){

    let html =
    "<h4>Relatório dos Alunos</h4><ul class='list-group'>";

    alunos.forEach(a=>{

        const freq =
        calcularFrequencia(a.id).toFixed(1);

        html += `
        <li class="list-group-item">
        ${a.nome} - ${freq}%
        </li>
        `;
    });

    html += "</ul>";

    document.getElementById("relatorios").innerHTML =
    html;
}

function carregar(){

    listaSalas.innerHTML = "";
    salaAluno.innerHTML =
    '<option value="">Selecione a sala</option>';

    salas.forEach(s=>{

        listaSalas.innerHTML +=
        `<li class="list-group-item">${s.nome}</li>`;

        salaAluno.innerHTML +=
        `<option value="${s.id}">${s.nome}</option>`;
    });

    listaAlunos.innerHTML = "";
    presencaAluno.innerHTML =
    '<option value="">Selecione o aluno</option>';

    alunos.forEach(a=>{

        listaAlunos.innerHTML +=
        `<li class="list-group-item">${a.nome}</li>`;

        presencaAluno.innerHTML +=
        `<option value="${a.id}">${a.nome}</option>`;
    });

}

carregar();