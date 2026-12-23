const hmaraBanda = (req, res, next) => {
    console.log("han req are ha ")
    req.ourClass = "web"
    next()
}

const dosraBanda = (req, res, next) => {

    console.log(req.ourClass)
    next()
}


export {hmaraBanda, dosraBanda}