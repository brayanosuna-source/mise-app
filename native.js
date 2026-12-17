(function(){
  var C=window.Capacitor;if(!C||!C.isNativePlatform||!C.isNativePlatform())return;
  document.documentElement.classList.add('op-native');
  var N=window.OPNative,LN=C.Plugins&&C.Plugins.LocalNotifications,prog={},ok=false;
  if(LN){LN.requestPermissions().then(function(r){ok=r&&r.display==='granted';}).catch(function(){});}
  function estado(){try{return JSON.parse(localStorage.getItem('op_cocina_estado_v1')||'null');}catch(e){return null;}}
  setInterval(function(){
    var s=estado(),activo=!!(window.opCocinaActiva&&window.opCocinaActiva());
    if(N&&N.setCooking)N.setCooking(activo);
    if(!LN||!ok)return;
    var vivos={};
    if(s&&s.t)Object.keys(s.t).forEach(function(k){var t=s.t[k];if(t.estado==='run'&&t.endAt>Date.now()){
      var id=1000+Number(k);vivos[id]=1;
      if(prog[id]!==t.endAt){prog[id]=t.endAt;var p=(s.steps&&s.steps[k])||{};
        LN.schedule({notifications:[{id:id,title:'OP Cocina · '+(s.name||''),body:'¡Tiempo! '+(p.titulo||'Paso '+(Number(k)+1)),schedule:{at:new Date(t.endAt),allowWhileIdle:true}}]}).catch(function(){});}
    }});
    Object.keys(prog).forEach(function(id){if(!vivos[id]){delete prog[id];LN.cancel({notifications:[{id:Number(id)}]}).catch(function(){});}});
  },1500);
  window.addEventListener('op-pip',function(e){
    document.body.classList.toggle('op-pip',!!e.detail);
    if(e.detail){var m=document.querySelector('#ck-mini.open .ck-mini-info');if(m)m.click();}
  });
  var st=document.createElement('style');
  st.textContent='body.op-pip .tabbar,body.op-pip .op-float,body.op-pip .ck-mini,body.op-pip .ck-prog,body.op-pip .ck-ctl,body.op-pip .ck-otros,body.op-pip .ck-ing,body.op-pip .ck-pie,body.op-pip .ck-instr,body.op-pip .ck-top-t span{display:none!important}body.op-pip .ck-titulo{font-size:15px;text-align:center}body.op-pip .ck-ring-w{width:104px;height:104px}body.op-pip .ck-num{font-size:22px}body.op-pip .ck-full{padding:6px}';
  document.head.appendChild(st);
})();
