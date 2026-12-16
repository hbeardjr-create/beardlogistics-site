document.addEventListener('DOMContentLoaded',function(){var toggle=document.querySelector('.bl-shared-header .mobile-toggle'),links=document.getElementById('bl-main-nav');if(!toggle||!links)return;toggle.closest('header').classList.add('bl-nav-ready');function setOpen(open){links.classList.toggle('open',open);toggle.setAttribute('aria-expanded',String(open));}toggle.addEventListener('click',function(){setOpen(!links.classList.contains('open'));});links.addEventListener('click',function(e){if(e.target.closest('a'))setOpen(false);});document.addEventListener('keydown',function(e){if(e.key==='Escape'&&links.classList.contains('open')){setOpen(false);toggle.focus();}});});
document.addEventListener('DOMContentLoaded',()=>{
 const form=document.getElementById('quote-form'); if(!form)return;
 const select=form.elements.namedItem('service'),pickup=form.elements.namedItem('pickup'),delivery=form.elements.namedItem('delivery'),details=form.elements.namedItem('details');
 if(!select||!pickup||!delivery||!details)return;
 const options={freight:'Full Truckload / LTL',warehouse:'Warehouse Storage',crossdock:'Cross-Docking / Transloading',rework:'Freight Recovery / Rework',project:'Project Logistics',chemical:'Chemical Distribution'};
 const params=new URLSearchParams(location.search);
 if(Object.hasOwn(options,params.get('service')) && !select.value)select.value=options[params.get('service')];
 const sources=["services","warehousing","baton-rouge-warehouse","industrial-warehousing","chemical-warehousing","cross-docking","baton-rouge-cross-dock","transloading-services","freight-recovery","load-shift-repair","emergency-freight-recovery","project-cargo","final-mile-delivery","chemical-distribution","distribution"];
 if(sources.includes(params.get('from')))form.dataset.source='beardlogistic.com/'+params.get('from')+'/quote-request';
 function update(){
  const freight=['Full Truckload / LTL','Hotshot / Sprinter / Expedited','Flatbed / Specialized'].includes(select.value);
  pickup.required=delivery.required=freight;
  form.querySelector('label[for="pickup"]').textContent=freight?'Pickup location *':'Pickup location (if known)';
  form.querySelector('label[for="delivery"]').textContent=freight?'Delivery location *':'Delivery location (if known)';
  const hints={'Warehouse Storage':'Pallet count, storage duration, commodity and expected arrival. Locations are optional.','Cross-Docking / Transloading':'Commodity, trailer type, pallet count or dimensions, and arrival timing.','Freight Recovery / Rework':'Describe the load issue, trailer location and urgency.','Chemical Distribution':'Product, quantity, specifications and delivery requirements.','Project Logistics':'Equipment, dimensions, weights, locations and required timeline.'};
  document.getElementById('service-hint').textContent=hints[select.value]||(freight?'Include pickup and delivery locations and the requested timeline.':'Describe what you need. Our team can help identify the service.');
  details.placeholder=hints[select.value]||'Commodity, dimensions, weight, deadlines and special handling.';
 }
 select.addEventListener('change',update);update();
});
