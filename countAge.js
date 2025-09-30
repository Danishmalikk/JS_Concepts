import https from 'https'; 

async function fetchData () { 
    try {
        await https.get('https://coderbyte.com/api/challenges/json/rest-get-simple', (res)=> { 
        let data = ""
        res.on("data", (chunk)=> { 
            console.log("chunks", chunk)
            data += chunk
        }); 
        res.on("end", ()=>{ 
            const result = JSON.parse(data); 
            console.log("result on end", result)
        })
        })
    } catch (error) {
        console.log(error)
    }
}

fetchData()

// rest-get.js
// import https from "https"; 

// function fetchData() {
//   return new Promise((resolve, reject) => {
//     https.get("https://coderbyte.com/api/challenges/json/rest-get-simple", (res) => {
//       let data = "";
//       res.on("data", (chunk) => (data += chunk));
//       res.on("end", () => {
//         try {
//           const json = JSON.parse(data);
//           resolve(json);
//         } catch (err) {
//           reject(err);
//         }
//       });
//     }).on("error", reject);
//   });
// }

// (async () => {
//   try {
//     const result = await fetchData();
//     // TODO: Print hobbies as comma-separated
//     console.log(result);
//   } catch (err) {
//     console.error("Error:", err.message);
//   }
// })();
