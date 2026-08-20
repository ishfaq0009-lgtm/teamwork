import express from "express"
import cors from "cors"
import DBConncetion from "./DB/DBConncetion.js"
import ProductRoute from "./Routes/Product.route.js"
import categoryRoutes from "./Routes/category.routes.js"
DBConncetion()


let app= express();

app.use(cors())
app.use(express.json())

app.use("/Product",ProductRoute)

app.use("/category", categoryRoute);

app.listen(4000,async function(){
    console.log("Server is running")
});