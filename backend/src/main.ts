import 'dotenv/config'; 
import { app } from './app.js';


const port = parseInt(process.env['PORT'] || '3000', 10);
/*

"get the PORT env var (as string), or use '3000' as fallback, then convert to a number in base 10 I can pass into listen()"
This is completely unnecessary and is for learning.
*/

app.listen(port, () => {
  console.log(`🚀 Server is listening at http://localhost:${port}`);
});



/*
const port = process.env.PORT || 3000;

TypeScript sees process.env as a dictionary (aka "index signature object")
 if I write process.env.PORT, i'm accessing it as if PORT is a real property 
 but TypeScript knows that PORT is just a string key, not a declared property.

 const port = Number(process.env['PORT'] || 3000); > much better
 but I'm going an extra mile to practice TS robustness so that's scrapped.


*/
