const regionData = [
 ['Tây Bắc','Ẩm thực miền núi nổi bật với mắc khén, hạt dổi, nếp và cách nướng truyền thống.',[['Xôi ngũ sắc Sơn La','xôi ngũ sắc sơn la','Nếp nhuộm màu từ thực vật, thường xuất hiện trong dịp lễ.'],['Cơm lam','cơm lam','Gạo nếp nướng trong ống tre.'],['Pa pỉnh tộp','pa pỉnh tộp','Cá nướng gập, ướp mắc khén, sả và rau thơm; đặc trưng của người Thái.'],['Chẩm chéo','chẩm chéo','Gia vị chấm từ mắc khén, ớt, tỏi và muối.'],['Bê chao Mộc Châu','bê chao mộc châu','Thịt bê thái miếng, ướp gừng sả rồi chao dầu nóng.'],['Thịt trâu gác bếp','thịt trâu gác bếp','Thịt trâu tẩm gia vị, hong khói theo phương pháp truyền thống.'],['Gà nướng mắc khén','gà nướng mắc khén','Món gà nướng thơm mắc khén, sả và hạt dổi.'],['Thịt lợn bản nướng riềng sả','thịt lợn bản nướng riềng sả','Thịt lợn nướng gia vị núi rừng, ăn cùng xôi hoặc cơm.']]],
 ['Đông Bắc & món Bắc','Ẩm thực vùng cao Đông Bắc có ngô, hạt tam giác mạch và các món hầm. Khám phá thêm món xôi vò quen thuộc ở miền Bắc.',[['Mèn mén Hà Giang','mèn mén hà giang','Món ngô đồ hai lượt của người Mông trên cao nguyên đá.'],['Gà đen hầm nấm hương','gà đen hầm nấm hương','Cách hầm gia đình từ đặc sản gà đen vùng cao.'],['Bánh tam giác mạch áp chảo','bánh tam giác mạch áp chảo','Bánh bột hạt tam giác mạch phiên bản áp chảo.'],['Xôi vò đậu xanh','xôi vò đậu xanh','Món nếp áo đậu xanh, phổ biến ở miền Bắc.']]],
 ['Miền Trung','Hương vị đậm đà, nhiều món dùng mắm, ớt và hải sản.',[['Bún bò Huế','bún bò huế','Nước dùng thơm sả, mắm ruốc.'],['Mì Quảng','mì quảng','Sợi mì gạo, ít nước dùng, ăn cùng rau và bánh tráng.'],['Cao lầu Hội An','cao lầu hội an','Sợi cao lầu, thịt xá xíu và rau sống.'],['Bánh bèo Huế','bánh bèo chén','Bánh gạo hấp ăn cùng tôm chấy.'],['Bánh bột lọc Huế','bánh bột lọc huế','Bánh bột năng nhân tôm thịt.'],['Bún mắm nêm Đà Nẵng','bún mắm nêm đà nẵng','Bún trộn mắm nêm, rau và thịt.'],['Don Quảng Ngãi','don quảng ngãi','Nước don ngọt thanh ăn cùng bánh tráng.'],['Bánh hồng Bình Định','bánh hồng bình định','Bánh nếp dừa dẻo ngọt.'],['Bún cá ngừ miền Trung','bún cá ngừ miền trung','Bún nước cá ngừ, dứa và cà chua.']]],
 ['Miền Nam','Ẩm thực phong phú với sản vật sông nước, rau vườn và nước dừa.',[['Cơm tấm sườn nướng','cơm tấm sườn nướng','Cơm tấm ăn cùng sườn và nước mắm.'],['Hủ tiếu Nam Vang','hủ tiếu nam vang','Món hủ tiếu phổ biến ở Nam Bộ, có nguồn gốc Campuchia.'],['Bánh xèo','bánh xèo','Bánh giòn nhân tôm thịt, ăn với rau.'],['Canh chua cá','canh chua cá','Canh vị chua ngọt với cá và rau.'],['Cá kho tộ','cá kho tộ','Cá kho đậm vị trong tộ.'],['Bún mắm','bún mắm','Nước dùng từ mắm cá, ăn với rau và hải sản.'],['Gỏi cuốn','gỏi cuốn','Bánh tráng cuốn rau, bún, tôm thịt.'],['Lẩu mắm','lẩu mắm','Món lẩu Nam Bộ với mắm cá, rau và các loại thịt, cá.'],['Gỏi sầu đâu An Giang','gỏi sầu đâu an giang','Gỏi lá sầu đâu ăn được với khô cá, xoài và mắm me.']]]
];
let regionIndex=0;
function renderRegions() {
  const [name, intro, items] = regionData[regionIndex];
  document.getElementById('region-buttons').innerHTML = regionData.map((r,i) =>
    `<button type="button" aria-pressed="${i===regionIndex}" class="px-4 py-2 rounded-xl border text-sm font-bold ${i===regionIndex?'bg-orange-600 text-white border-orange-600':'border-slate-200 dark:border-slate-700 hover:bg-orange-50 dark:hover:bg-slate-800'}" onclick="regionIndex=${i};renderRegions()">${r[0]}</button>`).join('');
  document.getElementById('region-intro').textContent = intro;
  document.getElementById('region-grid').innerHTML = items.map(([title,key,desc]) => {
    const r = key && initialRecipes.find(x => x.title.toLowerCase() === key);
    if (r) return `<article class="flex flex-col gap-2">${createRecipeCardHTML(r)}<p class="text-xs text-slate-500 dark:text-slate-400 px-2 leading-relaxed">${desc}</p></article>`;
    return `<article class="p-4 rounded-2xl border dark:border-slate-700"><h3 class="font-bold text-lg">${title}</h3><p class="text-sm my-2">${desc}</p><p class="text-xs text-slate-500">Giới thiệu đặc sản • Chưa có công thức chi tiết</p></article>`;
  }).join('');
  window.lucide?.createIcons();
}

