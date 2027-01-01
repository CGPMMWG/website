
(()=>{
const box=document.getElementById('calculadora'),fields=[...box.querySelectorAll('input')],head=box.querySelector('strong'),body=box.querySelector('.fer-answer div')
const fmt=c=>(c/100).toLocaleString('es-AR',{maximumFractionDigits:2})
function show(a,b){head.textContent=a;body.textContent=b}
function calc(){
if(fields.some(f=>!f.value||!f.validity.valid||f.valueAsNumber>1e11))return show('Revisá los tres importes','Usá valores positivos o cero, con hasta dos decimales y sin separar los miles.')
const [budget,price,cost]=fields.map(f=>Math.round(f.valueAsNumber*100)),unit=price-cost
if(!budget)return show('No hay inversión para recuperar.','Ingresá el costo de la campaña o feria.')
if(unit<=0)return show('Revisá el precio y el costo del pedido.','Con esos valores no queda dinero para cubrir la inversión. Usá el precio del pedido completo y verificá que todos los importes estén en la misma moneda.')
const n=Math.ceil(budget/unit),left=n*unit-budget
show('Necesitás '+n.toLocaleString('es-AR')+(n===1?' pedido':' pedidos'), 'Por cada pedido quedan '+fmt(unit)+' ('+fmt(price)+' − '+fmt(cost)+'). Con '+(n===1?'ese pedido':'esos pedidos')+' recuperás '+fmt(budget)+(left?' y quedan '+fmt(left)+' adicionales.':' exactamente.')+(n>=100?' Verificá que hayas ingresado el precio del pedido completo y no el de una unidad.':''))
}
fields.forEach(f=>f.addEventListener('input',calc));box.querySelector('button').onclick=()=>{fields.forEach(f=>f.value=f.defaultValue);calc()};calc()
})()
