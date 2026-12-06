importScripts('chess.js');
self.onmessage=({data:{id,state,depth,ms,chosen}})=>{try{postMessage({id,answer:Chess.analyze(state,depth,ms,chosen)})}catch(e){postMessage({id,error:e.message})}};
