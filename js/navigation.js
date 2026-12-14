/* ISMIR 2027 shared navigation, inspired by ISMIR 2026.
 * Edit MENU once to update every page.
 * Set visible:true and provide a real URL when a new page is ready.
 */
(() => {
  const MENU = [
    {label:'Home',href:'index.html',visible:true},
    {label:'About',visible:true,items:[
      {label:'About the Conference',href:'index.html#about'},
      {label:'Important Dates',href:'index.html#dates'},
      {label:'Organising Committee',href:'organising-committee.html'},
      {label:'Code of Conduct',href:'code-of-conduct.html'}
    ]},
    {label:'Program',visible:true,items:[
      {label:'Programme Overview',href:'programme.html'},
      {label:'Keynote Speakers',href:'keynotes.html'},
      {label:'Accepted Papers',href:'accepted-papers.html'}
    ]},
    {label:'Author & Presenter Information',visible:true,items:[
      {label:'Author Guidelines',href:'author-guidelines.html'},
      {label:'Presenter Information',href:'presenter-information.html'}
    ]},
    {label:'Calls',visible:true,items:[
      {label:'Call for Papers',href:'call-for-papers.html'},
      {label:'Call for Tutorials',href:'call-for-tutorials.html'}
    ]},
    {label:'Diversity',visible:true,items:[
      {label:'New-to-ISMIR Mentoring',href:'new-to-ismir.html'}
    ]},
    {label:'Attend',visible:true,items:[
      {label:'Registration',href:'registration.html'},
      {label:'Venue & Travel',href:'venue-travel.html'},
      {label:'Accommodation',href:'accommodation.html'},
      {label:'Visa Information',href:'visa.html'}
    ]},
    {label:'Sponsors',visible:true,items:[
      {label:'Sponsorship Opportunities',href:'index.html#sponsorship'},
      {label:'Our Sponsors',href:'sponsors.html'}
    ]},
    {label:'Workshop',visible:true,href:'workshop.html'},
    {label:'FAQ',visible:true,href:'faq.html'},
    {label:'ISMIR Society ↗',visible:true,href:'https://ismir.net/',external:true,pill:true}
  ];
  const header=document.querySelector('#site-navigation');
  if(!header)return;
  const inner=document.createElement('div');inner.className='site-header-inner';
  const brand=document.createElement('a');brand.className='site-brand';brand.href='index.html';brand.setAttribute('aria-label','ISMIR 2027 home');
  const logo=document.createElement('img');logo.src='ismir2027-logo.png?v=5';logo.alt='ISMIR 2027 London logo';logo.width=154;logo.height=86;brand.append(logo);inner.append(brand);
  const toggle=document.createElement('button');toggle.type='button';toggle.className='site-mobile-toggle';toggle.textContent='☰ Menu';toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-controls','site-menu-links');inner.append(toggle);
  const nav=document.createElement('nav');nav.id='site-menu-links';nav.className='site-links';nav.setAttribute('aria-label','Main navigation');
  const makeLink=item=>{const a=document.createElement('a');a.href=item.href;a.textContent=item.label;if(item.pill)a.classList.add('site-pill');if(item.external){a.target='_blank';a.rel='noopener noreferrer';}return a;};
  MENU.filter(item=>item.visible!==false).forEach(item=>{
    const children=item.items?.filter(x=>x.visible!==false);
    if(!children?.length){if(item.href)nav.append(makeLink(item));return;}
    const group=document.createElement('details');group.className='site-menu';
    const title=document.createElement('summary');title.textContent=item.label;
    const list=document.createElement('div');list.className='site-menu-list';
    children.forEach(x=>list.append(makeLink(x)));
    group.append(title,list);nav.append(group);
  });
  inner.append(nav);header.append(inner);
  const menus=[...nav.querySelectorAll('details.site-menu')];
  menus.forEach(menu=>menu.addEventListener('toggle',()=>{if(menu.open)menus.forEach(other=>{if(other!==menu)other.open=false;});}));
  toggle.addEventListener('click',()=>{const open=nav.classList.toggle('site-links-open');toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?'✕ Close':'☰ Menu';if(!open)menus.forEach(m=>m.open=false);});
  document.addEventListener('click',event=>{if(!header.contains(event.target))menus.forEach(m=>m.open=false);});
  nav.addEventListener('keydown',event=>{if(event.key==='Escape'){const open=menus.find(m=>m.open);if(open){open.open=false;open.querySelector('summary').focus();}else if(nav.classList.contains('site-links-open')){toggle.click();toggle.focus();}}});
})();
