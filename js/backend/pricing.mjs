// Mirror of billing.calc (SQL is the source of truth for invoices). Used for quotes and previews.
export function calcPrice({pricingType,fixedFee=0,perSeat=0,includedSeats=0,minSeats=0,tiers=[]},seats,{discountPct=0,taxRate=0.1}={}){
 const lines=[];
 if(pricingType==='per_seat'){const q=Math.max(seats,minSeats);lines.push({kind:'seats',qty:q,unit:perSeat,amount:q*perSeat});}
 else if(pricingType==='fixed')lines.push({kind:'fixed',qty:1,unit:fixedFee,amount:fixedFee});
 else if(pricingType==='hybrid'){lines.push({kind:'fixed',qty:1,unit:fixedFee,amount:fixedFee,includedSeats});const q=Math.max(seats-includedSeats,0);if(q>0)lines.push({kind:'extra_seats',qty:q,unit:perSeat,amount:q*perSeat});}
 else if(pricingType==='tiered'){
  if(fixedFee>0)lines.push({kind:'fixed',qty:1,unit:fixedFee,amount:fixedFee});
  const billable=Math.max(seats,minSeats);let prev=0;
  for(const t of [...tiers].sort((a,b)=>(a.upTo??Infinity)-(b.upTo??Infinity))){
   if(prev>=billable)break;const to=Math.min(billable,t.upTo??Infinity);const q=to-prev;
   if(q>0)lines.push({kind:'tier',from:prev+1,to,qty:q,unit:t.perSeat,amount:q*t.perSeat});prev=to;
  }
 }else throw Error('invalid pricing type');
 const subtotal=lines.reduce((s,l)=>s+l.amount,0);
 const discount=Math.floor(subtotal*discountPct/100);
 const tax=Math.floor((subtotal-discount)*taxRate+1e-9);
 return {lines,subtotal,discount,tax,total:subtotal-discount+tax,taxRate};
}
