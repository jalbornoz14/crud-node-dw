const express = require('express')
const app = express()
const port = 3000

const PERSONAL = []

app.use(express.json())

// endpoint
app.get('/', (req, res) => {
  res.send(PERSONAL)
})

app.post('/',(req, res) => {
    const nuevoPersonal = req.body
    PERSONAL.push(nuevoPersonal)

    res.send("El nuevo personal a sido creado")
})

app.put('/:dni', (req, res)=> {

    const { dni } = req.params
    
    const encontraPersonal = PERSONAL.findIndex((e)=> e.dni === dni)
    if (encontraPersonal === -1) res.status(400).send("El se encontró personal")

    const { nombre, apellido } = req.body

    PERSONAL[encontraPersonal] = {
        ...PERSONAL[encontraPersonal],
        nombre: nombre,
        apellido: apellido
    }

    res.status(200).send("Personal actualizado")
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
