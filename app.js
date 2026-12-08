const questions = [{"subject": "Matemática", "level": "escolar", "icon": "➗", "items": [{"q": "Quanto é 25% de 80?", "o": ["10", "15", "20", "25"], "a": 2, "e": "25% significa 25 em cada 100, ou um quarto. Um quarto de 80 é 80 ÷ 4 = 20."}, {"q": "Uma fração equivalente a 1/2 é:", "o": ["2/3", "2/4", "3/5", "1/3"], "a": 1, "e": "Multiplicando o numerador e o denominador de 1/2 por 2, obtemos 2/4. As duas frações representam a mesma quantidade."}, {"q": "Uma aula começou às 14h35 e terminou às 15h20. Quanto tempo durou?", "o": ["35 minutos", "40 minutos", "45 minutos", "55 minutos"], "a": 2, "e": "De 14h35 até 15h00 são 25 minutos. De 15h00 até 15h20 são 20. Total: 45 minutos."}, {"q": "Qual é o resultado de 3/4 de 40?", "o": ["10", "20", "30", "35"], "a": 2, "e": "Divida 40 pelo denominador 4: 10. Depois multiplique pelo numerador 3: 30."}]}, {"subject": "Português", "level": "ambos", "icon": "📚", "items": [{"q": "Na frase “Os alunos estudaram bastante”, qual é o sujeito?", "o": ["Estudaram", "Bastante", "Os alunos", "Alunos estudaram"], "a": 2, "e": "O sujeito é “Os alunos”, pois é de quem se declara algo. Pergunte ao verbo: quem estudou? Os alunos."}, {"q": "Qual palavra é um adjetivo?", "o": ["Rapidamente", "Beleza", "Estudioso", "Estudar"], "a": 2, "e": "“Estudioso” caracteriza alguém, portanto é adjetivo. “Rapidamente” é advérbio; “beleza” é substantivo; “estudar” é verbo."}, {"q": "Assinale a alternativa com a grafia correta:", "o": ["Excessão", "Exceção", "Esceção", "Excesssão"], "a": 1, "e": "A grafia correta é “exceção”, com c antes do ç e sem ss."}]}, {"subject": "Raciocínio lógico", "level": "adulto", "icon": "🧠", "items": [{"q": "Se todo A é B e nenhum B é C, então:", "o": ["Todo A é C", "Nenhum A é C", "Todo C é A", "Algum A é C"], "a": 1, "e": "Se A está inteiramente dentro de B e B não tem elemento em comum com C, A também não pode ter elemento em comum com C."}, {"q": "Complete a sequência: 2, 6, 18, 54, __.", "o": ["108", "124", "162", "216"], "a": 2, "e": "Cada termo é o anterior multiplicado por 3. Assim, 54 × 3 = 162."}, {"q": "Se hoje é terça-feira, que dia será daqui a 10 dias?", "o": ["Quinta-feira", "Sexta-feira", "Sábado", "Domingo"], "a": 1, "e": "Sete dias depois será terça-feira novamente. Faltam três dias: quarta, quinta e sexta. Portanto, sexta-feira."}]}, {"subject": "Conhecimentos gerais", "level": "ambos", "icon": "🌎", "items": [{"q": "Qual é a função principal de uma Constituição?", "o": ["Definir apenas impostos", "Organizar o Estado e estabelecer direitos e deveres", "Substituir todas as leis municipais", "Tratar somente de eleições"], "a": 1, "e": "A Constituição organiza o Estado, estrutura os poderes e estabelece direitos e deveres fundamentais."}, {"q": "Qual é a unidade básica de organização dos seres vivos?", "o": ["Átomo", "Órgão", "Célula", "Sistema"], "a": 2, "e": "A célula é a unidade estrutural e funcional básica dos seres vivos."}]}];
const $ = (id) => document.getElementById(id);
const screens = ["homeScreen","dashboardScreen","quizScreen","tutorScreen","historyScreen"];
let profile = null, currentSet = null, questionIndex = 0, answered = false, lastExplanation = "";
let deferredInstall = null;
const KEY = "professorIA_v1";
let store = JSON.parse(localStorage.getItem(KEY) || "{}");
function save(){ localStorage.setItem(KEY, JSON.stringify(store)); }
function profileData(){ if(!store[profile]) store[profile]={answers:[], history:[]}; return store[profile]; }
function showScreen(id){ screens.forEach(s=>$(s).classList.toggle("active",s===id)); document.querySelectorAll(".nav-item").forEach(b=>b.classList.remove("active")); if(id==="homeScreen")$("navHome").classList.add("active"); if(id==="dashboardScreen"||id==="quizScreen"||id==="historyScreen")$("navStudy").classList.add("active"); if(id==="tutorScreen")$("navTutor").classList.add("active"); window.scrollTo(0,0); }
function toast(msg){const t=$("toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2600);}
function dizer(texto) {
  if (!("speechSynthesis" in window)) return;

  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(texto);
  const vozes = window.speechSynthesis.getVoices();

  const vozPt =
    vozes.find((v) => v.lang && v.lang.toLowerCase().includes("pt-br")) ||
    vozes.find((v) => v.lang && v.lang.toLowerCase().includes("pt"));

  if (vozPt) {
    utterance.voice = vozPt;
  }

  utterance.lang = "pt-BR";
  utterance.rate = 0.95;
  utterance.pitch = 1.0;

  window.speechSynthesis.speak(utterance);
}

function chooseProfile(name){profile=name;$("profileTitle").textContent="Olá, "+name+"!";$("profileSubtitle").textContent=name==="Ana"?"Vamos aprender com calma, uma questão de cada vez.":"Vamos avançar na sua preparação."; $("profileAvatar").textContent=name[0];renderStats();renderSubjects();showScreen("dashboardScreen");}
document.querySelectorAll("[data-profile]").forEach(b=>b.addEventListener("click",()=>chooseProfile(b.dataset.profile)));
function renderStats(){const a=profileData().answers;const c=a.filter(x=>x.correct).length;$("totalCount").textContent=a.length;$("correctCount").textContent=c;$("accuracyCount").textContent=(a.length?Math.round(c/a.length*100):0)+"%";}
function renderSubjects(){
  const grid=$("subjectGrid");grid.innerHTML="";
  const catalog = profile==="Você" ? [
    {subject:"Direito Penal",icon:"⚖️"},{subject:"Direito Administrativo",icon:"🏛️"},
    {subject:"Direito Constitucional",icon:"📜"},{subject:"Português",icon:"📚"},
    {subject:"Matemática",icon:"➗"},{subject:"Informática",icon:"💻"},
    {subject:"Raciocínio Lógico-Matemático (RLM)",icon:"🧠"},{subject:"Medicina Legal",icon:"🩺"}
  ] : [
    {subject:"Português",icon:"📚"},{subject:"Matemática",icon:"➗"},
    {subject:"Interpretação de textos",icon:"📖"},{subject:"Preparação para Colégios Militares",icon:"🎖️"}
  ];
  catalog.forEach((entry)=>{
    const available=questions.find(s=>s.subject.toLowerCase()===entry.subject.toLowerCase() && s.items.length && (s.level==="ambos"||(profile==="Ana"?s.level==="escolar":s.level==="adulto")));
    const b=document.createElement("button");b.className="subject-card";
    b.innerHTML=`<span>${entry.icon}</span><strong>${entry.subject}</strong><small>${available?available.items.length+" questões disponíveis":"Adicionar material e questões"}</small>`;
    b.onclick=()=>available?startQuiz(available):toast("Disciplina cadastrada. O próximo passo será importar seus PDFs, apostilas e provas para esta biblioteca.");
    grid.appendChild(b);
  });
}
function startQuiz(set){currentSet=set;questionIndex=0;showScreen("quizScreen");renderQuestion();}
function renderQuestion(){answered=false;const item=currentSet.items[questionIndex];$("quizSubject").textContent=currentSet.subject;$("questionPosition").textContent=`Questão ${questionIndex+1} de ${currentSet.items.length}`;$("progressBar").style.width=(questionIndex/currentSet.items.length*100)+"%";$("questionText").textContent=item.q;$("feedback").className="feedback hidden";$("nextQuestion").classList.add("hidden");$("voiceStatus").textContent="";const opts=$("answerOptions");opts.innerHTML="";item.o.forEach((o,i)=>{const b=document.createElement("button");b.className="option";b.innerHTML=`<b>${String.fromCharCode(65+i)}.</b><span>${o}</span>`;b.onclick=()=>answer(i);opts.appendChild(b);});}
function answer(index){if(answered)return;answered=true;const item=currentSet.items[questionIndex],correct=index===item.a;const buttons=[...$("answerOptions").children];buttons.forEach((b,i)=>{b.disabled=true;if(i===item.a)b.classList.add("correct");if(i===index&&!correct)b.classList.add("wrong");});const fb=$("feedback");fb.className="feedback "+(correct?"good":"bad");const prefix=correct?(profile==="Ana"?"Muito bem, cadete! Resposta correta.":"Muito bem, recruta! Acertou a missão."):(profile==="Ana"?"Não foi dessa vez, mas tudo bem. Vamos aprender com calma.":"Atenção, recruta! Essa alternativa saiu da linha. Vamos identificar o erro e corrigir o raciocínio.");fb.textContent=prefix+" "+item.e;lastExplanation=prefix+" "+item.e;const data=profileData();data.answers.push({subject:currentSet.subject,question:item.q,selected:item.o[index],correctAnswer:item.o[item.a],correct,explanation:item.e,date:new Date().toISOString()});data.history.push({subject:currentSet.subject,question:item.q,correct,explanation:item.e});save();renderStats();$("nextQuestion").classList.remove("hidden");$("nextQuestion").textContent=questionIndex===currentSet.items.length-1?"Finalizar atividade":"Próxima questão";$("nextQuestion").onclick=()=>{if(questionIndex<currentSet.items.length-1){questionIndex++;renderQuestion();}else{toast("Atividade concluída! Confira seu desempenho.");renderStats();showScreen("dashboardScreen");}};}
$("speakQuestion").onclick=()=>{const q=currentSet.items[questionIndex];say(q.q+". "+q.o.map((x,i)=>String.fromCharCode(65+i)+": "+x).join(". "));};
$("voiceAnswer").onclick=()=>{const SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR){$("voiceStatus").textContent="Reconhecimento de voz não disponível. Use o Chrome no Android ou selecione uma alternativa.";return;}const rec=new SR();rec.lang="pt-BR";rec.interimResults=false;rec.maxAlternatives=3;$("voiceStatus").textContent="Estou ouvindo...";rec.onresult=e=>{const said=e.results[0][0].transcript.toLowerCase();$("voiceStatus").textContent='Você disse: "'+said+'"';const item=currentSet.items[questionIndex];let idx=-1;const letter=said.match(/\b(a|b|c|d)\b/);if(letter)idx=letter[0].charCodeAt(0)-97;else idx=item.o.findIndex(o=>said.includes(o.toLowerCase()));if(idx>=0&&idx<item.o.length)answer(idx);else toast("Não identifiquei a alternativa. Diga A, B, C ou D.");};rec.onerror=()=>{$("voiceStatus").textContent="Não consegui ouvir. Verifique a permissão do microfone.";};rec.start();};
$("quitQuiz").onclick=()=>showScreen("dashboardScreen");$("changeProfile").onclick=()=>showScreen("homeScreen");
$("openTutor").onclick=()=>showScreen("tutorScreen");$("navTutor").onclick=()=>{if(profile)showScreen("tutorScreen");else toast("Escolha um perfil primeiro.");};$("navHome").onclick=()=>showScreen(profile?"dashboardScreen":"homeScreen");$("navStudy").onclick=()=>profile?showScreen("dashboardScreen"):toast("Escolha um perfil primeiro.");
function tutorReply(q){const s=q.toLowerCase();if(/fra[cç][aã]o|numerador|denominador/.test(s))return "Para entender uma fração, pense em partes iguais de um todo. O denominador mostra em quantas partes o todo foi dividido; o numerador mostra quantas partes estamos considerando. Exemplo: em 3/4, o todo foi dividido em 4 partes e consideramos 3. Quer tentar um exemplo?";if(/porcent|%/.test(s))return "Porcentagem significa uma parte em cada 100. Para calcular 25% de 80, transforme 25% em 0,25 e multiplique: 0,25 × 80 = 20. Outra forma é perceber que 25% é a quarta parte: 80 ÷ 4 = 20.";if(/sujeito|verbo|adjetivo|portugu[eê]s/.test(s))return "Em gramática, comece identificando o verbo. Para encontrar o sujeito, pergunte ao verbo: quem pratica ou sofre a ação, ou de quem se declara algo? Exemplo: “As crianças brincaram”. Quem brincou? “As crianças”, sujeito da oração.";if(/l[oó]gica|sequ[eê]ncia|racioc[ií]nio/.test(s))return "Em questões de raciocínio lógico, procure primeiro a regra que relaciona os elementos. Em sequências numéricas, verifique diferenças, multiplicações, divisões e alternância de padrões. Não conclua pela primeira impressão: teste a regra em todos os termos.";return profile==="Ana" ? "Boa tentativa, cadete! Vamos por partes, sem pressa. Diga qual pedacinho ficou confuso ou envie a questão completa. Um passo de cada vez e você chega lá." : "Atenção, recruta! Para eu explicar direito, envie o enunciado completo e diga onde seu raciocínio travou. Nada de adivinhação no quartel. Nesta versão inicial, minhas explicações são demonstrativas; a conexão com IA generativa será adicionada na próxima etapa."; }
function addBubble(text,who){const d=document.createElement("div");d.className="bubble "+who;d.textContent=text;$("chatMessages").appendChild(d);$("chatMessages").scrollTop=$("chatMessages").scrollHeight;return d;}
function sendChat(){const q=$("chatInput").value.trim();if(!q)return;addBubble(q,"user");$("chatInput").value="";const r=tutorReply(q);lastExplanation=r;setTimeout(()=>{addBubble(r,"bot");},250);}
$("sendChat").onclick=sendChat;$("chatInput").addEventListener("keydown",e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();sendChat();}});$("speakLast").onclick=()=>lastExplanation?say(lastExplanation):toast("Ainda não há explicação para ouvir.");$("backFromTutor").onclick=()=>showScreen("dashboardScreen");
$("showHistory").onclick=()=>{renderHistory();showScreen("historyScreen");};$("backFromHistory").onclick=()=>showScreen("dashboardScreen");
function renderHistory(){const a=profileData().answers.slice().reverse();const box=$("historyContent");if(!a.length){box.textContent="Ainda não há respostas registradas. Resolva algumas questões para começar seu histórico.";return;}box.innerHTML=`<p><b>${a.length} respostas registradas</b></p>`+a.map(x=>`<div class="history-row"><b>${x.subject}</b> — ${x.correct?"Acertou":"Errou"}<p>${escapeHtml(x.question)}</p><small>Resposta correta: ${escapeHtml(x.correctAnswer)}</small></div>`).join("");}
function escapeHtml(s){return s.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
$("clearHistory").onclick=()=>{if(confirm("Deseja apagar todo o histórico deste perfil?")){store[profile]={answers:[],history:[]};save();renderHistory();renderStats();toast("Histórico apagado.");}};
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferredInstall=e;$("installBtn").classList.remove("hidden");});$("installBtn").onclick=async()=>{if(!deferredInstall)return;deferredInstall.prompt();await deferredInstall.userChoice;deferredInstall=null;$("installBtn").classList.add("hidden");};
if("serviceWorker" in navigator && location.protocol.startsWith("http"))navigator.serviceWorker.register("sw.js").catch(()=>{});
