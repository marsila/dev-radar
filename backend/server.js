const express = require('express')
const app = express()
const PORT = 5000

app.get('/', (request, response)=>{
    response.send('DevRadar API is running!')
})
app.listen(PORT,() => {
    console.log(`server is running in port ${PORT}` );
    
})