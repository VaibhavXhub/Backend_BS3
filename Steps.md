## Steps for creating a basic notes app using the mongo db 

# 1. Create the basic express server an start it .

# 2. Import mongoose inside the server file create the connectDatabase fnction 

# 3. Connection code = await mongoose.connect("Connection string / databse name")

# 4. call the function .. Create models folder and a .model.js file .

# 5. import mongoose inside the model file.

# 6. crate the schema using "new mongoose.Schema({ variable : datatype,.....})

# 7. create the model using mongoose.model("mongodb collection name (eg.posts,notes)" , pass the schema variable ) and export it.

# 8. import the model inside the server file then create the API endpoints CRUD functionalities .

# 9. functions to create a new post/ note or anything --await  modelVariable.create({pass the values from the req.body by desctructuring }) send response status 201 .

# 10. for GET --- ^ variable for storing=  await modelvariable.find() ^ in response json send the variable as the output 

# 11. for DELETE --- use the await modelname.findByIdAndDelete(id) -- id is extracted by req.params.id

# 12. for PATCH or PUT --- use the function findByIdAndUpdate({variables for updation in the pre existing  values }) dame id using prarams 


*** Use the middleware just after creatting the instance of express ***


 