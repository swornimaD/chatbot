const OpenAI =require("openai");//downloaded openAI package brought here
//ES module syntax
const readline= require("readline");//built-in Node.js module(makes the chatbot interactive by reading user input,printing output,waiting for user to type something)
const dotenv=require("dotenv");//to import API key from .env file
//we dont store the API key inside the code (unsafe) here .env keeps them hidden and secure
dotenv.config();//read variables from .env(here by variables i mean all the importanmt stuff like API key,passwords,tokens etc)
if (!process.env.OPENAI_API_KEY) {
  console.error("Error: OPENAI_API_KEY not found in .env file!");
  process.exit(1);
}
const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
const rl = readline.createInterface({
  input: process.stdin,//stdin-reads out
  output: process.stdout//stdout-prints out
});
console.log("🤖 Chatbot ready! Type something or 'exit' to quit.");
async function askGPT(question){
    try{
        const response= await client.chat.completions.create({//client.chat.completions.create({..})=>network call(sends your message to OpenAI’s servers and waits for a response.)
            //“Pause here and wait until this function finishes. Don’t move on to the next line until I get a response.”
            //Without await, Node would move to the next line immediately and response would be undefined because the network call isn’t done yet.
            model: "gpt-4o-mini",
            messages: [{ role: "user", content: question }]
        });
        return response.choices[0].message.content;//choice=>array(since generates multiple completions)
    }catch(error){
        console.error("Error communication with OpenAI",error)
        return "Something went wrong."
    }
}

function startChat(){
    rl.question("You: ",async(input) =>{
        if(input.toLowerCase()=="exit"){
            console.log("Chat ended!");
            rl.close();
            return;//tho return undefined value,ends the function(startChat() function would run even after exit if not returned)

                }
            
        const answer = await askGPT(input) ;
        console.log("Bot: ",answer);
        startChat();//this continues with the chat until user types exit
 });
}
startChat();


