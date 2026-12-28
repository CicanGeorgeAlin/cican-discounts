import assert from 'node:assert/strict';
import {publicationGate} from './offer-publication-gate.mjs';
const valid={status:'verified',promotionPermission:true,placementApproved:true,markets:['US'],sourceUrl:'https://merchant.example/promo',url:'https://merchant.example/shop',checkedAt:'2026-12-28',expires:'2027-01-31',customerBenefit:'10% off eligible items',conditions:'US customers; exclusions apply',affiliate:true,affiliateDisclosure:'near-link'};
assert.equal(publicationGate(valid).ready,true);
for(const [field,value] of [
 ['status','draft'],['promotionPermission',false],['placementApproved',false],['markets',[]],['markets',['WORLD']],['sourceUrl','http://merchant.example'],['url','javascript:alert(1)'],['checkedAt','not-a-date'],['expires','2020-01-01'],['customerBenefit',''],['conditions',''],['affiliateDisclosure','footer-only']
]){
 const result=publicationGate({...valid,[field]:value});
 assert.equal(result.ready,false,field+' must block publication');
 assert.ok(result.missing.length>0);
}
assert.equal(publicationGate(null).ready,false);
console.log('Offer publication gate tests passed');
