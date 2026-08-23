// js/app.js

const contenedor =
document.getElementById("grid-bicopis");

const contador = document.getElementById(
"contador"
);

if (contador) {
contador.textContent = bicopis.length;
}

function renderizar(lista){

contenedor.innerHTML = "";

lista.forEach(b => {

contenedor.innerHTML += `
<div class="card">

<div class="card-mark" aria-hidden="true"><h3>${b.nombre}</h3></div>

<img src="${b.logo}" alt="${b.nombre}">

<p>
${b.municipio}
</p>

<p>
${b.cobertura}
</p>

<p>
${b.trayectoria}
</p>

</div>
`;

});

}

if (contenedor) {
renderizar(bicopis);
}

const busqueda = document
.getElementById("busqueda")
;

if (busqueda) {
busqueda.addEventListener("input", e => {

const texto =
e.target.value.toLowerCase();

const filtradas =
bicopis.filter(b =>

b.nombre.toLowerCase().includes(texto)
||
b.municipio.toLowerCase().includes(texto)

);

renderizar(filtradas);

});
}

const mapaElemento = document.getElementById("mapa");

if (!mapaElemento || !window.L) {
if (mapaElemento) {
mapaElemento.textContent = "El mapa no está disponible en este momento.";
}
} else {
const mapa =
L.map(mapaElemento)
.setView([5.4545,-73.3620],8);

L.tileLayer(
'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
).addTo(mapa);

bicopis.forEach(b=>{

L.marker([b.lat,b.lng])
.addTo(mapa)
.bindPopup(`
<b>${b.nombre}</b>
<br>
${b.cobertura}
`);

});
}