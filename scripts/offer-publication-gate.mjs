export function publicationGate(offer){
 const missing=[];
 if(!offer||typeof offer!=='object'||Array.isArray(offer))return {ready:false,missing:['offer record']};
 if(offer.status!=='verified')missing.push('verified editorial status');
 if(offer.promotionPermission!==true)missing.push('documented promotion permission');
 if(offer.placementApproved!==true)missing.push('documented website placement approval');
 if(!Array.isArray(offer.markets)||offer.markets.length===0||offer.markets.some(x=>typeof x!=='string'||!/^[A-Z]{2}$/.test(x)))missing.push('explicit ISO country eligibility');
 for(const field of ['sourceUrl','url']){try{if(new URL(offer[field]).protocol!=='https:')missing.push('HTTPS '+field)}catch{missing.push('valid HTTPS '+field)}}
 if(!/^\d{4}-\d{2}-\d{2}$/.test(offer.checkedAt||'')||Number.isNaN(Date.parse(offer.checkedAt+'T00:00:00Z')))missing.push('valid evidence check date');
 if(offer.expires&&(!/^\d{4}-\d{2}-\d{2}$/.test(offer.expires)||Number.isNaN(Date.parse(offer.expires+'T00:00:00Z'))||offer.expires<new Date().toISOString().slice(0,10)))missing.push('valid non-expired promotion date');
 if(typeof offer.customerBenefit!=='string'||!offer.customerBenefit.trim())missing.push('evidenced customer benefit');
 if(typeof offer.conditions!=='string'||!offer.conditions.trim())missing.push('material customer conditions');
 if(offer.affiliate===true&&offer.affiliateDisclosure!=='near-link')missing.push('affiliate disclosure placement');
 return {ready:missing.length===0,missing};
}
