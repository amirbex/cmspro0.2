// Test-only fake Google transport. Never loaded by the production scripts.
globalThis.fetch=async (url,opts)=>{
 if(!opts.body)return new Response(JSON.stringify({name:'models/gemini-3.5-flash-lite',supportedGenerationMethods:['generateContent']}),{status:200,headers:{'content-type':'application/json'}});
 const request=JSON.parse(opts.body);
 if(request.generationConfig?.responseModalities?.includes('AUDIO')){let pcm=Buffer.alloc(24000),wav=Buffer.alloc(44+pcm.length);wav.write('RIFF',0);wav.writeUInt32LE(wav.length-8,4);wav.write('WAVEfmt ',8);wav.writeUInt32LE(16,16);wav.writeUInt16LE(1,20);wav.writeUInt16LE(1,22);wav.writeUInt32LE(24000,24);wav.writeUInt32LE(48000,28);wav.writeUInt16LE(2,32);wav.writeUInt16LE(16,34);wav.write('data',36);wav.writeUInt32LE(pcm.length,40);return new Response(JSON.stringify({candidates:[{content:{parts:[{inlineData:{mimeType:'audio/wav',data:wav.toString('base64')}}]}}],usageMetadata:{promptTokenCount:50}}),{status:200,headers:{'content-type':'application/json'}})}
 const prompt=request.contents[0].parts[0].text;
 if(prompt.includes('FORCE_429'))return new Response(JSON.stringify({error:{message:'Quota exceeded',status:'RESOURCE_EXHAUSTED'}}),{status:429,headers:{'content-type':'application/json'}});
 let schema=JSON.parse(opts.body).generationConfig.responseSchema;
 let out=schema.properties.concepts?{concepts:[0,1,2].map(i=>({title:'کانسپت '+i,hook:'هوک',description:'شرح',visual:'تصویر',cta:'بازدید'}))}:{title:'عنوان',hook:'هوک',narration:'متن گفتار',structure:'صحنه یک',caption:'کپشن',cta:'دعوت'};
 return new Response(JSON.stringify({candidates:[{content:{parts:[{text:JSON.stringify(out)}]},finishReason:'STOP'}],usageMetadata:{promptTokenCount:100,candidatesTokenCount:30,thoughtsTokenCount:2,totalTokenCount:132}}),{status:200,headers:{'content-type':'application/json'}})
};
