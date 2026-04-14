const projetos = [
    {
        nome: "Site de Receitas",
        descricao: "Um site simples com receitas deliciosas."
    },
    {
        nome: "Calculadora",
        descricao: "Calculadora feita com JavaScript."
    },
    {
        nome: "Lista de Tarefas",
        descricao: "Aplicação para organizar tarefas."
    }
];

const container = document.getElementById("lista-projetos");

projetos.forEach(projeto => {
    const div = document.createElement("div");
    div.classList.add("projeto");

    div.innerHTML = `
        <h3>${projeto.nome}</h3>
        <p>${projeto.descricao}</p>
    `;

    container.appendChild(div);
});