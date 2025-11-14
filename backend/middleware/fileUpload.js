const multer = require('multer')
const fs = require('fs') //filesystem
const path = require('path') //path
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        let filePath = 'public/uploads'

        if (!fs.existsSync(filePath)) {
            fs.mkdirSync(filePath, { recursive: true })
        }

        cb(null, filePath)
    },
    filename: function (req, file, cb) {

        // product_image:'abc.jpg'
        // fieldname -> product_image
        //extname-> .jpg
        //basename=> abc
        //originalname=>abc.jpg
        //product_image-abc-1234567890-12345678.jpg

        const extname = path.extname(file.originalname)
        const basename = path.basename(file.originalname, extname)

        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9)
        const filename = `${file.fieldname}-${basename}-${uniqueSuffix}-${extname}`
        cb(null, filename)
    }
})
const fileFilter = (req, file, next) => {
    if (!file.originalname.match(/[.](jpg|JPG|jpeg|JPEG|png|PNG|svg|SVG|webp|WEBP|gif|GIF)$/)){

        return res.status(400).json({error:"FILE FORMAT INVALID"})

        // next(false, new Error("FILE FORMAT INVALID"))
    }
    else{

        // next(true,null) yo garyo bhane chai console ma true bhanera aayucha ani postman ma server err
        next(null,true)
    }
    // next()
}
const upload = multer({
    storage: storage,
    limits: {
        fieldSize: 2000000
    },
    fileFilter:fileFilter
})
module.exports = upload