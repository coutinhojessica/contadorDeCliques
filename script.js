let valorContador = 0;

/* function aumentarContador() {
    valorContador++;
    const mostrarCliques = document.getElementById("valorContador");
    mostrarCliques.innerText = valorContador;
}; */

const cliques = document.getElementById('botaoAumentar'); 

cliques.addEventListener("click", () => {
    valorContador++;
    const mostrarCliques = document.getElementById("valorContador");
    mostrarCliques.innerText = valorContador;
});