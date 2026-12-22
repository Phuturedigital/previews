// Locally bundled suggestions. Customers can always enter an unlisted address.
(()=>{
const regions={
'Gauteng':{
Johannesburg:'Sandton|Randburg|Rosebank|Fourways|Bryanston|Hyde Park|Dunkeld|Illovo|Melrose|Melrose Arch|Melrose North|Parkhurst|Parktown|Parktown North|Parkview|Parkwood|Greenside|Emmarentia|Linden|Northcliff|Cresta|Fairland|Blackheath|Blairgowrie|Victory Park|Craighall|Craighall Park|Houghton Estate|Killarney|Norwood|Oaklands|Orange Grove|Bramley|Waverley|Highlands North|Sydenham|Linksfield|Observatory|Yeoville|Berea|Hillbrow|Braamfontein|Newtown|Marshalltown|Maboneng|Jeppestown|Kensington|Cyrildene|Bruma|Bezuidenhout Valley|Troyville|Doornfontein|Joubert Park|Auckland Park|Westdene|Melville|Brixton|Westbury|Mayfair|Fordsburg|Crosby|Langlaagte|Ormonde|Crown Mines|Booysens|Turffontein|Robertsham|Mondeor|Winchester Hills|Glenvista|Glenanda|Bassonia|Mulbarton|Oakdene|Rosettenville|The Hill|South Hills|Kibler Park|Naturena|Eldorado Park|Lenasia|Ennerdale|Orange Farm|Soweto|Alexandra|Midrand|Roodepoort',
Sandton:'Sandown|Sandhurst|Strathavon|Morningside|Morningside Manor|Benmore Gardens|Atholl|Inanda|Wierda Valley|Rivonia|Edenburg|Woodmead|Sunninghill|Paulshof|Lonehill|Douglasdale|Dainfern|Broadacres|Magaliessig|Beverley|Wendywood|Gallo Manor|Buccleuch|Kelvin|Marlboro|Kramerville|Linbro Park|Hurlingham|Riverclub|Parkmore|Glenadrienne|Lyme Park|Petervale',
Randburg:'Ferndale|Bordeaux|Robindale|Robin Hills|Randpark Ridge|Randpark|Fontainebleau|Bromhof|Boskop|Northgate|North Riding|Northriding|Olivedale|Jukskei Park|Sharonlea|Sonneglans|Sundowner|Boskruin|Kensington B|Darrenwood|Aldara Park|Malanshof|President Ridge|Praegville|Beverley Gardens|Windsor East|Windsor West|Risidale|Northwold|Jackal Creek|Cosmo City|Kya Sand',
Roodepoort:'Florida|Florida Glen|Florida Park|Constantia Kloof|Weltevreden Park|Weltevredenpark|Allen’s Nek|Honeydew|Honeydew Ridge|Wilgeheuwel|Radiokop|Little Falls|Ruimsig|Strubens Valley|Eagle Canyon|Helderkruin|Horizon View|Discovery|Lindhaven|Poortview|Roodekrans',
Midrand:'Waterfall|Waterfall City|Halfway House|Halfway Gardens|Vorna Valley|Noordwyk|Carlswald|Kyalami|Kyalami Hills|Kyalami Estate|Barbeque Downs|Grand Central|Glen Austin|Randjespark|Erand Gardens|Blue Hills|Crowthorne|Ivory Park',
Soweto:'Diepkloof|Orlando East|Orlando West|Naledi|Protea Glen|Protea North|Pimville|Meadowlands|Dobsonville|Chiawelo|Dube|Jabulani|Moroka|Zola',
Pretoria:'Hatfield|Brooklyn|Menlyn|Menlo Park|Lynnwood|Lynnwood Ridge|Arcadia|Sunnyside|Pretoria West|Pretoria North|Pretoria Central|Waterkloof|Waterkloof Ridge|Groenkloof|Garsfontein|Faerie Glen|Moreleta Park|Equestria|Silver Lakes|Montana|Wonderboom|Queenswood|Waverley|Rietfontein|Villieria|Kilner Park|Moot|East Lynne|Hazelwood|Muckleneuk|Erasmuskloof|Elardus Park|La Montagne|Mamelodi|Soshanguve|Atteridgeville|Akasia|Amandasig|Karenpark',
Centurion:'The Reeds|Rooihuiskraal|Highveld|Lyttelton|Eldoraigne|Wierdapark|Irene|Midstream Estate|Zwartkop|Die Hoewes|Centurion Central|Amberfield|Clubview|Heuweloord|Raslouw|Kosmosdal|Pierre van Ryneveld|Valhalla|Laudium',
Ekurhuleni:'Germiston|Bedfordview|Edenvale|Kempton Park|Benoni|Boksburg|Springs|Brakpan|Alberton|Tembisa|Thembisa|Katlehong|Vosloorus|Daveyton|Nigel|Tsakane|Wadeville',
Edenvale:'Greenstone Hill|Edenglen|Dowerglen|Eden Glen|Modderfontein|Hurlyvale',
'Kempton Park':'Glen Marais|Birchleigh|Norkem Park|Bonaero Park|Spartan|Pomona|Isando|Rhodesfield',
Alberton:'Brackenhurst|Brackendowns|Meyersdal|New Redruth|Albertsdal|Randhart',
Benoni:'Rynfield|Northmead|Farrarmere|Brentwood Park|Lakefield',
Boksburg:'Beyers Park|Parkrand|Sunward Park|Bartlett|Witfield',
Krugersdorp:'Noordheuwel|Kenmare|Rangeview|Kagiso|Featherbrooke Estate',
'':'Lanseria|Muldersdrift|Randfontein|Westonaria|Carletonville|Vereeniging|Vanderbijlpark|Meyerton|Heidelberg|Cullinan|Bronkhorstspruit|Magaliesburg|Hammanskraal|Sebokeng|Sharpeville'},
'Western Cape':{'Cape Town':'Sea Point|Green Point|Gardens|Camps Bay|Clifton|Woodstock|Observatory|Rondebosch|Newlands|Claremont|Kenilworth|Constantia|Wynberg|Muizenberg|Hout Bay|Milnerton|Table View|Bloubergstrand|Parklands|Century City|Bellville|Durbanville|Parow|Brackenfell|Kuils River|Somerset West|Strand|Mitchells Plain|Khayelitsha','':'Stellenbosch|Paarl|Wellington|Worcester|Franschhoek|Hermanus|George|Knysna|Mossel Bay|Plettenberg Bay|Oudtshoorn|Langebaan'},
'KwaZulu-Natal':{Durban:'Durban North|Umhlanga|Umhlanga Rocks|Berea|Morningside|Musgrave|Glenwood|Westville|Pinetown|Hillcrest|Kloof|La Lucia|Phoenix|Chatsworth|Bluff|Amanzimtoti|Umlazi','':'Pietermaritzburg|Ballito|Richards Bay|Empangeni|Newcastle|Ladysmith|Margate|Port Shepstone|Howick|Umkomaas'},
'Free State':{Bloemfontein:'Westdene|Langenhoven Park|Universitas|Dan Pienaar|Fichardt Park','':'Welkom|Ladybrand|Bethlehem|Sasolburg|Kroonstad|Parys|Harrismith|Clarens|Phuthaditjhaba|Botshabelo'},
'North West':{'':'Rustenburg|Potchefstroom|Hartbeespoort|Brits|Klerksdorp|Mahikeng|Sun City|Lichtenburg|Mooinooi'},
Mpumalanga:{'':'Mbombela|Nelspruit|Emalahleni|Witbank|Middelburg|Secunda|White River|Ermelo|Barberton|Hazyview|Standerton|Delmas'},
Limpopo:{'':'Polokwane|Tzaneen|Thohoyandou|Mokopane|Bela-Bela|Musina|Lephalale|Louis Trichardt|Hoedspruit|Modimolle'},
'Eastern Cape':{'':'Gqeberha|Port Elizabeth|East London|Mthatha|Kariega|Uitenhage|Makhanda|Grahamstown|Jeffreys Bay|Port Alfred|Komani|Queenstown|Bhisho'},
'Northern Cape':{'':'Kimberley|Upington|Springbok|Kathu|Kuruman|De Aar|Colesberg'}
};
const places=new Set();
for(const [province,areas] of Object.entries(regions)){
  places.add(province);
  for(const [city,list] of Object.entries(areas)){
    if(city&&![...places].some(place=>place.startsWith(city+', ')&&place.endsWith(', '+province)))places.add(city+', '+province);
    for(const suburb of list.split('|'))places.add([suburb,city,province].filter(Boolean).join(', '));
  }
}
const normalize=s=>s.toLowerCase().replace(/[^a-z0-9]/g,'');
const options=[...places].map(name=>[name,normalize(name)]);
const box=document.createElement('div');
box.id='place-menu';box.hidden=true;box.setAttribute('role','listbox');document.body.append(box);
let active,selected=-1;
function close(){
  box.hidden=true;selected=-1;
  if(active){active.setAttribute('aria-expanded','false');active.removeAttribute('aria-activedescendant')}
  active=null;
}
function position(){
  if(!active)return;
  const rect=active.getBoundingClientRect(),width=Math.min(innerWidth-24,Math.max(310,rect.width));
  const above=innerHeight-rect.bottom<215&&rect.top>innerHeight-rect.bottom;
  Object.assign(box.style,{width:width+'px',left:Math.max(12,Math.min(rect.left-10,innerWidth-width-12))+'px',
    top:above?'auto':rect.bottom+9+'px',bottom:above?innerHeight-rect.top+8+'px':'auto',
    maxHeight:Math.max(45,Math.min(252,(above?rect.top:innerHeight-rect.bottom)-24))+'px'});
}
function suggest(input){
  close();
  const value=input.value,term=normalize(value.split(',').pop());
  if(term.length<2)return;
  const prefix=value.includes(',')?value.slice(0,value.lastIndexOf(',')+1)+' ':'';
  const matches=options.filter(([,key])=>key.startsWith(term)).slice(0,6);
  if(!matches.length)return;
  active=input;box.replaceChildren();
  matches.forEach(([name],i)=>{
    const opt=document.createElement('div');opt.role='option';opt.id='area-'+i;opt.textContent=name;
    opt.onmousedown=e=>e.preventDefault();
    opt.onclick=()=>{
      input.value=prefix+name;
      input.dispatchEvent(new Event('input',{bubbles:true}));
      input.dispatchEvent(new Event('change',{bubbles:true}));
      input.focus();input.setSelectionRange(0,0);input.scrollLeft=0;close();
    };
    box.append(opt);
  });
  box.hidden=false;box.scrollTop=0;input.setAttribute('aria-expanded','true');position();
}
document.querySelectorAll('#route input,[name="from-address"],[name="to-address"]').forEach(field=>{
  field.autocomplete='off';field.setAttribute('role','combobox');field.setAttribute('aria-autocomplete','list');
  field.setAttribute('aria-expanded','false');field.setAttribute('aria-controls',box.id);
  field.addEventListener('input',()=>suggest(field));
  field.addEventListener('blur',()=>{if(active===field)close()});
  field.addEventListener('keydown',e=>{
    if(e.key==='Escape'){close();return}
    if(e.key==='ArrowDown'||e.key==='ArrowUp'){
      if(!active)suggest(field);
      if(!active)return;
      e.preventDefault();
      const n=box.children.length;
      selected=selected<0?(e.key==='ArrowDown'?0:n-1):(selected+(e.key==='ArrowDown'?1:-1)+n)%n;
      [...box.children].forEach((opt,i)=>opt.setAttribute('aria-selected',String(i===selected)));
      field.setAttribute('aria-activedescendant',box.children[selected].id);
      box.children[selected].scrollIntoView({block:'nearest'});
    }else if(e.key==='Enter'&&active&&selected>=0){e.preventDefault();box.children[selected].click()}
    else if(e.key==='Enter')close();
  });
});
addEventListener('resize',position);addEventListener('scroll',position,true);
})();
