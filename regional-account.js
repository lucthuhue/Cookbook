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
const previewKey='cookbook_preview_account_v2', previewSession='cookbook_preview_active_v2';
function emptyAccountState(){return {user:null,favorites:[],customRecipes:[],history:[],reviews:{},preferences:{theme:'system',motionPaused:false}};}
let serverAccountData=emptyAccountState();
function isPreviewAccount(){return authUser?.method==='demo';}
function readPreviewState(){
  const state=emptyAccountState();
  try{
    const old=JSON.parse(localStorage.getItem(previewKey)||'null');
    if(old&&typeof old==='object'){
      for(const k of ['favorites','customRecipes','history'])if(Array.isArray(old[k]))state[k]=old[k];
      if(old.reviews&&typeof old.reviews==='object'&&!Array.isArray(old.reviews))state.reviews=old.reviews;
      if(old.preferences&&typeof old.preferences==='object')state.preferences={...state.preferences,...old.preferences};
      if(old.user?.method==='demo')state.user={id:'preview',name:String(old.user.name||'Khách CookBook').slice(0,80),method:'demo',identity:'Tài khoản trải nghiệm'};
    }
  }catch{}
  if(!state.user)state.user={id:'preview',name:'Khách CookBook',method:'demo',identity:'Tài khoản trải nghiệm'};
  return state;
}
function previewIsActive(){try{return sessionStorage.getItem(previewSession)==='1';}catch{return false;}}
function beginPreview(){
  const state=readPreviewState();
  try{sessionStorage.setItem(previewSession,'1');}catch{}
  accountDashboardView='settings';
  setServerAccountData(state);applyServerPreferences();renderAccount();message('');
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
  try{localStorage.setItem(previewKey,JSON.stringify(state));}catch{throw Error('Trình duyệt không còn chỗ lưu hoặc không cho phép lưu dữ liệu.');}
  return state;
}
const el=id=>document.getElementById(id);
function accountKey(key){ return key; } // Guest-only local storage; signed-in data uses the API.
function message(s){el('account-message').textContent=authUser?'':s;el('account-dashboard-message').textContent=authUser?s:'';}
function setMethod(m){method=m;for(const k of ['email','phone']){el('account-'+k+'-wrap').classList.toggle('hidden',k!==m);el('account-'+k).required=k===m;el('account-method-'+k).setAttribute('aria-pressed',String(k===m))}}
function setAccountMode(register){
  accountRegisterMode=register;
  for(const k of ['name','confirm']){el('account-'+k+'-wrap').classList.toggle('hidden',!register);el('account-'+k).required=register}
  el('account-password').autocomplete=register?'new-password':'current-password';
  el('account-submit').textContent=register?'Đăng ký':'Đăng nhập';
  el('account-register').textContent=register?'Đã có tài khoản? Đăng nhập':'Chưa có tài khoản? Đăng ký';
  renderAccount();
}
async function accountRequest(path,body){
  let response;
  try {
    const options={credentials:'same-origin',cache:'no-store',headers:{Accept:'application/json'}};
    if(body!==undefined){options.method='POST';options.headers['Content-Type']='application/json';options.body=JSON.stringify(body);}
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
  }catch{serverReady=false;if(previewIsActive())beginPreview();else message('');}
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
  el('account-display-identity').textContent=authUser.identity;
  el('account-profile-name').value=name;
  el('account-profile-identity').value=authUser.identity;
  el('account-profile-identity-label').textContent=isPreviewAccount()?'Chế độ tài khoản':authUser.method==='phone'?'Số điện thoại đăng nhập':'Email đăng nhập';
  el('account-import-demo').hidden=!demoImportData();
  syncAccountPreferences();renderCookingHistory();showAccountDashboardView(accountDashboardView);
}
function renderAccount(){
  const previewAvailable=serverChecked&&!serverReady&&!serverChecking&&!authUser;
  el('account-heading').textContent=previewAvailable?'Chào mừng đến CookBook':accountRegisterMode?'Đăng ký tài khoản':'Đăng nhập';
  el('account-status').textContent=serverChecking?'Đang tải…':'';
  el('account-status').hidden=!serverChecking;
  el('account-preview-panel').hidden=!previewAvailable;
  el('account-submit').disabled=!serverReady||serverChecking;
  el('account-auth-panel').classList.toggle('hidden',!!authUser);
  el('account-dashboard').classList.toggle('hidden',!authUser);
  for(const k of ['account-form','account-methods'])el(k).classList.toggle('hidden',!!authUser||!serverReady);
  for(const k of ['account-google','account-facebook','account-forgot','account-otp-form','account-reset-form'])el(k).classList.add('hidden');
  el('account-logout').classList.toggle('hidden',!authUser);
  el('account-nav-label').textContent=authUser?'Tài khoản':serverReady?'Đăng nhập':'Tài khoản';
  if(authUser)renderAccountDashboard();else{accountDashboardView='settings';el('cooking-history-list').innerHTML='';}
}
function bindAccountDashboard(){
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
  el('account-start-preview').onclick=()=>{if(!serverReady&&serverChecked)beginPreview();};
  el('account-method-email').onclick=()=>setMethod('email');
  el('account-method-phone').onclick=()=>setMethod('phone');
  el('account-register').onclick=()=>{el('account-form').reset();setAccountMode(!accountRegisterMode);message('');};
  el('account-form').onsubmit=async e=>{
    e.preventDefault();if(!serverReady)return;
    const b=el('account-submit');if(b.disabled)return;b.disabled=true;
    try{
      const identity=method==='email'?el('account-email').value.trim().toLowerCase():el('account-phone').value.replace(/[^0-9+]/g,'');
      const password=el('account-password').value;
      if(accountRegisterMode){
        if(password!==el('account-confirm').value)throw Error('Mật khẩu xác nhận không khớp.');
        await accountRequest('register',{method,identity,password,name:el('account-name').value.trim()});
        el('account-form').reset();setAccountMode(false);el('account-'+method).value=identity;message('Đăng ký thành công! Vui lòng đăng nhập.');
      }else{
        const state=await accountRequest('login',{method,identity,password});
        setServerAccountData(state);accountDashboardView='settings';applyServerPreferences();
        el('account-form').reset();renderAccount();message('Đăng nhập thành công!');
      }
    }catch(err){message(err.message);}finally{b.disabled=!serverReady;}
  };
  el('account-logout').onclick=async()=>{
    try{await accountMutation('logout',{});accountDashboardView='settings';setAccountMode(false);renderAccount();message('Đã đăng xuất.');}
    catch(err){message(err.message);}
  };
  restoreServerAccount();
});
