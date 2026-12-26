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

let authUser=null, accountRegisterMode=true, method='email';
const el=id=>document.getElementById(id);
const store='cookbook_demo_accounts_v1', session='cookbook_demo_session_v1';
function accounts(){try{return JSON.parse(localStorage.getItem(store)||'[]')}catch{return []}}
function accountKey(key){return authUser?key+':demo:'+authUser.id:key}
function message(s){el('account-message').textContent=authUser?'':s;el('account-dashboard-message').textContent=authUser?s:''}
function setMethod(m){method=m;for(const k of ['email','phone']){el('account-'+k+'-wrap').classList.toggle('hidden',k!==m);el('account-'+k).required=k===m;el('account-method-'+k).setAttribute('aria-pressed',String(k===m))}}
function setAccountMode(register){accountRegisterMode=register;for(const k of ['name','confirm']){el('account-'+k+'-wrap').classList.toggle('hidden',!register);el('account-'+k).required=register}el('account-password').autocomplete=register?'new-password':'current-password';el('account-submit').textContent=register?'Đăng ký':'Đăng nhập';el('account-register').textContent=register?'Đã có tài khoản? Đăng nhập':'Chưa có tài khoản? Đăng ký';renderAccount()}
let accountDashboardView = 'settings';
const HISTORY_LIMIT = 200;
function getCookingHistory() {
  if (!authUser) return [];
  try {
    const list = JSON.parse(localStorage.getItem(accountKey('cookbook_cooking_history_v1')) || '[]');
    return Array.isArray(list) ? list.filter(item => item && typeof item.recipeId === 'string' && typeof item.title === 'string' && Number.isFinite(item.completedAt) && Math.abs(item.completedAt) <= 8640000000000000).sort((a,b) => b.completedAt-a.completedAt).slice(0,HISTORY_LIMIT) : [];
  } catch { return []; }
}
function saveCookingHistory(recipe, servings) {
  if (!authUser || !recipe?.id) return false;
  try {
    const entry = {recipeId: String(recipe.id), title: String(recipe.title || 'Món ăn'), completedAt: Date.now(), servings: Number(servings) || Number(recipe.defaultServings) || 4};
    localStorage.setItem(accountKey('cookbook_cooking_history_v1'), JSON.stringify([entry,...getCookingHistory()].slice(0,HISTORY_LIMIT)));
  } catch { return false; }
  try { renderCookingHistory(); } catch (err) { console.warn('Không thể hiển thị lịch sử:',err); }
  return true;
}
function renderCookingHistory() {
  if (!authUser) return;
  const list = getCookingHistory();
  el('cooking-history-nav-count').textContent = String(list.length);
  el('cooking-history-summary').textContent = list.length ? `${list.length} lần hoàn thành món ăn gần đây` : 'Chưa có món đã nấu.';
  el('cooking-history-clear').hidden = !list.length;
  const grid = el('cooking-history-list');
  if (!list.length) {
    grid.innerHTML = '<div class="account-history-empty"><i data-lucide="cooking-pot" aria-hidden="true"></i><h3>Hành trình vào bếp của bạn</h3><p>Hoàn thành món đầu tiên để bắt đầu lưu lịch sử.</p><button type="button" class="account-primary-button" onclick="switchMainTab(\'categories\')">Khám phá công thức</button></div>';
  } else {
    const byId = new Map((typeof allRecipes !== 'undefined' ? allRecipes : []).map(r => [r.id,r]));
    grid.innerHTML = list.map(item => {
      const recipe = byId.get(item.recipeId);
      const photo = recipe ? recipeImageInfo(recipe) : null;
      const when = new Intl.DateTimeFormat('vi-VN',{dateStyle:'medium',timeStyle:'short'}).format(new Date(item.completedAt));
      const image = photo?.src ? `<img src="${photoAttr(photo.src)}" alt="${photoAttr(item.title)}" title="${photoAttr(photo.credit)}" loading="lazy" onerror="this.hidden=true">` : '';
      const action = recipe ? `<button type="button" class="account-history-open" data-history-recipe="${photoAttr(item.recipeId)}" aria-label="Mở công thức ${photoAttr(item.title)}"><span>Xem công thức</span><i data-lucide="arrow-up-right" aria-hidden="true"></i></button>` : '<span class="account-history-unavailable">Công thức không còn trong danh sách</span>';
      return `<article class="account-history-item"><div class="account-history-image">${image}</div><div class="account-history-info"><h3>${photoAttr(item.title)}</h3><p><i data-lucide="calendar-days" aria-hidden="true"></i><time datetime="${new Date(item.completedAt).toISOString()}">${photoAttr(when)}</time></p><p><i data-lucide="users" aria-hidden="true"></i>${photoAttr(item.servings || 4)} người · Đã hoàn thành</p></div>${action}</article>`;
    }).join('');
  }
  window.lucide?.createIcons();
}
function showAccountDashboardView(view) {
  accountDashboardView = view === 'history' ? 'history' : 'settings';
  for (const key of ['settings','history']) {
    const selected = accountDashboardView === key;
    el('account-'+key+'-panel').classList.toggle('hidden',!selected);
    const button=el('account-'+key+'-nav');
    if(selected) button.setAttribute('aria-current','page'); else button.removeAttribute('aria-current');
  }
  if (accountDashboardView === 'history') renderCookingHistory();
}
function syncAccountPreferences() {
  let theme='system', paused=false;
  try { theme=localStorage.getItem('cookbook_theme') || 'system'; paused=localStorage.getItem('cookbook_background_motion_paused') === 'true'; } catch {}
  el('account-theme-choice').value=['system','light','dark'].includes(theme)?theme:'system';
  el('account-motion-enabled').checked=!paused;
}
function renderAccountDashboard() {
  const name=String(authUser.name || 'CookBook');
  el('account-avatar').textContent=Array.from(name.trim())[0]?.toLocaleUpperCase('vi-VN') || 'C';
  el('account-display-name').textContent=name;
  el('account-display-identity').textContent=authUser.identity;
  el('account-profile-name').value=name;
  el('account-profile-identity').value=authUser.identity;
  el('account-profile-identity-label').textContent=authUser.method==='phone'?'Số điện thoại đăng nhập':'Email đăng nhập';
  syncAccountPreferences();
  renderCookingHistory();
  showAccountDashboardView(accountDashboardView);
}
function renderAccount() {
  el('account-heading').textContent=accountRegisterMode?'Đăng ký tài khoản':'Đăng nhập';
  el('account-status').textContent='Chế độ demo — không xác thực email hoặc SMS.';
  el('account-auth-panel').classList.toggle('hidden',!!authUser);
  el('account-dashboard').classList.toggle('hidden',!authUser);
  for(const k of ['account-form','account-methods'])el(k).classList.toggle('hidden',!!authUser);
  for(const k of ['account-google','account-facebook','account-forgot','account-otp-form','account-reset-form'])el(k).classList.add('hidden');
  el('account-logout').classList.toggle('hidden',!authUser);
  el('account-nav-label').textContent=authUser?'Tài khoản':'Đăng nhập';
  if(authUser)renderAccountDashboard();
  else { accountDashboardView='settings'; el('cooking-history-list').innerHTML=''; }
}
function bindAccountDashboard() {
  el('account-settings-nav').addEventListener('click',()=>showAccountDashboardView('settings'));
  el('account-history-nav').addEventListener('click',()=>showAccountDashboardView('history'));
  el('account-profile-form').addEventListener('submit',event=>{
    event.preventDefault();
    if(!authUser)return;
    const name=el('account-profile-name').value.trim();
    if(!name||name.length>80){message('Họ và tên phải từ 1 đến 80 ký tự.');return;}
    try {
      const list=accounts();
      const index=list.findIndex(a=>a.id===authUser.id);
      if(index<0)throw Error('Không tìm thấy tài khoản.');
      list[index]={...list[index],name};
      localStorage.setItem(store,JSON.stringify(list));
      authUser=list[index];
      renderAccountDashboard();
      message('Đã lưu thông tin cá nhân.');
    } catch(err){ message('Không thể lưu thông tin: '+err.message); }
  });
  el('account-theme-choice').addEventListener('change',()=>{
    const value=el('account-theme-choice').value;
    try {
      if(value==='system')localStorage.removeItem('cookbook_theme');
      else if(['light','dark'].includes(value))localStorage.setItem('cookbook_theme',value);
      initTheme();
      syncAccountPreferences();
      window.lucide?.createIcons();
    } catch { message('Không thể lưu cài đặt giao diện.'); }
  });
  el('account-motion-enabled').addEventListener('change',()=>{
    const paused=!el('account-motion-enabled').checked;
    applyBackgroundMotion(paused);
    try{localStorage.setItem('cookbook_background_motion_paused',String(paused))}catch{}
  });
  el('cooking-history-list').addEventListener('click',event=>{
    const button=event.target.closest('[data-history-recipe]');
    if(button&&authUser)openRecipeModal(button.dataset.historyRecipe);
  });
  el('cooking-history-clear').addEventListener('click',()=>{
    if(!authUser || !window.confirm('Xóa toàn bộ lịch sử nấu ăn của tài khoản này?'))return;
    try{localStorage.removeItem(accountKey('cookbook_cooking_history_v1'));renderCookingHistory();message('Đã xóa lịch sử nấu ăn.')}catch{message('Không thể xóa lịch sử nấu ăn.')}
  });
}

