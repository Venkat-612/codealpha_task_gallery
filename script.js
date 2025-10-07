/* Basic calculator logic with real-time evaluation and keyboard support */
const displayEl = document.getElementById('display');
const buttonsEl = document.querySelector('.buttons');

let expression = '';
let justEvaluated = false;

function updateDisplay(val){
  displayEl.textContent = val === '' ? '0' : val;
}

function safeEval(expr){
  // Convert visual operators to JS operators
  const jsExpr = expr.replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-');
  try{
    // Avoid unsafe characters
    if(/[^0-9+\-*/.%() ]/.test(jsExpr)) return 'ERR';
    const res = Function('return (' + jsExpr + ')')();
    if(res === Infinity || res === -Infinity || Number.isNaN(res)) return 'ERR';
    // Trim trailing .0
    return (Math.round((res + Number.EPSILON) * 1e12) / 1e12).toString();
  }catch(e){
    return 'ERR';
  }
}

function tryUpdateRealtime(){
  if(expression === ''){ updateDisplay('0'); return; }
  const last = expression[expression.length-1];
  // Only evaluate if last char is a number or ')'
  if(/[0-9)]/.test(last)){
    const r = safeEval(expression);
    updateDisplay(r);
  } else {
    updateDisplay(expression);
  }
}

function appendValue(v){
  if(justEvaluated && /[0-9.]/.test(v)){
    expression = '';
    justEvaluated = false;
  }
  expression += v;
  tryUpdateRealtime();
}

function doAction(action){
  switch(action){
    case 'clear': expression = ''; updateDisplay('0'); break;
    case 'negate':
      if(expression === '') return;
      // try to negate last number
      expression = expression.replace(/(\d+(?:\.\d+)?)$/,(m)=>{ return '('+(-Number(m))+')';});
      tryUpdateRealtime();
      break;
    case 'percent':
      // convert last number to percentage
      expression = expression.replace(/(\d+(?:\.\d+)?)$/,(m)=>{ return '('+(Number(m)/100)+')';});
      tryUpdateRealtime();
      break;
    case 'equals':
      const r = safeEval(expression);
      updateDisplay(r);
      expression = r === 'ERR' ? '' : r.toString();
      justEvaluated = true;
      break;
    case 'add': appendValue('+'); break;
    case 'subtract': appendValue('−'); break;
    case 'multiply': appendValue('×'); break;
    case 'divide': appendValue('÷'); break;
  }
}

buttonsEl.addEventListener('click',(e)=>{
  const btn = e.target.closest('button');
  if(!btn) return;
  const val = btn.dataset.value;
  const action = btn.dataset.action;
  if(val !== undefined){
    // prevent multiple decimals in the current number
    if(val === '.'){
      const m = expression.match(/(\d+\.?\d*)$/);
      if(m && m[0].includes('.')) return;
      if(!m) expression += '0';
    }
    appendValue(val);
  } else if(action){
    doAction(action);
  }
});

// Keyboard support
window.addEventListener('keydown',(e)=>{
  const k = e.key;
  if(/^[0-9]$/.test(k)) return appendValue(k);
  if(k === '.'){
    // same decimal rules
    const m = expression.match(/(\d+\.?\d*)$/);
    if(m && m[0].includes('.')) return;
    if(!m) expression += '0';
    return appendValue('.');
  }
  if(k === 'Enter' || k === '='){
    e.preventDefault();
    return doAction('equals');
  }
  if(k === 'Backspace'){
    expression = expression.slice(0,-1);
    tryUpdateRealtime();
    return;
  }
  if(k === '+' ) return doAction('add');
  if(k === '-' ) return doAction('subtract');
  if(k === '*' ) return doAction('multiply');
  if(k === '/' ) return doAction('divide');
  if(k === '%') return doAction('percent');
  if(k.toLowerCase() === 'c') return doAction('clear');
});

// Expose for debugging
window._calc = { get expression(){ return expression }, setExpression(v){ expression = v; tryUpdateRealtime(); } };

// initial
updateDisplay('0');
