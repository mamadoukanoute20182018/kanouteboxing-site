import {createServer,defineConfig} from 'vite';

const define={__BUILD_YEAR__:new Date().getFullYear()};

// À la compilation, écrit le contenu complet du site dans index.html,
// pour les robots qui n'exécutent pas JavaScript.
const prerender=()=>({
 name:'prerender',
 apply:'build',
 transformIndexHtml:{order:'post',async handler(html){
  const server=await createServer({configFile:false,define,appType:'custom',logLevel:'error',server:{middlewareMode:true,hmr:false,ws:false,watch:null},optimizeDeps:{noDiscovery:true}});
  try{
   const {default:App}=await server.ssrLoadModule('/src/App.jsx');
   const {createElement}=await import('react');
   const {renderToString}=await import('react-dom/server');
   const empty='<div id="root"></div>';
   if(!html.includes(empty)) throw new Error('Prérendu : <div id="root"></div> introuvable dans index.html');
   const content=renderToString(createElement(App));
   return html.replace(empty,()=>`<div id="root">${content}</div>`);
  }finally{await server.close()}
 }}
});

export default defineConfig({define,plugins:[prerender()]});