async function digest(password,salt){if(!crypto.subtle)throw Error('Hãy mở website qua HTTPS hoặc localhost.');const bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(salt+':'+password));return Array.from(new Uint8Array(bytes),b=>b.toString(16).padStart(2,'0')).join('')}
function refreshDemo(){if(typeof initRecipesData==='function')initRecipesData();renderAccount();if(typeof updateFavoritesCount==='function')updateFavoritesCount();if(typeof updateCustomCount==='function')updateCustomCount()}
function openCookbookAccount(){switchMainTab('account')}
try{authUser=accounts().find(a=>a.id===localStorage.getItem(session))||null}catch{}
document.addEventListener('DOMContentLoaded',()=>{bindAccountDashboard();setMethod('email');setAccountMode(true);el('account-method-email').onclick=()=>setMethod('email');el('account-method-phone').onclick=()=>setMethod('phone');el('account-register').onclick=()=>{el('account-form').reset();setAccountMode(!accountRegisterMode);message('')};el('account-form').onsubmit=async e=>{e.preventDefault();const b=el('account-submit');b.disabled=true;try{const identity=method==='email'?el('account-email').value.trim().toLowerCase():el('account-phone').value.replace(/[^0-9+]/g,'');if(!identity||(method==='phone'&&!/^\+?[0-9]{8,15}$/.test(identity)))throw Error('Thông tin không hợp lệ.');const password=el('account-password').value;const list=accounts();const existing=list.find(a=>a.method===method&&a.identity===identity);if(accountRegisterMode){if(existing)throw Error('Tài khoản đã tồn tại.');if(password!==el('account-confirm').value)throw Error('Mật khẩu xác nhận không khớp.');const name=el('account-name').value.trim();if(!name)throw Error('Nhập họ tên.');const id=crypto.randomUUID();list.push({id,name,method,identity,hash:await digest(password,id)});localStorage.setItem(store,JSON.stringify(list));el('account-form').reset();setAccountMode(false);el('account-'+method).value=identity;message('Đăng ký thành công! Vui lòng đăng nhập.')}else{if(!existing||existing.hash!==await digest(password,existing.id))throw Error('Sai tài khoản hoặc mật khẩu.');authUser=existing;localStorage.setItem(session,existing.id);el('account-form').reset();refreshDemo();message('Đăng nhập thành công!')}}catch(err){message(err.message)}finally{b.disabled=false}};el('account-logout').onclick=()=>{localStorage.removeItem(session);authUser=null;setAccountMode(false);refreshDemo();message('Đã đăng xuất.')}});