// Server-backed SQLite accounts. Only the session cookie authenticates API calls.
let authUser=null, accountRegisterMode=true, method='email', accountDashboardView='settings';
let serverReady=false, serverChecking=false, serverChecked=false, accountWriteQueue=Promise.resolve();
const previewKey='cookbook_preview_account_v2', previewSession='cookbook_preview_active_v2', previewUsersKey='cookbook_preview_users_v3';
let accountSubmitting=false;
function emptyAccountState(){return {user:null,favorites:[],customRecipes:[],history:[],reviews:{},preferences:{theme:'system',motionPaused:false}};}
let serverAccountData=emptyAccountState();
function isPreviewAccount(){return authUser?.method==='demo';}
function localBackendRequired(){return ['localhost','127.0.0.1','[::1]'].includes(window.location.hostname);}
function demoAvailable(){return serverChecked&&!serverReady&&!serverChecking&&!localBackendRequired();}
function readPreviewUsers(){try{const users=JSON.parse(localStorage.getItem(previewUsersKey)||'[]');return Array.isArray(users)?users:[];}catch{return [];}}
function previewDataKey(id){return id==='preview'?previewKey:previewKey+':'+id;}
function readPreviewState(record){
  const state=emptyAccountState();
  try{
    const old=JSON.parse(localStorage.getItem(previewDataKey(record.id))||'null');
    if(old&&typeof old==='object'){
      for(const k of ['favorites','customRecipes','history'])if(Array.isArray(old[k]))state[k]=old[k];
      if(old.reviews&&typeof old.reviews==='object'&&!Array.isArray(old.reviews))state.reviews=old.reviews;
      if(old.preferences&&typeof old.preferences==='object')state.preferences={...state.preferences,...old.preferences};
      if(old.user?.id===record.id&&old.user.name)record={...record,name:String(old.user.name).slice(0,80)};
    }
  }catch{}
  state.user={id:record.id,name:record.name,method:'demo',identity:record.username||'Khách CookBook'};
  return state;
}
function previewSessionRecord(){
  try{
    const id=sessionStorage.getItem(previewSession);
    // Preserve the previously released guest preview and its history.
    if(id==='1')return {id:'preview',name:'Khách CookBook',username:'Tài khoản trải nghiệm'};
    return readPreviewUsers().find(user=>user.id===id)||null;
  }catch{return null;}
}
function beginPreview(record){
  const state=readPreviewState(record);
  try{sessionStorage.setItem(previewSession,record.id==='preview'?'1':record.id);}catch{throw Error('Trình duyệt không cho phép lưu phiên dùng thử.');}
  accountDashboardView='settings';
  setServerAccountData(state);applyServerPreferences();renderAccount();message('');
}
function normalizeDemoUsername(value){
  const name=String(value||'').trim().toLowerCase();
  if(!/^[a-z0-9._-]{3,24}$/.test(name))throw Error('Tên đăng nhập thử cần 3–24 ký tự chữ, số, dấu chấm, gạch ngang hoặc gạch dưới.');
  return name;
}
function hex(bytes){return Array.from(new Uint8Array(bytes),b=>b.toString(16).padStart(2,'0')).join('');}
async function demoPinDigest(pin,salt){
  if(!/^[0-9]{6}$/.test(pin))throw Error('Mã PIN thử cần đúng 6 chữ số.');
  if(!globalThis.crypto?.subtle)throw Error('Hãy mở website bằng HTTPS để sử dụng tài khoản trải nghiệm.');
  const key=await crypto.subtle.importKey('raw',new TextEncoder().encode(pin),{name:'PBKDF2'},false,['deriveBits']);
  const bytes=await crypto.subtle.deriveBits({name:'PBKDF2',salt:Uint8Array.from(salt.match(/../g),s=>parseInt(s,16)),iterations:120000,hash:'SHA-256'},key,256);
  return hex(bytes);
}
async function registerPreview(name,username,pin){
  username=normalizeDemoUsername(username);
  name=String(name||'').trim().replace(/[<>]/g,'').slice(0,80);
  if(!name)throw Error('Vui lòng nhập tên hiển thị.');
  if(!globalThis.crypto?.subtle)throw Error('Hãy mở website bằng HTTPS để dùng tài khoản trải nghiệm.');
  const salt=hex(crypto.getRandomValues(new Uint8Array(16)));
  const digest=await demoPinDigest(pin,salt);
  const users=readPreviewUsers();
  if(users.some(u=>u.username===username))throw Error('Tên đăng nhập thử đã được sử dụng.');
  if(users.length>=30)throw Error('Trình duyệt đã đạt giới hạn tài khoản trải nghiệm.');
  const record={id:'demo-'+hex(crypto.getRandomValues(new Uint8Array(16))),username,name,salt,digest};
  try{localStorage.setItem(previewUsersKey,JSON.stringify([...users,record]));}catch{throw Error('Trình duyệt không cho phép lưu tài khoản trải nghiệm.');}
  return username;
}
async function loginPreview(username,pin){
  username=normalizeDemoUsername(username);
  const record=readPreviewUsers().find(u=>u.username===username);
  if(!record||await demoPinDigest(pin,record.salt)!==record.digest)throw Error('Sai tên đăng nhập hoặc mã PIN thử. Hãy đăng ký trước nếu chưa có tài khoản.');
  beginPreview(record);
}
function previewMutation(path,data){
  if(path==='logout'){
    try{sessionStorage.removeItem(previewSession);}catch{}
    return emptyAccountState();
  }
  const state=JSON.parse(JSON.stringify(serverAccountData));
  const recipe=allRecipes.find(r=>r.id===data.recipeId);
  switch(path){
    case 'profile': {
      const name=String(data.name||'').trim().replace(/[<>]/g,'').slice(0,80);
      if(!name)throw Error('Vui lòng nhập tên.');
      state.user.name=name;break;
    }
    case 'preferences':
      if(['system','light','dark'].includes(data.theme))state.preferences.theme=data.theme;
      if(typeof data.motionPaused==='boolean')state.preferences.motionPaused=data.motionPaused;
      break;
    case 'history':
      if(!recipe)throw Error('Không tìm thấy công thức.');
      state.history.unshift({recipeId:recipe.id,title:recipe.title,completedAt:Date.now(),servings:Math.min(100,Math.max(1,Math.round(Number(data.servings)||4)))});
      state.history=state.history.slice(0,200);break;
    case 'history/clear':state.history=[];break;
    case 'favorites':
      if(!recipe)throw Error('Không tìm thấy công thức.');
      state.favorites=state.favorites.filter(id=>id!==recipe.id);
      if(data.favorite)state.favorites.unshift(recipe.id);
      break;
    case 'custom-recipes':
      if(!data.recipe||!data.recipe.id||!data.recipe.title)throw Error('Công thức không hợp lệ.');
      if(state.customRecipes.length>=300)throw Error('Đã đạt giới hạn công thức cá nhân.');
      state.customRecipes.unshift(data.recipe);break;
    case 'reviews':
      if(!recipe)throw Error('Không tìm thấy công thức.');
      state.reviews[recipe.id]=[{author:state.user.name,rating:Math.min(5,Math.max(1,Number(data.rating)||1)),text:String(data.text||'').slice(0,1500),date:new Date().toLocaleDateString('vi-VN')},...(state.reviews[recipe.id]||[])].slice(0,50);
      break;
    default:throw Error('Tính năng này chỉ dành cho tài khoản đã đăng ký.');
  }
  try{localStorage.setItem(previewDataKey(state.user.id),JSON.stringify(state));}catch{throw Error('Trình duyệt không còn chỗ lưu hoặc không cho phép lưu dữ liệu.');}
  return state;
}
const el=id=>document.getElementById(id);
function accountKey(key){ return key; } // Guest-only local storage; signed-in data uses the API.
function message(s){el('account-message').textContent=authUser?'':s;el('account-dashboard-message').textContent=authUser?s:'';}
function setMethod(m){method=m;renderAccount();}
function setAccountMode(register){
  accountRegisterMode=register;
  el('account-password').value='';el('account-confirm').value='';
  el('account-password').type='password';el('account-password-toggle').setAttribute('aria-pressed','false');
  el('account-password-toggle').setAttribute('aria-label','Hiện mật khẩu');
  el('account-password-toggle').innerHTML='<i data-lucide="eye" aria-hidden="true"></i>';
  renderAccount();
}
async function accountRequest(path,body){
  let response;
  try {
    const options={credentials:'same-origin',cache:'no-store',headers:{Accept:'application/json'}};
    if(body!==undefined){options.method='POST';options.headers['Content-Type']='application/json';options.headers['X-Cookbook-Request']='1';options.body=JSON.stringify(body);}
    response=await fetch('/api/'+path,options);
  } catch { throw Error('Chưa thể kết nối. Vui lòng thử lại.'); }
  if(!(response.headers.get('content-type')||'').includes('application/json'))throw Error('Chưa thể kết nối. Vui lòng thử lại.');
  const data=await response.json();
  if(!response.ok)throw Error(data.error||'Máy chủ không xử lý được yêu cầu.');
  return data;
}
function setServerAccountData(data,refresh=true){
  serverAccountData=data;
  authUser=data.user||null;
  if(refresh){initRecipesData();updateFavoritesCount();updateCustomCount();refreshActiveView();}
}
function accountMutation(path,data={}){
  // Serialize writes before updating the cached account snapshot.
  const run=accountWriteQueue.then(async()=>{
    if(!authUser && path!=='logout')throw Error('Vui lòng đăng nhập.');
    const state=isPreviewAccount()?previewMutation(path,data):await accountRequest(path,data);
    setServerAccountData(state);
    return state;
  });
  accountWriteQueue=run.catch(()=>{});
  return run;
}
function applyServerPreferences(){
  if(!authUser)return;
  const prefs=serverAccountData.preferences||{theme:'system',motionPaused:false};
  try{
    if(prefs.theme==='system')localStorage.removeItem('cookbook_theme');
    else localStorage.setItem('cookbook_theme',prefs.theme);
    localStorage.setItem('cookbook_background_motion_paused',String(prefs.motionPaused===true));
  }catch{}
  initTheme();applyBackgroundMotion(prefs.motionPaused===true);syncAccountPreferences();
}
function persistAccountPreference(prefs){
  if(authUser)accountMutation('preferences',prefs).catch(err=>showToast('Không lưu được cài đặt: '+err.message,'error'));
}
async function restoreServerAccount(){
  if(serverChecking)return;
  serverChecking=true;renderAccount();
  try{
    const state=await accountRequest('session');
    serverReady=true;setServerAccountData(state);applyServerPreferences();message('');
  }catch{serverReady=false;const preview=localBackendRequired()?null:previewSessionRecord();if(preview){try{beginPreview(preview);}catch{message('');}}else message('');}
  finally{serverChecked=true;serverChecking=false;renderAccount();}
}
function getCookingHistory(){return authUser&&Array.isArray(serverAccountData.history)?serverAccountData.history:[]}
async function saveCookingHistory(recipe,servings){
  if(!authUser||!recipe?.id)return false;
  try{await accountMutation('history',{recipeId:recipe.id,servings:Number(servings)||Number(recipe.defaultServings)||4});renderCookingHistory();return true;}
  catch(err){console.warn('Không lưu được lịch sử:',err.message);return false;}
}
function renderCookingHistory(){
  if(!authUser)return;
  const list=getCookingHistory();
  el('cooking-history-nav-count').textContent=String(list.length);
  el('cooking-history-summary').textContent=list.length?`${list.length} lần hoàn thành món ăn gần đây`:'Chưa có món đã nấu.';
  el('cooking-history-clear').hidden=!list.length;
  const grid=el('cooking-history-list');
  if(!list.length){
    grid.innerHTML='<div class="account-history-empty"><i data-lucide="cooking-pot" aria-hidden="true"></i><h3>Hành trình vào bếp của bạn</h3><p>Hoàn thành món đầu tiên để bắt đầu lưu lịch sử.</p><button type="button" class="account-primary-button" onclick="switchMainTab(\'categories\')">Khám phá công thức</button></div>';
  }else{
    const byId=new Map(allRecipes.map(r=>[r.id,r]));
    grid.innerHTML=list.map(item=>{
      const recipe=byId.get(item.recipeId), photo=recipe?recipeImageInfo(recipe):null;
      const when=new Intl.DateTimeFormat('vi-VN',{dateStyle:'medium',timeStyle:'short'}).format(new Date(item.completedAt));
      const image=photo?.src?`<img src="${photoAttr(photo.src)}" alt="${photoAttr(item.title)}" title="${photoAttr(photo.credit)}" loading="lazy" onerror="this.hidden=true">`:'';
      const action=recipe?`<button type="button" class="account-history-open" data-history-recipe="${photoAttr(item.recipeId)}"><span>Xem công thức</span><i data-lucide="arrow-up-right" aria-hidden="true"></i></button>`:'<span class="account-history-unavailable">Công thức không còn trong danh sách</span>';
      return `<article class="account-history-item"><div class="account-history-image">${image}</div><div class="account-history-info"><h3>${photoAttr(item.title)}</h3><p><i data-lucide="calendar-days" aria-hidden="true"></i><time datetime="${new Date(item.completedAt).toISOString()}">${photoAttr(when)}</time></p><p><i data-lucide="users" aria-hidden="true"></i>${photoAttr(item.servings||4)} người · Đã hoàn thành</p></div>${action}</article>`;
    }).join('');
  }
  window.lucide?.createIcons();
}
function showAccountDashboardView(view){
  accountDashboardView=view==='history'?'history':'settings';
  for(const key of ['settings','history']){
    const selected=accountDashboardView===key;
    el('account-'+key+'-panel').classList.toggle('hidden',!selected);
    const button=el('account-'+key+'-nav');
    if(selected)button.setAttribute('aria-current','page');else button.removeAttribute('aria-current');
  }
  if(accountDashboardView==='history')renderCookingHistory();
}
function syncAccountPreferences(){
  let theme='system',paused=false;
  try{theme=localStorage.getItem('cookbook_theme')||'system';paused=localStorage.getItem('cookbook_background_motion_paused')==='true'}catch{}
  el('account-theme-choice').value=['system','light','dark'].includes(theme)?theme:'system';
  el('account-motion-enabled').checked=!paused;
}
function demoImportData(){
  if(!authUser||isPreviewAccount())return null;
  try{
    const demo=JSON.parse(localStorage.getItem('cookbook_demo_accounts_v1')||'[]').find(a=>a.method===authUser.method&&a.identity===authUser.identity);
    if(!demo)return null;
    if(localStorage.getItem('cookbook_demo_imported:'+authUser.id)==='true')return null;
    const favorites=JSON.parse(localStorage.getItem('cookbook_favorites:demo:'+demo.id)||'[]');
    const history=JSON.parse(localStorage.getItem('cookbook_cooking_history_v1:demo:'+demo.id)||'[]');
    return favorites.length||history.length?{favorites:favorites.slice(0,3000),history:history.slice(0,200)}:null;
  }catch{return null;}
}
function renderAccountDashboard(){
  const name=String(authUser.name||'CookBook');
  el('account-avatar').textContent=Array.from(name.trim())[0]?.toLocaleUpperCase('vi-VN')||'C';
  el('account-display-name').textContent=name;
  el('account-display-identity').textContent=isPreviewAccount()?'Tài khoản trải nghiệm · '+authUser.identity:authUser.identity;
  el('account-profile-name').value=name;
  el('account-profile-identity').value=authUser.identity;
  el('account-profile-identity-label').textContent=isPreviewAccount()?'Tên đăng nhập thử':authUser.method==='phone'?'Số điện thoại đăng nhập':'Email đăng nhập';
  el('account-import-demo').hidden=!demoImportData();
  el('account-password-form').hidden=isPreviewAccount();
  syncAccountPreferences();renderCookingHistory();showAccountDashboardView(accountDashboardView);
}
function renderAccount(){
  const demo=demoAvailable(), ready=serverReady||demo, register=accountRegisterMode;
  el('account-heading').textContent=register?'Tạo tài khoản':'Chào mừng trở lại';
  el('account-subheading').textContent=register?'Bắt đầu lưu lại những món ăn yêu thích.':'Đăng nhập để tiếp tục hành trình vào bếp.';
  el('account-status').textContent=serverChecking?'Đang tải…':serverChecked&&!ready?'Chưa thể kết nối. Vui lòng thử lại.':'';
  el('account-status').hidden=ready||!serverChecked&&!serverChecking;
  el('account-retry').hidden=ready||serverChecking||!serverChecked;
  el('account-demo-info').hidden=!demo;
  el('account-tab-register').setAttribute('aria-pressed',String(register));
  el('account-tab-login').setAttribute('aria-pressed',String(!register));
  el('account-tab-register').disabled=accountSubmitting;
  el('account-tab-login').disabled=accountSubmitting;
  el('account-auth-panel').classList.toggle('hidden',!!authUser);
  el('account-dashboard').classList.toggle('hidden',!authUser);
  el('account-form').classList.toggle('hidden',!!authUser||!ready);
  el('account-methods').classList.toggle('hidden',!!authUser||!serverReady);
  for(const k of ['email','phone']){
    const visible=serverReady&&method===k;
    el('account-'+k+'-wrap').classList.toggle('hidden',!visible);
    el('account-'+k).required=visible;
    el('account-method-'+k).setAttribute('aria-pressed',String(method===k));
  }
  el('account-demo-wrap').classList.toggle('hidden',!demo);
  el('account-demo-username').required=demo;
  for(const k of ['name','confirm']){el('account-'+k+'-wrap').classList.toggle('hidden',!register);el('account-'+k).required=register;}
  el('account-password-label').textContent=demo?'Mã PIN thử (6 chữ số)':'Mật khẩu';
  el('account-confirm-label').textContent=demo?'Xác nhận mã PIN thử':'Xác nhận mật khẩu';
  for(const k of ['password','confirm']){
    const input=el('account-'+k);
    input.minLength=demo?6:(register||k==='confirm'?15:8);input.maxLength=demo?6:128;
    if(demo){input.pattern='[0-9]{6}';input.inputMode='numeric';input.autocomplete='off';}
    else{input.removeAttribute('pattern');input.inputMode='text';input.autocomplete=(register||k==='confirm')?'new-password':'current-password';}
    input.placeholder=k==='password'?(demo?'6 chữ số dùng thử':(register?'Ít nhất 15 ký tự':'Nhập mật khẩu')):(demo?'Nhập lại mã PIN thử':'Nhập lại mật khẩu');
  }
  el('account-submit').disabled=!ready||serverChecking||accountSubmitting;
  el('account-submit').textContent=accountSubmitting?'Đang xử lý…':register?'Đăng ký':'Đăng nhập';
  el('account-register').textContent=register?'Đã có tài khoản? Đăng nhập':'Chưa có tài khoản? Đăng ký';
  el('account-logout').classList.toggle('hidden',!authUser);
  el('account-nav-label').textContent=authUser?'Tài khoản':'Đăng nhập';
  if(authUser)renderAccountDashboard();else{accountDashboardView='settings';el('cooking-history-list').innerHTML='';}
  window.lucide?.createIcons();
}
function bindAccountDashboard(){
  el('account-password-form').addEventListener('submit',async e=>{
    e.preventDefault();
    if(!authUser||isPreviewAccount())return;
    const oldPassword=el('account-current-password').value,newPassword=el('account-new-password').value;
    if(newPassword!==el('account-new-confirm').value){message('Mật khẩu xác nhận không khớp.');return;}
    const button=el('account-change-password-btn');button.disabled=true;
    try{
      await accountMutation('password',{currentPassword:oldPassword,newPassword});
      el('account-password-form').reset();message('Đã đổi mật khẩu. Các phiên đăng nhập cũ đã được đăng xuất.');
    }catch(err){message(err.message);}finally{button.disabled=false;}
  });
  el('account-settings-nav').addEventListener('click',()=>showAccountDashboardView('settings'));
  el('account-history-nav').addEventListener('click',()=>showAccountDashboardView('history'));
  el('account-profile-form').addEventListener('submit',async e=>{
    e.preventDefault();if(!authUser)return;
    try{await accountMutation('profile',{name:el('account-profile-name').value.trim()});renderAccountDashboard();message('Đã lưu hồ sơ.');}
    catch(err){message(err.message);}
  });
  el('account-theme-choice').addEventListener('change',async()=>{
    try{await accountMutation('preferences',{theme:el('account-theme-choice').value});applyServerPreferences();message('Đã lưu cài đặt.');}
    catch(err){message(err.message);syncAccountPreferences();}
  });
  el('account-motion-enabled').addEventListener('change',async()=>{
    try{await accountMutation('preferences',{motionPaused:!el('account-motion-enabled').checked});applyServerPreferences();}
    catch(err){message(err.message);syncAccountPreferences();}
  });
  el('cooking-history-list').addEventListener('click',event=>{
    const button=event.target.closest('[data-history-recipe]');if(button&&authUser)openRecipeModal(button.dataset.historyRecipe);
  });
  el('cooking-history-clear').addEventListener('click',async()=>{
    if(!authUser||!window.confirm('Xóa toàn bộ lịch sử của tài khoản này?'))return;
    try{await accountMutation('history/clear');renderCookingHistory();message('Đã xóa lịch sử.');}catch(err){message(err.message);}
  });
  el('account-import-demo').addEventListener('click',async()=>{
    const data=demoImportData();if(!data||!window.confirm('Nhập lịch sử và món yêu thích demo vào tài khoản đang đăng nhập?'))return;
    try{await accountMutation('import-demo',data);localStorage.setItem('cookbook_demo_imported:'+authUser.id,'true');renderAccountDashboard();message('Đã nhập dữ liệu demo hợp lệ. Công thức cá nhân cũ vẫn lưu trên thiết bị.');}
    catch(err){message(err.message);}
  });
}
function openCookbookAccount(){switchMainTab('account');if(!serverReady&&!serverChecked)restoreServerAccount();}
document.addEventListener('DOMContentLoaded',()=>{
  bindAccountDashboard();setMethod('email');setAccountMode(true);
  const switchMode=register=>{if(accountSubmitting)return;setAccountMode(register);message('');};
  el('account-tab-register').onclick=()=>switchMode(true);
  el('account-tab-login').onclick=()=>switchMode(false);
  el('account-register').onclick=()=>switchMode(!accountRegisterMode);
  el('account-retry').onclick=()=>restoreServerAccount();
  el('account-method-email').onclick=()=>setMethod('email');
  el('account-method-phone').onclick=()=>setMethod('phone');
  el('account-password-toggle').onclick=()=>{
    const input=el('account-password'),button=el('account-password-toggle'), visible=input.type==='password';
    input.type=visible?'text':'password';
    button.setAttribute('aria-pressed',String(visible));button.setAttribute('aria-label',visible?'Ẩn mật khẩu':'Hiện mật khẩu');
    button.innerHTML='<i data-lucide="'+(visible?'eye-off':'eye')+'" aria-hidden="true"></i>';window.lucide?.createIcons();
  };
  el('account-form').onsubmit=async e=>{
    e.preventDefault();
    if(accountSubmitting||(!serverReady&&!demoAvailable()))return;
    accountSubmitting=true;renderAccount();message('');
    try{
      const password=el('account-password').value;
      const register=accountRegisterMode, demo=demoAvailable();
      if(register&&password!==el('account-confirm').value)throw Error(demo?'Mã PIN xác nhận không khớp.':'Mật khẩu xác nhận không khớp.');
      if(demo){
        const username=el('account-demo-username').value;
        if(register){
          const identity=await registerPreview(el('account-name').value,username,password);
          el('account-form').reset();setAccountMode(false);el('account-demo-username').value=identity;message('Đăng ký thành công! Vui lòng đăng nhập.');
        }else{
          await loginPreview(username,password);el('account-form').reset();renderAccount();message('Đăng nhập thành công!');
        }
      }else{
        const identity=method==='email'?el('account-email').value.trim().toLowerCase():el('account-phone').value.replace(/[^0-9+]/g,'');
        if(register){
          await accountRequest('register',{method,identity,password,name:el('account-name').value.trim()});
          el('account-form').reset();setAccountMode(false);el('account-'+method).value=identity;message('Đăng ký thành công! Vui lòng đăng nhập.');
        }else{
          const state=await accountRequest('login',{method,identity,password});
          setServerAccountData(state);accountDashboardView='settings';applyServerPreferences();
          el('account-form').reset();renderAccount();message('Đăng nhập thành công!');
        }
      }
    }catch(err){message(err.message);}finally{accountSubmitting=false;renderAccount();}
  };
  el('account-logout').onclick=async()=>{
    try{await accountMutation('logout',{});accountDashboardView='settings';setAccountMode(false);renderAccount();message('Đã đăng xuất.');}
    catch(err){message(err.message);}
  };
  restoreServerAccount();
});
