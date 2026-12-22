const hmaraBanda = (req, res, next) => {
    console.log("request done ")
    req.ourClass = "web development"
    next()
}

const dosraBanda = (req, res, next) => {

    console.log(req.ourClass)
    next()
}


export {hmaraBanda, dosraBanda}