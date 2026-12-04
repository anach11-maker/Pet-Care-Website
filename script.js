alert("¡Las respuestas que este cuestionario brinda no suple la atención veterinaria que la mascota podría requerir! 📢")


const formulario = document.getElementById("petForm");

const resultados = document.getElementById("results");

const titulo = document.getElementById("resultTitle");

const descripcion = document.getElementById("resultIntro");

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const nombre = document.getElementById("petName").value.trim();

    const tipo = document.querySelector(
        'input[name="petType"]:checked'
    ).value;

    const pelaje = document.querySelector(
        'input[name="petCoat"]:checked'
    ).value;

    const cuidado = document.getElementById("petConcern").value;

    const actividad = document.querySelector(
        'input[name="petActivity"]:checked'
    ).value;

    const preferencia = document.querySelector(
        'input[name="petPreference"]:checked'
    ).value;

    const tipos = {
        perro: "un perro",
        gato: "un gato"
    };

    const pelajes = {
        corto: "pelaje corto",
        largo: "pelaje largo",
        rizado: "pelaje rizado",
        sin: "ausencia de pelaje",
        "no-se": "un tipo de pelaje aún por identificar"
    };

    const cuidados = {
        higiene: "la higiene y el baño",
        pelaje: "el cuidado del pelaje",
        patas: "el cuidado de las patas",
        bienestar: "el bienestar y enriquecimiento",
        general: "los consejos generales"
    };

    const actividades = {
        activa: "correr y jugar activamente",
        estimulacion: "los juguetes y juegos de estimulación",
        tranquila: "las actividades tranquilas",
        variadas: "una combinación de diferentes actividades"
    };

    const preferencias = {
        consejos: "consejos de cuidado",
        higiene: "ideas de higiene y aseo",
        actividades: "actividades y juegos",
        todo: "un poco de todo"
    };

    titulo.textContent = "¡Gracias por usar nuestro cuestionario! 🐾";

    descripcion.textContent =
        `${nombre} es ${tipos[tipo]}, con ${pelajes[pelaje]}. ` +
        `Vemos que te interesa ${cuidados[cuidado]} y que tu mascota ` +
        `disfruta ${actividades[actividad]}, por lo que hemos elegido ` +
        `una lista especial de productos para ustedes. ` +
        `Además, te brindaremos la información que te gustaría conocer: ` +
        `${preferencias[preferencia]}.`;




    resultados.hidden = false;

});

formulario.addEventListener("reset", function() {

    resultados.hidden = true;

    titulo.textContent = "";

    descripcion.textContent = "";

});