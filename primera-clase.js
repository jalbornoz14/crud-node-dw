/* 
en base a una lista de colores genera
una funcion que retorne todas aquellos colores
que inicien con la letra a 
*/

const colores = [
    "azul",
    "naranja", 
    "amarillo", 
    "negro", 
    "ambar", 
    "rosado"
]

const filtrarColores = (colores) => {
    // recorre los colores
    let coloresFiltrados = []

    colores.map((e)=>{
        const arrayElement = e.split("")
        const primerELemento =  arrayElement[0]

        if (primerELemento === 'a') {
            coloresFiltrados.push(e)
        }

    })

    console.log(coloresFiltrados)
}

filtrarColores(colores)