const express = require("express");
const path = require("node:path");
const { GoogleGenAI } = require("@google/genai");
require("dotenv").config({ path: path.join(__dirname, "ek.env") });

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});
const app = express();  
const port = 8080;  

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`)
}); 
app.use(express.urlencoded({extended:true}));
app.set("view engine","ejs"); 
app.set("views",path.join(__dirname,"views"));
app.use(express.static(path.join(__dirname,"public"))); 
//app.use(methodOverride("_method")); 

app.get("/chat",(req,res) =>{
    res.render("ems")
});  
app.get("/c2", (req, res) => {
    res.render("hey.ejs", { answer: null });
});
app.post("/c2", async (req, res) => {

    try {

        let prompt = req.body.prompt;

        const response = await ai.models.generateContent({
            model: "gemini-3.8-flash",
            contents: prompt
        });
          console.timeEnd("Gemini Response Time");
        let answer = response.text;

        res.render("hey.ejs", { answer });

    } catch (err) {

        console.log(err);

        res.render("hey.ejs", {
            answer: "Something went wrong. Please try again."
        });

    }

});


