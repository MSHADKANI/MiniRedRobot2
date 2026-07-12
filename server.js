import express from "express";
import Groq from "groq-sdk";
import dotenv from "dotenv";

dotenv.config();
const app = express();

app.use(express.json());
app.use(express.static("public"));


// const groq = new Groq({
//     apiKey: process.env.GROQ_API_KEY
// });
const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY,
    timeout: 60000
});


app.post("/chat", async (req,res)=>{

    try {

        const userMessage = req.body.message;


        const response = await groq.chat.completions.create({

            model:"llama-3.1-8b-instant",
            // model:"openai/gpt-oss-120b",

            messages:[
                {
                    role:"user",
                    content:userMessage
                }
            ]

        });


        res.json({
            answer: response.choices[0].message.content
        });


    } catch(error){

        console.log(error);

        res.status(500).json({
            answer:"مشکل در اتصال به هوش مصنوعی"
        });

    }

});


// app.listen(3000,()=>{

//     console.log("server running on port 3000");

// });
const PORT = process.env.PORT || 3000;

app.listen(PORT,()=>{
    console.log(`server running on port ${PORT}`);
});