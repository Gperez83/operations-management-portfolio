/* Pure calculations shared by browser demos and offline tests. All inputs are fictional. */
(function(root){
'use strict';
const sum=xs=>xs.reduce((a,b)=>a+b,0);
const ratio=(n,d)=>d>0?n/d:null;
const money=n=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0}).format(n);
const pct=n=>n===null?'—':(n*100).toFixed(1)+'%';
function dispatch(zones,stops){
 const totalRoutes=sum(zones.map(z=>z.routes)),totalDemand=sum(zones.map(z=>z.demand));
 const evaluate=routes=>zones.map((z,i)=>({...z,routes:routes[i],capacity:routes[i]*stops,covered:Math.min(z.demand,routes[i]*stops),gap:Math.max(0,z.demand-routes[i]*stops)}));
 const initial=evaluate(zones.map(z=>z.routes));
 // Exhaustive three-zone capacity allocation; prioritize coverage, then fewest route transfers.
 let best=null;
 for(let a=0;a<=totalRoutes;a++)for(let b=0;b<=totalRoutes-a;b++){
  const routes=[a,b,totalRoutes-a-b],rows=evaluate(routes);
  const gap=sum(rows.map(z=>z.gap)),moves=sum(routes.map((n,i)=>Math.abs(n-zones[i].routes)))/2;
  if(!best||gap<best.gap||gap===best.gap&&moves<best.moves)best={rows,gap,moves};
 }
 return {initial,proposed:best.rows,gap:sum(initial.map(z=>z.gap)),newGap:best.gap,moves:best.moves,totalDemand,totalRoutes,capacity:totalRoutes*stops};
}
function cost({revenue,staffed,rate,other,required,orders}){
 const labor=staffed*rate,expense=labor+other,profit=revenue-expense;
 return {labor,other,expense,profit,margin:ratio(profit,revenue),coverage:ratio(staffed,required),laborRatio:ratio(labor,revenue),perOrder:ratio(expense,orders)};
}
const pilotBaseline={orders:3820,onTime:3410,required:1580,staffed:1430,surveys:226,positive:192,revenue:98000,labor:33200,incidents:17};
function pilot(x){
 return {timeliness:ratio(x.onTime,x.orders),coverage:ratio(x.staffed,x.required),satisfaction:ratio(x.positive,x.surveys),laborRatio:ratio(x.labor,x.revenue),review:ratio(x.reviewed,x.incidents),incidents:x.incidents};
}
function pilotGate(x){
 const k=pilot(x),valid=x.orders>0&&x.required>0&&x.surveys>0&&x.revenue>0&&x.onTime<=x.orders&&x.positive<=x.surveys&&x.reviewed<=x.incidents&&Object.values(x).filter(v=>typeof v==='number').every(v=>Number.isFinite(v)&&v>=0);
 if(!valid)return {valid:false,pass:false,k};
 const reviews=x.incidents===0||x.reviewed===x.incidents;
 return {valid:true,k,pass:k.timeliness>=.95&&k.coverage>=.95&&k.satisfaction>=.90&&k.laborRatio<=.30&&reviews&&x.safety&&x.comparable};
}
const api={sum,ratio,money,pct,dispatch,cost,pilot,pilotGate,pilotBaseline};
if(typeof module==='object'&&module.exports)module.exports=api;else root.Models=api;
})(typeof globalThis==='object'?globalThis:this);
