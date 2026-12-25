export const trails=[
// ───────────────────────────────────────────────────────────
// TRILHA 1
{id:1,title:"Equações do 1º Grau",
 desc:"Modele e resolva equações com uma incógnita, da teoria a problemas do cotidiano.",
 teoria:`
<div class="teoria-section">
  <div class="eyebrow">Conceito fundamental</div>
  <h2 class="s-title">O que é uma equação do 1º grau?</h2>
  <p class="s-text">Uma <strong>equação do 1° grau</strong> com uma incógnita é uma igualdade da forma:</p>
  <div class="fbox">\\[ ax + b = 0, \\quad a \\neq 0 \\]</div>
  <p class="s-text">Os coeficientes a e b são reais. Quando a = 0, o termo em x desaparece e a igualdade deixa de ser do 1º grau.</p>
  <table class="math-table">
    <thead><tr><th scope="col">Condição</th><th scope="col">Classificação</th><th scope="col">Soluções</th></tr></thead>
    <tbody>
      <tr><td>\\(a \\neq 0\\)</td><td>Determinada</td><td>Uma única solução</td></tr>
      <tr><td>\\(a=0,\\; b=0\\)</td><td>Indeterminada</td><td>Infinitas soluções</td></tr>
      <tr><td>\\(a=0,\\; b\\neq 0\\)</td><td>Impossível</td><td>Nenhuma solução</td></tr>
    </tbody>
  </table>
</div>
<div class="divider"></div>
<div class="teoria-section">
  <div class="eyebrow">Método de resolução</div>
  <h2 class="s-title">Passo a passo</h2>
  <ol class="step-list">
    <li><span>Elimine parênteses usando a propriedade distributiva.</span></li>
    <li><span>Agrupe os termos com <strong>x</strong> num membro e os números no outro (transposição).</span></li>
    <li><span>Aplique operações inversas para isolar x.</span></li>
    <li><span>Verifique a solução substituindo na equação original.</span></li>
  </ol>
  <div class="ex-box">
    <div class="ex-label">✦ Exemplo simples</div>
    <p style="color:var(--soft);margin-bottom:11px">Resolva: \\(3x + 9 = 0\\)</p>
    <div class="ex-steps">
      <div class="ex-step"><span>\\(3x + 9 = 0\\)</span></div>
      <div class="ex-step"><span class="arr">→</span><span>\\(3x = -9\\)</span><span class="note">(transposição)</span></div>
      <div class="ex-step"><span class="arr">→</span><span>\\(x = -3\\)</span><span class="ok">✓</span></div>
    </div>
  </div>
  <div class="ex-box">
    <div class="ex-label">✦ Exemplo com parênteses</div>
    <p style="color:var(--soft);margin-bottom:11px">Resolva: \\(2(x - 3) = x + 5\\)</p>
    <div class="ex-steps">
      <div class="ex-step"><span>\\(2x - 6 = x + 5\\)</span><span class="note">(distributiva)</span></div>
      <div class="ex-step"><span class="arr">→</span><span>\\(2x - x = 5 + 6\\)</span></div>
      <div class="ex-step"><span class="arr">→</span><span>\\(x = 11\\)</span><span class="ok">✓</span></div>
    </div>
  </div>
</div>
<div class="divider"></div>
<div class="teoria-section">
  <div class="eyebrow">Aplicação</div>
  <h2 class="s-title">Problemas contextualizados</h2>
  <ol class="step-list">
    <li><span>Identifique a incógnita e defina uma variável (ex: <em>x</em>).</span></li>
    <li><span>Escreva a equação com base nas relações do problema.</span></li>
    <li><span>Resolva e interprete o resultado no contexto.</span></li>
  </ol>
  <div class="ex-box">
    <div class="ex-label">✦ Problema</div>
    <p style="color:var(--soft);margin-bottom:11px">Joana tem o dobro da idade de Lucas. A soma das idades é 36. Qual a idade de Lucas?</p>
    <div class="ex-steps">
      <div class="ex-step"><span>Seja \\(x\\) a idade de Lucas → Joana tem \\(2x\\)</span></div>
      <div class="ex-step"><span class="arr">→</span><span>\\(x + 2x = 36 \\Rightarrow 3x = 36\\)</span></div>
      <div class="ex-step"><span class="arr">→</span><span>\\(x = 12\\)</span><span class="ok">Lucas tem 12 anos ✓</span></div>
    </div>
  </div>
  <div class="tip-box">
    <span class="tip-icon">💡</span>
    <p class="tip-text">Aplique a mesma operação aos dois membros para preservar a igualdade. Se dividir, use um divisor diferente de zero.</p>
  </div>
</div>`,
 quiz:[
  {q:"Qual é a solução de 2x + 6 = 0?",
   opts:["x = 3", "x = 6", "x = −3", "x = −6"],ans:2,
   exp:"2x = −6 → x = −6 ÷ 2 = −3"},
  {q:"Resolva: 3(x − 2) = 4x + 1",
   opts:["x = −7", "x = 1", "x = 7", "x = −1"],ans:0,
   exp:"3x − 6 = 4x + 1 → −x = 7 → x = −7"},
  {q:"Joana tem o dobro da idade de Lucas. A soma das idades é 36. Qual a idade de Lucas?",
   opts:["18", "24", "9", "12"],ans:3,
   exp:"x + 2x = 36 → 3x = 36 → x = 12 anos"},
  {q:"Uma equação ax + b = 0 com a = 0 e b ≠ 0 é classificada como:",
   opts:["Determinada", "Indeterminada", "Impossível", "Quadrática"],ans:2,
   exp:"Com a = 0 e b ≠ 0, obtemos b = 0, que é uma contradição. Logo, é impossível (sem solução)"}
]},

// ───────────────────────────────────────────────────────────
// TRILHA 2
{id:2,title:"Sistemas Lineares",
 desc:"Resolva sistemas com duas incógnitas pelos métodos da substituição, adição e representação gráfica.",
 teoria:`
<div class="teoria-section">
  <div class="eyebrow">Conceito fundamental</div>
  <h2 class="s-title">O que é um sistema linear?</h2>
  <p class="s-text">Um <strong>sistema de equações lineares</strong> com duas incógnitas reúne equações que devem ser satisfeitas simultaneamente:</p>
  <div class="fbox">\\[ \\begin{cases} a_1 x + b_1 y = c_1 \\\\ a_2 x + b_2 y = c_2 \\end{cases} \\]</div>
  <table class="math-table">
    <thead><tr><th scope="col">Tipo</th><th scope="col">Sigla</th><th scope="col">Retas</th><th scope="col">Soluções</th></tr></thead>
    <tbody>
      <tr><td>Possível e Determinado</td><td><strong>SPD</strong></td><td>Secantes</td><td>Uma única</td></tr>
      <tr><td>Possível e Indeterminado</td><td><strong>SPI</strong></td><td>Coincidentes</td><td>Infinitas</td></tr>
      <tr><td>Impossível</td><td><strong>SI</strong></td><td>Paralelas distintas</td><td>Nenhuma</td></tr>
    </tbody>
  </table>
</div>
<div class="divider"></div>
<div class="teoria-section">
  <div class="eyebrow">Método 1</div>
  <h2 class="s-title">Substituição</h2>
  <ol class="step-list">
    <li><span>Isole uma incógnita em uma das equações.</span></li>
    <li><span>Substitua na outra equação e resolva.</span></li>
    <li><span>Encontre a segunda incógnita substituindo o valor obtido.</span></li>
  </ol>
  <div class="ex-box">
    <div class="ex-label">✦ Exemplo</div>
    <p style="color:var(--soft);margin-bottom:11px">\\(\\begin{cases} y = x - 1 \\\\ 2x + y = 7 \\end{cases}\\)</p>
    <div class="ex-steps">
      <div class="ex-step"><span>\\(2x + (x-1) = 7\\)</span><span class="note">(substitui y)</span></div>
      <div class="ex-step"><span class="arr">→</span><span>\\(3x = 8 \\Rightarrow x = \\dfrac{8}{3}\\)</span></div>
      <div class="ex-step"><span class="arr">→</span><span>\\(y = \\dfrac{8}{3} - 1 = \\dfrac{5}{3}\\)</span><span class="ok">✓</span></div>
    </div>
  </div>
</div>
<div class="divider"></div>
<div class="teoria-section">
  <div class="eyebrow">Método 2</div>
  <h2 class="s-title">Adição (Eliminação)</h2>
  <p class="s-text">Multiplique uma ou ambas as equações por constantes não nulas de modo que, ao somá-las, uma das incógnitas seja eliminada.</p>
  <div class="ex-box">
    <div class="ex-label">✦ Exemplo</div>
    <p style="color:var(--soft);margin-bottom:11px">\\(\\begin{cases} x + y = 5 \\\\ x - y = 1 \\end{cases}\\)</p>
    <div class="ex-steps">
      <div class="ex-step"><span>Somando: \\(2x = 6 \\Rightarrow x = 3\\)</span></div>
      <div class="ex-step"><span class="arr">→</span><span>\\(3 + y = 5 \\Rightarrow y = 2\\)</span><span class="ok">✓</span></div>
    </div>
  </div>
  <div class="tip-box">
    <span class="tip-icon">💡</span>
    <p class="tip-text">Ao eliminar uma incógnita em duas equações de retas, uma contradição indica retas paralelas distintas (SI). Uma identidade como 0 = 0 indica retas coincidentes (SPI).</p>
  </div>
</div>`,
 quiz:[
  {q:"Resolva: x + y = 5 e x − y = 1. Qual o valor de x?",
   opts:["x = 2", "x = 3", "x = 4", "x = 1"],ans:1,
   exp:"Somando as equações: 2x = 6 → x = 3"},
  {q:"Um sistema é classificado como Impossível (SI) quando as retas são:",
   opts:["Secantes", "Coincidentes", "Perpendiculares", "Paralelas distintas"],ans:3,
   exp:"Retas paralelas não se intersectam → sem solução → SI"},
  {q:"Resolva por substituição: 2x + y = 7 e y = x − 1. Qual o valor de x?",
   opts:["x = 3", "x = 8/3", "x = 2", "x = 4"],ans:1,
   exp:"2x + (x−1) = 7 → 3x = 8 → x = 8/3"},
  {q:"Como se classifica o sistema x + y = 3 e −x − y = −3?",
   opts:["SPI", "SPD", "SI", "Indefinido"],ans:0,
   exp:"A segunda equação é a primeira multiplicada por −1. Ambas representam a mesma reta, com infinitas soluções (SPI)."}
]},

// ───────────────────────────────────────────────────────────
// TRILHA 3
{id:3,title:"Inequações do 1º Grau",
 desc:"Resolva desigualdades lineares e represente soluções como intervalos na reta real.",
 teoria:`
<div class="teoria-section">
  <div class="eyebrow">Conceito fundamental</div>
  <h2 class="s-title">O que é uma inequação do 1º grau?</h2>
  <p class="s-text">Com a ≠ 0, as inequações do 1º grau assumem uma destas formas.</p>
  <div class="fbox">\\[ ax+b > 0 \\quad \\text{ou} \\quad ax+b < 0 \\] \\[ ax+b \\geq 0 \\quad \\text{ou} \\quad ax+b \\leq 0 \\]</div>
  <p class="s-text">A solução é um <strong>conjunto infinito de valores</strong>, representado como intervalo na reta real.</p>
</div>
<div class="divider"></div>
<div class="teoria-section">
  <div class="eyebrow">Regra fundamental</div>
  <h2 class="s-title">Cuidado ao multiplicar por negativo</h2>
  <div class="fbox">
    <p style="color:var(--soft);margin-bottom:8px;font-family:Inter">Ao multiplicar ou dividir ambos os membros por um número <span style="color:var(--danger)">negativo</span>, o sentido da desigualdade é <span style="color:var(--danger)">invertido</span>:</p>
    \\[ -2x > 6 \\;\\Longrightarrow\\; x < -3 \\]
  </div>
  <div class="ex-box">
    <div class="ex-label">✦ Resolução passo a passo</div>
    <p style="color:var(--soft);margin-bottom:11px">Resolva: \\(-2x + 4 \\geq 0\\)</p>
    <div class="ex-steps">
      <div class="ex-step"><span>\\(-2x \\geq -4\\)</span></div>
      <div class="ex-step"><span class="arr">→</span><span>\\(x \\leq 2\\)</span><span class="note">(÷ por −2: inverte ≥ para ≤)</span></div>
      <div class="ex-step"><span class="arr">→</span><span>\\(S = (-\\infty,\\; 2]\\)</span><span class="ok">✓</span></div>
    </div>
  </div>
</div>
<div class="divider"></div>
<div class="teoria-section">
  <div class="eyebrow">Representação</div>
  <h2 class="s-title">Notação de intervalos</h2>
  <table class="math-table">
    <thead><tr><th scope="col">Inequação</th><th scope="col">Intervalo</th><th scope="col">Extremo</th></tr></thead>
    <tbody>
      <tr><td>\\(x > a\\)</td><td>\\((a,+\\infty)\\)</td><td>Aberto em a (excluído)</td></tr>
      <tr><td>\\(x \\geq a\\)</td><td>\\([a,+\\infty)\\)</td><td>Fechado em a (incluído)</td></tr>
      <tr><td>\\(x < a\\)</td><td>\\((-\\infty,a)\\)</td><td>Aberto em a (excluído)</td></tr>
      <tr><td>\\(x \\leq a\\)</td><td>\\((-\\infty,a]\\)</td><td>Fechado em a (incluído)</td></tr>
    </tbody>
  </table>
  <div class="tip-box">
    <span class="tip-icon">⚠️</span>
    <p class="tip-text"><strong>Colchete</strong> [ ] → extremo <strong>incluído</strong> (≤ ou ≥). <strong>Parêntese</strong> ( ) → extremo <strong>excluído</strong> (< ou >).</p>
  </div>
</div>`,
 quiz:[
  {q:"Resolva: 3x − 9 > 0. A solução é:",
   opts:["x < 3", "x < −3", "x > −3", "x > 3"],ans:3,
   exp:"3x > 9 → dividindo por 3 (positivo, sinal mantido): x > 3"},
  {q:"Ao multiplicar os dois membros de uma inequação por número NEGATIVO, o que acontece?",
   opts:["Nada muda", "A solução é zerada", "O sinal é invertido", "Soma-se 1 a ambos os lados"],ans:2,
   exp:"Regra fundamental: multiplicar ou dividir por negativo inverte o sentido da desigualdade"},
  {q:"Qual é o conjunto solução de −2x + 4 ≥ 0?",
   opts:["x ≤ 2", "x ≥ 2", "x ≥ −2", "x ≤ −2"],ans:0,
   exp:"−2x ≥ −4 → ao ÷ por −2 (negativo): x ≤ 2"},
  {q:"O intervalo [−1, 4) corresponde à inequação:",
   opts:["−1 < x < 4", "−1 ≤ x < 4", "−1 < x ≤ 4", "−1 ≤ x ≤ 4"],ans:1,
   exp:"Colchete em −1 → incluído (≤); parêntese em 4 → excluído (<): logo −1 ≤ x < 4"}
]},

// ───────────────────────────────────────────────────────────
// TRILHA 4
{id:4,title:"Plano Cartesiano e Função Afim",
 desc:"Domine o plano cartesiano e a função afim — ferramenta essencial para modelar situações com variação linear.",
 teoria:`
<div class="teoria-section">
  <div class="eyebrow">Geometria analítica</div>
  <h2 class="s-title">O plano cartesiano</h2>
  <p class="s-text">O <strong>plano cartesiano</strong> é formado por dois eixos perpendiculares: eixo horizontal <strong>x</strong> (abscissas) e eixo vertical <strong>y</strong> (ordenadas). Intersectam-se na <strong>origem O(0, 0)</strong>.</p>
  <table class="math-table">
    <thead><tr><th scope="col">Quadrante</th><th scope="col">Sinal de x</th><th scope="col">Sinal de y</th></tr></thead>
    <tbody>
      <tr><td>1° (I)</td><td>+ (positivo)</td><td>+ (positivo)</td></tr>
      <tr><td>2° (II)</td><td>− (negativo)</td><td>+ (positivo)</td></tr>
      <tr><td>3° (III)</td><td>− (negativo)</td><td>− (negativo)</td></tr>
      <tr><td>4° (IV)</td><td>+ (positivo)</td><td>− (negativo)</td></tr>
    </tbody>
  </table>
</div>
<div class="divider"></div>
<div class="teoria-section">
  <div class="eyebrow">Função afim</div>
  <h2 class="s-title">Definição e coeficientes</h2>
  <div class="fbox">\\[ f(x) = ax + b, \\quad a,b \\in \\mathbb{R} \\]</div>
  <table class="math-table">
    <thead><tr><th scope="col">Parâmetro</th><th scope="col">Nome</th><th scope="col">Significado</th></tr></thead>
    <tbody>
      <tr><td>\\(a\\)</td><td>Coef. angular</td><td>Inclinação da reta; taxa de variação</td></tr>
      <tr><td>\\(b\\)</td><td>Coef. linear</td><td>Ponto onde a reta corta o eixo y</td></tr>
    </tbody>
  </table>
  <div class="ex-box">
    <div class="ex-label">✦ Crescimento e Decrescimento</div>
    <div class="ex-steps">
      <div class="ex-step"><span style="color:var(--success)">●</span><span>\\(a > 0\\): função <strong>crescente</strong> — reta sobe da esquerda para a direita.</span></div>
      <div class="ex-step"><span style="color:var(--danger)">●</span><span>\\(a < 0\\): função <strong>decrescente</strong> — reta desce da esquerda para a direita.</span></div>
    </div>
  </div>
</div>
<div class="divider"></div>
<div class="teoria-section">
  <div class="eyebrow">Gráfico</div>
  <h2 class="s-title">Como traçar a reta</h2>
  <ol class="step-list">
    <li><span>Calcule dois pontos com abscissas distintas (ex: \\(x = 0\\) e \\(x = 1\\)).</span></li>
    <li><span>Marque os pontos no plano cartesiano.</span></li>
    <li><span>Trace a reta que passa por esses dois pontos.</span></li>
  </ol>
  <div class="ex-box">
    <div class="ex-label">✦ Exemplo — f(x) = 2x − 4</div>
    <div class="ex-steps">
      <div class="ex-step"><span>\\(x = 0 \\Rightarrow f(0) = -4\\) → ponto \\((0,\\,-4)\\)</span></div>
      <div class="ex-step"><span>\\(x = 2 \\Rightarrow f(2) = 0\\) → ponto \\((2,\\,0)\\)</span></div>
      <div class="ex-step"><span class="arr">→</span><span>Reta crescente (\\(a=2>0\\)), corta y em \\(-4\\)</span><span class="ok">✓</span></div>
    </div>
  </div>
  <div class="tip-box">
    <span class="tip-icon">💡</span>
    <p class="tip-text">O zero da função é o valor de x para o qual f(x) = 0. Se a ≠ 0, esse valor é −b/a. Se a = 0, a função é constante.</p>
  </div>
</div>`,
 quiz:[
  {q:"Na função f(x) = 2x − 4, qual o valor de f(3)?",
   opts:["2", "6", "10", "−4"],ans:0,
   exp:"f(3) = 2·3 − 4 = 6 − 4 = 2"},
  {q:"O coeficiente angular de f(x) = −3x + 5 é:",
   opts:["5", "3", "−5", "−3"],ans:3,
   exp:"Na forma f(x) = ax + b, o coeficiente angular é a = −3"},
  {q:"Em qual quadrante está o ponto (−2, 3)?",
   opts:["1°", "3°", "2°", "4°"],ans:2,
   exp:"x < 0 e y > 0 → 2° quadrante"},
  {q:"Uma função afim f(x) = ax + b é DECRESCENTE quando:",
   opts:["a > 0", "b > 0", "b < 0", "a < 0"],ans:3,
   exp:"O coeficiente angular a determina o crescimento. a < 0 → reta descende → função decrescente"}
]},

// ───────────────────────────────────────────────────────────
// TRILHA 5
{id:5,title:"Equações do 2º Grau",
 desc:"Resolva equações quadráticas com Bhaskara, fatoração e use as relações de Viète entre raízes e coeficientes.",
 teoria:`
<div class="teoria-section">
  <div class="eyebrow">Conceito fundamental</div>
  <h2 class="s-title">Equação do 2° grau</h2>
  <div class="fbox">\\[ ax^2 + bx + c = 0, \\quad a \\neq 0 \\]</div>
  <p class="s-text">Os coeficientes a, b e c são reais. Nos números complexos, há duas raízes contadas com multiplicidade. Nos reais, pode haver duas raízes distintas, uma raiz dupla ou nenhuma raiz.</p>
  <table class="math-table">
    <thead><tr><th scope="col">Caso</th><th scope="col">Denominação</th><th scope="col">Exemplo</th></tr></thead>
    <tbody>
      <tr><td>\\(b = 0\\)</td><td>Incompleta sem b</td><td>\\(ax^2 + c = 0\\)</td></tr>
      <tr><td>\\(c = 0\\)</td><td>Incompleta sem c</td><td>\\(ax^2 + bx = 0\\)</td></tr>
      <tr><td>\\(b \\neq 0,\\; c \\neq 0\\)</td><td>Completa</td><td>\\(ax^2 + bx + c = 0\\)</td></tr>
    </tbody>
  </table>
</div>
<div class="divider"></div>
<div class="teoria-section">
  <div class="eyebrow">Resolução</div>
  <h2 class="s-title">Fórmula de Bhaskara</h2>
  <div class="fbox">\\[ x = \\frac{-b \\pm \\sqrt{\\Delta}}{2a} \\qquad \\text{onde} \\qquad \\Delta = b^2 - 4ac \\]</div>
  <table class="math-table">
    <thead><tr><th scope="col">Valor de Δ</th><th scope="col">Raízes reais</th><th scope="col">Gráfico</th></tr></thead>
    <tbody>
      <tr><td>\\(\\Delta > 0\\)</td><td>Duas distintas: \\(x_1 \\neq x_2\\)</td><td>Cruza o eixo x em 2 pontos</td></tr>
      <tr><td>\\(\\Delta = 0\\)</td><td>Uma dupla: \\(x_1 = x_2\\)</td><td>Tangente ao eixo x</td></tr>
      <tr><td>\\(\\Delta < 0\\)</td><td>Nenhuma raiz real</td><td>Não toca o eixo x</td></tr>
    </tbody>
  </table>
  <div class="ex-box">
    <div class="ex-label">✦ Exemplo completo</div>
    <p style="color:var(--soft);margin-bottom:11px">Resolva: \\(x^2 - 5x + 6 = 0\\)&nbsp;&nbsp;(a=1, b=−5, c=6)</p>
    <div class="ex-steps">
      <div class="ex-step"><span>\\(\\Delta = (-5)^2 - 4(1)(6) = 25 - 24 = 1\\)</span></div>
      <div class="ex-step"><span class="arr">→</span><span>\\(x = \\dfrac{5 \\pm 1}{2}\\)</span></div>
      <div class="ex-step"><span class="arr">→</span><span>\\(x_1 = 3 \\quad \\text{e} \\quad x_2 = 2\\)</span><span class="ok">✓</span></div>
    </div>
  </div>
</div>
<div class="divider"></div>
<div class="teoria-section">
  <div class="eyebrow">Relações de Viète</div>
  <h2 class="s-title">Soma e produto das raízes</h2>
  <div class="fbox">\\[ x_1 + x_2 = -\\frac{b}{a} \\qquad\\qquad x_1 \\cdot x_2 = \\frac{c}{a} \\]</div>
  <div class="tip-box">
    <span class="tip-icon">💡</span>
    <p class="tip-text">Verificação rápida do exemplo anterior: soma = 3+2 = 5 = −(−5)/1 ✓ &nbsp;|&nbsp; produto = 3×2 = 6 = 6/1 ✓</p>
  </div>
</div>`,
 quiz:[
  {q:"Calcule o discriminante (Δ) de x² − 5x + 6 = 0:",
   opts:["25", "1", "−1", "5"],ans:1,
   exp:"Δ = (−5)² − 4·1·6 = 25 − 24 = 1"},
  {q:"Uma equação do 2° grau com Δ < 0 possui:",
   opts:["Nenhuma raiz real", "Duas raízes reais distintas", "Uma raiz real dupla", "Uma raiz racional"],ans:0,
   exp:"Δ < 0 → √Δ não existe nos reais → sem raízes reais"},
  {q:"Qual é o conjunto completo de soluções reais de x² − 9 = 0?",
   opts:["x = 3", "x = ±3", "x = 9", "x = ±√3"],ans:1,
   exp:"x² = 9 → x = ±√9 = ±3"},
  {q:"Nas relações de Viète, o produto das raízes (x₁ · x₂) é:",
   opts:["−b/a", "b/a", "c/a", "−c/a"],ans:2,
   exp:"Produto das raízes = c/a. Soma das raízes = −b/a"}
]},

// ───────────────────────────────────────────────────────────
// TRILHA 6
{id:6,title:"Função Quadrática",
 desc:"Estude a função quadrática, o gráfico em parábola, o vértice e como resolver inequações do 2º grau.",
 teoria:`
<div class="teoria-section">
  <div class="eyebrow">Conceito fundamental</div>
  <h2 class="s-title">Função quadrática</h2>
  <div class="fbox">\\[ f(x) = ax^2 + bx + c, \\quad a \\neq 0 \\]</div>
  <p class="s-text">Seu gráfico é uma <strong>parábola</strong>. O sinal de \\(a\\) determina a concavidade:</p>
  <div class="ex-box">
    <div class="ex-label">✦ Concavidade</div>
    <div class="ex-steps">
      <div class="ex-step"><span style="color:var(--success)">▲</span><span>\\(a > 0\\): concavidade voltada para <strong>cima</strong> — ponto de mínimo.</span></div>
      <div class="ex-step"><span style="color:var(--danger)">▽</span><span>\\(a < 0\\): concavidade voltada para <strong>baixo</strong> — ponto de máximo.</span></div>
    </div>
  </div>
</div>
<div class="divider"></div>
<div class="teoria-section">
  <div class="eyebrow">Vértice da parábola</div>
  <h2 class="s-title">Ponto de máximo ou mínimo</h2>
  <div class="fbox">\\[ V = \\left( -\\frac{b}{2a},\\; -\\frac{\\Delta}{4a} \\right) \\quad \\text{onde} \\quad \\Delta = b^2 - 4ac \\]</div>
  <div class="ex-box">
    <div class="ex-label">✦ Exemplo — f(x) = x² − 4x + 3</div>
    <div class="ex-steps">
      <div class="ex-step"><span>\\(a=1,\\; b=-4,\\; c=3\\)</span></div>
      <div class="ex-step"><span class="arr">→</span><span>\\(x_V = -\\dfrac{-4}{2\\cdot1} = 2\\)</span></div>
      <div class="ex-step"><span class="arr">→</span><span>\\(y_V = f(2) = 4 - 8 + 3 = -1\\)</span></div>
      <div class="ex-step"><span class="arr">→</span><span>\\(V = (2,\\;-1)\\)</span><span class="ok">mínimo (a > 0) ✓</span></div>
    </div>
  </div>
</div>
<div class="divider"></div>
<div class="teoria-section">
  <div class="eyebrow">Inequações do 2° grau</div>
  <h2 class="s-title">Usando o sinal da parábola</h2>
  <p class="s-text">Observe o discriminante. Se Δ &lt; 0, a função tem o sinal de a. Se Δ = 0, ela se anula apenas no vértice e tem o sinal de a nos demais pontos. A tabela considera duas raízes reais distintas, x₁ &lt; x₂.</p>
  <table class="math-table">
    <thead><tr><th scope="col">a > 0 (concavidade ↑)</th><th scope="col">Resultado</th></tr></thead>
    <tbody>
      <tr><td>\\(f(x) > 0\\)</td><td>\\(x < x_1\\) ou \\(x > x_2\\)</td></tr>
      <tr><td>\\(f(x) < 0\\)</td><td>\\(x_1 < x < x_2\\) (entre as raízes)</td></tr>
    </tbody>
  </table>
  <div class="ex-box">
    <div class="ex-label">✦ Exemplo — x² − x − 2 < 0</div>
    <div class="ex-steps">
      <div class="ex-step"><span>Raízes: \\(x_1 = -1,\\; x_2 = 2\\)</span></div>
      <div class="ex-step"><span>\\(a = 1 > 0\\) → parábola abre para cima</span></div>
      <div class="ex-step"><span class="arr">→</span><span>\\(f(x) < 0\\) entre as raízes: \\(-1 < x < 2\\)</span><span class="ok">✓</span></div>
    </div>
  </div>
  <div class="tip-box">
    <span class="tip-icon">💡</span>
    <p class="tip-text">Com duas raízes distintas e \\(a < 0\\), a regra é <strong>invertida</strong>: a parábola é negativa <em>fora</em> do intervalo entre as raízes e positiva <em>entre</em> elas.</p>
  </div>
</div>`,
 quiz:[
  {q:"A parábola de f(x) = −2x² + 3x − 1 abre para:",
   opts:["Cima", "Direita", "Baixo", "Esquerda"],ans:2,
   exp:"a = −2 < 0 → concavidade voltada para baixo"},
  {q:"O vértice de f(x) = x² − 4x + 3 tem abscissa:",
   opts:["x = −2", "x = 4", "x = 3", "x = 2"],ans:3,
   exp:"x_V = −b/(2a) = −(−4)/(2·1) = 4/2 = 2"},
  {q:"Para f(x) = x² − x − 2, a solução de f(x) < 0 é:",
   opts:["−1 < x < 2", "x < −1 ou x > 2", "x > 2", "x < −1"],ans:0,
   exp:"Raízes: x₁ = −1 e x₂ = 2. a > 0 → negativa entre as raízes: −1 < x < 2"},
  {q:"Qual é o valor MÍNIMO de f(x) = x² − 6x + 10?",
   opts:["10", "1", "−6", "0"],ans:1,
   exp:"x_V = 3; y_V = 9 − 18 + 10 = 1. Como a > 0, esse é o mínimo"}
]},

// ───────────────────────────────────────────────────────────
// TRILHA 7
{id:7,title:"Equações Especiais",
 desc:"Resolva equações com frações algébricas, valor absoluto e radicais, com atenção às restrições e verificação das soluções.",
 teoria:`
<div class="teoria-section">
  <div class="eyebrow">Tipo 1</div>
  <h2 class="s-title">Equações Fracionárias</h2>
  <p class="s-text">São equações em que a incógnita aparece no denominador. Para resolver:</p>
  <ol class="step-list">
    <li><span>Identifique as <strong>restrições</strong>: valores de x que zeram o denominador (não podem ser solução).</span></li>
    <li><span>Multiplique ambos os membros pelo <strong>MMC</strong> dos denominadores.</span></li>
    <li><span>Resolva a equação inteira resultante.</span></li>
    <li><span>Verifique se a solução não viola as restrições.</span></li>
  </ol>
  <div class="ex-box">
    <div class="ex-label">✦ Exemplo</div>
    <p style="color:var(--soft);margin-bottom:11px">Resolva: \\(\\dfrac{2}{x-1} = \\dfrac{3}{x+1}\\)</p>
    <div class="ex-steps">
      <div class="ex-step"><span>Restrições: \\(x \\neq 1\\) e \\(x \\neq -1\\)</span></div>
      <div class="ex-step"><span>\\(2(x+1) = 3(x-1)\\)</span><span class="note">(produto cruzado)</span></div>
      <div class="ex-step"><span class="arr">→</span><span>\\(2x + 2 = 3x - 3\\)</span></div>
      <div class="ex-step"><span class="arr">→</span><span>\\(x = 5\\)</span><span class="ok">✓ (não viola restrições)</span></div>
    </div>
  </div>
</div>
<div class="divider"></div>
<div class="teoria-section">
  <div class="eyebrow">Tipo 2</div>
  <h2 class="s-title">Equações Modulares</h2>
  <p class="s-text">O <strong>módulo</strong> (valor absoluto) de x é a distância de x até a origem:</p>
  <div class="fbox">\\[ |x| = \\begin{cases} x & \\text{se } x \\geq 0 \\\\ -x & \\text{se } x < 0 \\end{cases} \\]</div>
  <p class="s-text">Para resolver \\(|f(x)| = k\\) com \\(k \\geq 0\\):</p>
  <div class="fbox">\\[ |f(x)| = k \\;\\Longrightarrow\\; f(x) = k \\quad \\text{ou} \\quad f(x) = -k \\]</div>
  <div class="ex-box">
    <div class="ex-label">✦ Exemplo</div>
    <p style="color:var(--soft);margin-bottom:11px">Resolva: \\(|x - 3| = 5\\)</p>
    <div class="ex-steps">
      <div class="ex-step"><span>\\(x - 3 = 5 \\Rightarrow x = 8\\)</span></div>
      <div class="ex-step"><span>\\(x - 3 = -5 \\Rightarrow x = -2\\)</span></div>
      <div class="ex-step"><span class="arr">→</span><span>\\(S = \\{-2,\\; 8\\}\\)</span><span class="ok">✓</span></div>
    </div>
  </div>
</div>
<div class="divider"></div>
<div class="teoria-section">
  <div class="eyebrow">Tipo 3</div>
  <h2 class="s-title">Equações Irracionais</h2>
  <p class="s-text">Contêm radicais com a incógnita. A estratégia é elevar ambos os membros à potência que elimina o radical — mas isso pode introduzir <strong>raízes estranhas</strong>!</p>
  <ol class="step-list">
    <li><span>Isole o radical em um dos membros.</span></li>
    <li><span>Eleve ambos os lados à potência correspondente ao índice do radical.</span></li>
    <li><span>Resolva a equação resultante.</span></li>
    <li><span><strong>Verifique obrigatoriamente</strong> todas as soluções na equação original.</span></li>
  </ol>
  <div class="ex-box">
    <div class="ex-label">✦ Exemplo</div>
    <p style="color:var(--soft);margin-bottom:11px">Resolva: \\(\\sqrt{x + 4} = 3\\)</p>
    <div class="ex-steps">
      <div class="ex-step"><span>\\((\\sqrt{x+4})^2 = 3^2\\)</span></div>
      <div class="ex-step"><span class="arr">→</span><span>\\(x + 4 = 9 \\Rightarrow x = 5\\)</span></div>
      <div class="ex-step"><span>Verificação: \\(\\sqrt{5+4} = \\sqrt{9} = 3\\)</span><span class="ok">✓</span></div>
    </div>
  </div>
  <div class="tip-box">
    <span class="tip-icon">⚠️</span>
    <p class="tip-text"><strong>Raízes estranhas:</strong> ao elevar ao quadrado, é possível que surjam valores que não satisfazem a equação original. A verificação é <em>obrigatória</em> neste tipo de equação.</p>
  </div>
</div>`,
 quiz:[
  {q:"Que cuidado é necessário em uma equação com incógnita no denominador?",
   opts:["Ignorar os denominadores", "Dividir pelos numeradores", "Elevar ao quadrado", "Excluir os valores que anulam os denominadores"],ans:3,
   exp:"Uma fração só está definida quando seu denominador é diferente de zero."},
  {q:"Quais são todas as soluções de |x − 3| = 5?",
   opts:["x = 8", "x = 8 ou x = −2", "x = −2", "x = 2 ou x = −8"],ans:1,
   exp:"|x−3| = 5 → x−3 = 5 (x=8) ou x−3 = −5 (x=−2)"},
  {q:"A equação √(x + 4) = 3 tem como solução:",
   opts:["x = 7", "x = 1", "x = 5", "x = −1"],ans:2,
   exp:"(√(x+4))² = 9 → x+4 = 9 → x = 5. Verificação: √9 = 3"},
  {q:"Por que devemos verificar as soluções de equações irracionais?",
   opts:["Elevar ao quadrado pode gerar raízes estranhas", "Para simplificar os cálculos", "Por exigência do currículo", "Para encontrar novas raízes"],ans:0,
   exp:"Elevar ao quadrado pode introduzir soluções que não satisfazem a equação original. Verificação é obrigatória"}
]},

// ───────────────────────────────────────────────────────────
// TRILHA 8
{id:8,title:"Exponenciais e Logaritmos",
 desc:"Explore as funções exponencial e logarítmica, suas propriedades e como resolver equações em contextos como finanças e ciências.",
 teoria:`
<div class="teoria-section">
  <div class="eyebrow">Função exponencial</div>
  <h2 class="s-title">f(x) = aˣ</h2>
  <div class="fbox">\\[ f(x) = a^x, \\quad a > 0,\\; a \\neq 1 \\]</div>
  <table class="math-table">
    <thead><tr><th scope="col">Condição</th><th scope="col">Comportamento</th><th scope="col">Propriedade</th></tr></thead>
    <tbody>
      <tr><td>\\(a > 1\\)</td><td>Crescente</td><td>Quanto maior x, maior f(x)</td></tr>
      <tr><td>\\(0 < a < 1\\)</td><td>Decrescente</td><td>Quanto maior x, menor f(x)</td></tr>
      <tr><td>Toda base válida</td><td>\\(f(0) = 1\\)</td><td>Passa sempre pelo ponto (0, 1)</td></tr>
    </tbody>
  </table>
  <div class="ex-box">
    <div class="ex-label">✦ Equação Exponencial — Exemplo</div>
    <p style="color:var(--soft);margin-bottom:11px">Resolva: \\(2^x = 32\\)</p>
    <div class="ex-steps">
      <div class="ex-step"><span>\\(2^x = 2^5\\)</span><span class="note">(escreva 32 como potência de 2)</span></div>
      <div class="ex-step"><span class="arr">→</span><span>\\(x = 5\\)</span><span class="ok">✓</span></div>
    </div>
  </div>
</div>
<div class="divider"></div>
<div class="teoria-section">
  <div class="eyebrow">Logaritmos</div>
  <h2 class="s-title">Definição e relação com exponencial</h2>
  <div class="fbox">\\[ \\log_a b = x \\;\\Longleftrightarrow\\; a^x = b \\quad (a > 0,\\; a \\neq 1,\\; b > 0) \\]</div>
  <p class="s-text">O logaritmo responde à pergunta: <em>"a que potência devo elevar a base \\(a\\) para obter \\(b\\)?"</em></p>
  <div class="ex-box">
    <div class="ex-label">✦ Exemplos</div>
    <div class="ex-steps">
      <div class="ex-step"><span>\\(\\log_2 8 = 3\\)</span><span class="note">pois \\(2^3 = 8\\)</span></div>
      <div class="ex-step"><span>\\(\\log_{10} 1000 = 3\\)</span><span class="note">pois \\(10^3 = 1000\\)</span></div>
      <div class="ex-step"><span>\\(\\log_5 1 = 0\\)</span><span class="note">pois \\(5^0 = 1\\) (sempre)</span></div>
    </div>
  </div>
</div>
<div class="divider"></div>
<div class="teoria-section">
  <div class="eyebrow">Propriedades</div>
  <h2 class="s-title">Leis dos logaritmos</h2>
  <p class="s-text">Considere M e N positivos, k real e uma base a positiva e diferente de 1.</p>
  <div class="fbox">
    \\[ \\log_a(M \\cdot N) = \\log_a M + \\log_a N \\]
    \\[ \\log_a\\!\\left(\\frac{M}{N}\\right) = \\log_a M - \\log_a N \\]
    \\[ \\log_a(M^k) = k \\cdot \\log_a M \\]
  </div>
  <div class="ex-box">
    <div class="ex-label">✦ Mudança de base</div>
    <div class="ex-steps">
      <div class="ex-step"><span>\\(\\log_a b = \\dfrac{\\log_c b}{\\log_c a}\\)</span><span class="note">(c qualquer base válida)</span></div>
      <div class="ex-step"><span>Ex: \\(\\log_3 9 = \\dfrac{\\log 9}{\\log 3} = \\dfrac{2\\log 3}{\\log 3} = 2\\)</span><span class="ok">✓</span></div>
    </div>
  </div>
  <div class="tip-box">
    <span class="tip-icon">💡</span>
    <p class="tip-text"><strong>Logaritmo decimal</strong> (base 10): escreve-se simplesmente <em>log x</em>. <strong>Logaritmo natural</strong> (base e ≈ 2,718): escreve-se <em>ln x</em>. Ambos são amplamente usados em finanças, física e biologia.</p>
  </div>
</div>`,
 quiz:[
  {q:"Resolva: 2ˣ = 32",
   opts:["x = 5", "x = 4", "x = 6", "x = 16"],ans:0,
   exp:"2⁵ = 32, portanto x = 5"},
  {q:"log₂(8) é igual a:",
   opts:["4", "2", "3", "6"],ans:2,
   exp:"2³ = 8, portanto log₂(8) = 3"},
  {q:"Para a e b positivos e uma mesma base válida, a que equivale log(a · b)?",
   opts:["log(a) · log(b)", "log(a) + log(b)", "log(a) − log(b)", "log(a)^log(b)"],ans:1,
   exp:"Propriedade do produto: log(a·b) = log(a) + log(b)"},
  {q:"Se log₁₀(x) = 2, então x é:",
   opts:["20", "10", "1000", "100"],ans:3,
   exp:"log₁₀(x) = 2 → x = 10² = 100"}
]}
];
