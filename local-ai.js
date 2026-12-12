// Loaded only after the visitor opts in. Cache weights via Transformers.js.
let engine
async function loadModel(progress) {
  const {pipeline,env}=await import('https://unpkg.com/@huggingface/transformers@3.8.1/dist/transformers.min.js')
  env.allowLocalModels=false
  env.backends.onnx.wasm.wasmPaths='https://unpkg.com/@huggingface/transformers@3.8.1/dist/'
  env.backends.onnx.wasm.numThreads=1
  return pipeline('text-generation','onnx-community/Qwen2.5-0.5B-Instruct',{
    revision:'22942cb7d7ba4cc81bb4673549ca4d4614469b5e',
    device:'wasm',dtype:'q8',progress_callback:event=>{
      if(event.file?.endsWith('.onnx')&&event.status==='progress'){
        progress('Loading local AI… '+Math.round(event.loaded/1000000)+' MB')
      }
    }
  })
}
export async function generate(messages,context,progress) {
  if(!engine)engine=loadModel(progress).catch(error=>{engine=null;throw error})
  const model=await engine
  progress('Writing an answer on your device…')
  const turns=[{role:'system',content:'Answer briefly and accurately. Use the following facts only for questions about Manvith. If a personal detail is unknown, say so. For unrelated questions answer normally.\n'+context},...messages.slice(-5)]
  const result=await model(turns,{max_new_tokens:160,do_sample:false,repetition_penalty:1.08})
  return result[0].generated_text.at(-1).content
}
