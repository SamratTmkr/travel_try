const categoryModel = require('../models/categoryModel')

//add category
exports.addCategory = async (req, res) => {
    let categoryExists = await categoryModel.findOne({
        category_name: req.body.category_name
    })

    if (categoryExists) {
        return res.status(400).json({ error: "category exists" })
    }

    let categoryToAdd = await categoryModel.create({
        category_name: req.body.category_name
    })
    if (!categoryToAdd) {
        return res.status(400).json({ error: "Something went wrong" })
    }
    res.send(categoryToAdd)
}
exports.getAllCategories = async (req, res) => {
    let categories = await categoryModel.find()
    if (!categories) {
        return res.status(400).json({ error: "someething went wrong" })
    }
    res.send(categories)
}
exports.getCategoryDetails = async (req, res) => {
    // let category = await categoryModel.findById(req.params.id)
    // using query
    let category = await categoryModel.findById(req.query.id || req.query.params.id)

    if (!category) {
        return res.status(400).json({ error: "something went wrong" })
    }
    res.send(category)
}

exports.updateCategory = async (req, res) => {
  
      try{
          let categoryToUpdate = await categoryModel.findByIdAndUpdate(
            req.params.id,
            { category_name: req.body.category_name },
            {new:true}
        );

        if (!categoryToUpdate) {
            return res.status(40).json({ message: "Category not found" });
        }

        res.send(categoryToUpdate)}
    catch(error){
        res.status(400).json({error:error.message})
    }
};

//DELETE CATEGORY PROMISE METHOD
exports.deleteCategory=(req,res)=>{
    categoryModel.findByIdAndDelete(req.params.id)
    .then((deletedCategory)=>{
        if(!deletedCategory){
            return res.status(400).json({error:"category not found"})
        }
        res.send({message:"Category deleted successfully"})
    })
    .catch(error=>res.status(400).json({error:error.message}))
}


/* default status - 200 (ok)
400 - Bad request
401- unauthorized
404-not found
301- similar to 200

req.body  - input data using form
req.params = input using url,profile
req.query

CRUD -Model.create(obj)
retrieve/read
Model.findById(id)-returns the document with the given id
Model.findOne(filter_obj) - returns the document that matches the filter object
Model.find(filter_obj) - returns all documents that matches the filter object

update
model.findByIdAndUpdate(id,obj)-
id->which document to update
obj -> object with fields to update

delete
model.findbyidand delete(id)-removes document fron collection/database with th given id
*/
