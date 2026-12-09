import express  from "express";
import bodyParser from "body-parser"
import axios from "axios";


const app = express()
const port = process.env.PORT || 3000

app.use(express.static("public"))
app.use(bodyParser.urlencoded({extended:true}))

app.get("/",async (req,res) => {
try{
  const response = await axios.get ("https://bored-api.appbrewery.com/random");
  const result = response.data;
  console.log(result);
  res.render("index.ejs", {data: result});

}catch (error){
  console.error("failed to go in try again",error.message);
  res.render("index.ejs", {
    error: error.message
  })

}
  
});


app.post("/",async (req,res)=> {
  try{
    console.log(req.body)
    const type = req.body.type;
    const participants = req.body.participants;
    const response = await axios.get (`https://bored-api.appbrewery.com/filter?type=${type}&participants=${participants}`);
    const result = response.data;
    console.log(result);
    res.render("index.ejs", {
      data: result [Math.floor(Math.random()* result.length)],
      type: type,
      participants: participants,
    });



  }catch (error){
    console.error("fail to go in ",error.message);
    res.render("index.ejs", {
      error : "no activities as such",
      type: req.body.type,
      participants: req.body.participants,
    })
  }
})








app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})