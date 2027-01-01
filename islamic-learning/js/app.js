/* غوره تګلاره — د اپلېکېشن جاواسکرېپټ */
(function(){
  /* Gate */
  var g=document.getElementById('gate');
  if(g){
    setTimeout(function(){g.classList.add('open')},1200);
    setTimeout(function(){g.classList.add('done')},2200);
  }

  /* Audio */
  var ctx,snd=document.getElementById('snd');
  var tunes={home:[523,659,784,1047],alpha:[392,494,587,698],pray:[330,392,523,659],surah:[440,554,659,880],dua:[349,440,523,698],say:[587,740,880],save:[784,988],set:[262,330,392],about:[523,659,784]};
  window.playSnd=function(id){
    if(snd&&!snd.checked)return;
    try{
      ctx=ctx||new(window.AudioContext||window.webkitAudioContext)();
      ctx.resume();
      (tunes[id]||[440,554,659]).forEach(function(f,i){
        var o=ctx.createOscillator(),gn=ctx.createGain(),t=ctx.currentTime+i*0.1;
        o.type=i%2?"triangle":"sine";o.frequency.value=f;
        gn.gain.setValueAtTime(0.12,t);gn.gain.exponentialRampToValueAtTime(0.001,t+0.45);
        o.connect(gn);gn.connect(ctx.destination);o.start(t);o.stop(t+0.45);
      });
    }catch(e){}
  };
  document.body.addEventListener('touchstart',function u(){try{ctx=new(window.AudioContext||window.webkitAudioContext)();ctx.resume()}catch(e){}},{once:true});

  /* Nav */
  var sb=document.getElementById('sb'),bd=document.getElementById('bd');
  function openSb(o){sb.classList.toggle('open',o);bd.classList.toggle('show',o)}
  function go(id){
    document.querySelectorAll('.page').forEach(function(p){p.classList.remove('active')});
    document.querySelectorAll('.nav-btn').forEach(function(b){b.classList.toggle('active',b.dataset.s===id)});
    var t=document.getElementById(id);if(t){void t.offsetWidth;t.classList.add('active')}
    var btn=document.querySelector('.nav-btn[data-s="'+id+'"]');
    var pn=document.getElementById('pn');
    if(pn&&btn) pn.textContent=btn.querySelector('b').textContent;
    openSb(false);window.scrollTo({top:0,behavior:'smooth'});
    playSnd(id);
  }
  document.querySelectorAll('.nav-btn').forEach(function(b){b.onclick=function(){go(b.dataset.s)}});
  document.querySelectorAll('[data-go]').forEach(function(b){b.onclick=function(){go(b.dataset.go)}});
  document.getElementById('openSb').onclick=function(){openSb(true)};
  document.getElementById('closeSb').onclick=function(){openSb(false)};
  bd.onclick=function(){openSb(false)};

  /* Themes */
  var allowedThemes=['emerald','sapphire','burgundy','obsidian','violet','pearl'];
  var th=localStorage.getItem('rt')||'emerald';
  if(allowedThemes.indexOf(th)<0) th='emerald';
  document.body.setAttribute('data-theme',th);
  document.querySelectorAll('.theme-card').forEach(function(c){
    c.classList.toggle('active',c.dataset.t===th);
    c.onclick=function(){
      document.body.setAttribute('data-theme',c.dataset.t);
      localStorage.setItem('rt',c.dataset.t);
      document.querySelectorAll('.theme-card').forEach(function(x){x.classList.remove('active')});
      c.classList.add('active');playSnd('set');
    };
  });

  /* Alphabet */
  (function(){
    var cols=["#ff6b6b","#ffa94d","#ffd43b","#69db7c","#38d9a9","#4dabf7","#9775fa","#f783ac","#e599f7","#66d9e8","#a9e34b","#ff922b"];
    var L="ا ب پ ت ټ ث ج ځ چ څ ح خ د ډ ذ ر ړ ز ژ ږ س ش ښ ص ض ط ظ ع غ ف ق ک ګ ل م ن ڼ و ه ی ې ۍ ئ".split(" ");
    var box=document.getElementById('alphaBox');
    if(!box)return;
    box.innerHTML='<div class="grid-x">'+L.map(function(c,i){
      return '<button class="tile" style="color:'+cols[i%12]+';border-color:'+cols[i%12]+'">'+c+'</button>';
    }).join('')+'</div>';
    box.querySelectorAll('.tile').forEach(function(b,i){
      b.onclick=function(){
        b.classList.remove('hit');void b.offsetWidth;b.classList.add('hit');
        try{var c=ctx||new(window.AudioContext||window.webkitAudioContext)();var o=c.createOscillator(),gn=c.createGain();
          o.frequency.value=280+i*16;gn.gain.value=.1;o.connect(gn);gn.connect(c.destination);o.start();
          gn.gain.exponentialRampToValueAtTime(.001,c.currentTime+.25);o.stop(c.currentTime+.25)}catch(e){}
      };
    });
  })();

  /* Complete Prayer */
  (function(){
    var steps=[
      ["۱. نیت او تکبیرِ تحریمه","stand","اَللّٰهُ أَكْبَرُ","قبلې ته مخامخ ودرېږئ، نیت وکړئ، لاسونه پورته کړئ او تکبیر ووایئ."],
      ["۲. ثنا","stand","سُبْحَانَكَ اللّٰهُمَّ وَبِحَمْدِكَ وَتَبَارَكَ اسْمُكَ وَتَعَالٰى جَدُّكَ وَلَا إِلٰهَ غَيْرُكَ","په لومړي رکعت کې ثنا ولولئ."],
      ["۳. تعوذ او بسم الله","stand","أَعُوذُ بِاللّٰهِ مِنَ الشَّيْطَانِ الرَّجِيمِ  •  بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيمِ","تعوذ او بسم الله ولولئ."],
      ["۴. سورة الفاتحة","stand","اَلْحَمْدُ لِلّٰهِ رَبِّ الْعَالَمِينَ ۞ الرَّحْمٰنِ الرَّحِيمِ ۞ مَالِكِ يَوْمِ الدِّينِ ۞ إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ ۞ اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ ۞ صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ","سورة الفاتحه په بشپړه توګه ولولئ."],
      ["۵. سورة الإخلاص","stand","قُلْ هُوَ اللّٰهُ أَحَدٌ ۞ اَللّٰهُ الصَّمَدُ ۞ لَمْ يَلِدْ وَلَمْ يُولَدْ ۞ وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ","سورة الإخلاص یا بل لنډ سورت ولولئ."],
      ["۶. رکوع","bow","سُبْحَانَ رَبِّيَ الْعَظِيمِ","تکبیر ووایئ، رکوع ته لاړ شئ او تسبیح درې ځله ووایئ."],
      ["۷. قومه","stand","سَمِعَ اللّٰهُ لِمَنْ حَمِدَهُ  •  رَبَّنَا لَكَ الْحَمْدُ","له رکوع څخه بېرته نېغ ودرېږئ."],
      ["۸. لومړۍ سجده","sujud","سُبْحَانَ رَبِّيَ الْأَعْلٰى","سجده وکړئ؛ تندی او پوزه پر ځمکه کېږدئ او تسبیح درې ځله ووایئ."],
      ["۹. جلسه","sit","اَللّٰهُ أَكْبَرُ","په ارامۍ کېنئ."],
      ["۱۰. دوهمه سجده","sujud","سُبْحَانَ رَبِّيَ الْأَعْلٰى","بیا سجده وکړئ؛ په دې سره یو رکعت بشپړېږي."],
      ["۱۱. التحیات","sit","اَلتَّحِيَّاتُ لِلّٰهِ وَالصَّلَوَاتُ وَالطَّيِّبَاتُ، اَلسَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللّٰهِ وَبَرَكَاتُهُ، اَلسَّلَامُ عَلَيْنَا وَعَلٰى عِبَادِ اللّٰهِ الصَّالِحِينَ، أَشْهَدُ أَنْ لَا إِلٰهَ إِلَّا اللّٰهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ","التحیات ولولئ."],
      ["۱۲. اللهم صلّ","sit","اَللّٰهُمَّ صَلِّ عَلٰى مُحَمَّدٍ وَّعَلٰى آلِ مُحَمَّدٍ كَمَا صَلَّيْتَ عَلٰى إِبْرَاهِيمَ وَعَلٰى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَّجِيدٌ","درود شریف ولولئ."],
      ["۱۳. اللهم بارك","sit","اَللّٰهُمَّ بَارِكْ عَلٰى مُحَمَّدٍ وَّعَلٰى آلِ مُحَمَّدٍ كَمَا بَارَكْتَ عَلٰى إِبْرَاهِيمَ وَعَلٰى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَّجِيدٌ","د برکت دعا ولولئ."],
      ["۱۴. دعا","sit","رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ","دعا وکړئ."],
      ["۱۵. سلام","sit","اَلسَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللّٰهِ","ښي او چپ لوري ته سلام وګرځوئ."]
    ];
    var POSE={
      stand:{head:[60,22],body:"M60 34 V78 M60 78 L46 120 M60 78 L74 120 M60 48 L40 62 M60 48 L80 62"},
      bow:{head:[38,72],body:"M48 78 L90 68 M90 68 L86 120 M90 68 L100 118 M55 80 L82 100"},
      sujud:{head:[48,95],body:"M48 107 L48 85 M30 110 L48 107 L70 110 M25 125 L40 110 M70 110 L90 125 M20 128 H95"},
      sit:{head:[60,42],body:"M60 54 V95 M60 95 L40 122 H85 M55 70 L42 95 M65 70 L78 95"}
    };
    var times=[["د سهار لمونځ",4,"۲ سنت + ۲ فرض"],["د ماسپښین لمونځ",10,"۴ سنت + ۴ فرض + ۲ سنت"],["د مازدیګر لمونځ",4,"۴ فرض؛ په لومړیو دوو رکعتونو کې فاتحه او سورت، په وروستیو دوو کې یوازې فاتحه"],["د ماښام لمونځ",5,"۳ فرض + ۲ سنت"],["د ماخوستن لمونځ",9,"۴ فرض + ۳ وتر واجب + ۲ سنت"]];
    var box=document.getElementById('prayBox');
    if(!box)return;
    box.innerHTML=
      '<div class="times">'+times.map(function(t){return '<article><b>'+t[0]+'</b><strong>'+t[1]+'</strong><small>'+t[2]+'</small></article>'}).join('')+'</div>'+
      '<div class="stage">'+
      '<div id="poseLabel" style="color:var(--gold);font-size:13px;margin-bottom:6px"></div>'+
      '<svg viewBox="0 0 120 140" width="200" style="max-width:70%">'+
      '<ellipse cx="60" cy="132" rx="48" ry="5" fill="#6b2030" opacity=".7"/>'+
      '<g fill="none" stroke="var(--gold2)" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">'+
      '<circle id="head" cx="60" cy="22" r="12" fill="var(--gold2)" stroke="none"/>'+
      '<path id="body" d=""/>'+
      '</g></svg>'+
      '<h3 id="st"></h3><p id="ar" lang="ar" dir="rtl"></p><p id="ex"></p>'+
      '<div class="steps-nav"><button class="btn" id="prev">→ مخکینی ګام</button><span id="stepNum" style="color:var(--gold);padding:0 10px"></span><button class="btn" id="next">راتلونکی ګام ←</button></div>'+
      '</div><p class="fine">د لمانځه په دې لارښود کې د قرائت، رکوع، سجدو، التحیات او سلام پړاوونه ښودل شوي دي.</p>';
    var n=0;
    function draw(){
      var s=steps[n],p=POSE[s[1]]||POSE.stand;
      document.getElementById('head').setAttribute('cx',p.head[0]);
      document.getElementById('head').setAttribute('cy',p.head[1]);
      document.getElementById('body').setAttribute('d',p.body);
      document.getElementById('st').textContent=s[0];
      document.getElementById('ar').textContent=s[2];
      document.getElementById('ex').textContent=s[3];
      document.getElementById('stepNum').textContent=(n+1)+' / '+steps.length;
      var labels={stand:"⬆️ ولاړ حالت",bow:"🙇 رکوع",sujud:"🕌 سجده",sit:"⬇️ ناسته"};
      document.getElementById('poseLabel').textContent=labels[s[1]]||"";
    }
    document.getElementById('next').onclick=function(){n=(n+1)%steps.length;draw();playSnd('pray')};
    document.getElementById('prev').onclick=function(){n=(n+steps.length-1)%steps.length;draw();playSnd('pray')};
    draw();
  })();

  /* Surahs */
  (function(){
    var SU={105:["الفيل",["أَلَمْ تَرَ كَيْفَ فَعَلَ رَبُّكَ بِأَصْحَابِ الْفِيلِ","أَلَمْ يَجْعَلْ كَيْدَهُمْ فِي تَضْلِيلٍ","وَأَرْسَلَ عَلَيْهِمْ طَيْرًا أَبَابِيلَ","تَرْمِيهِم بِحِجَارَةٍ مِّن سِجِّيلٍ","فَجَعَلَهُمْ كَعَصْفٍ مَّأْكُولٍ"]],
      106:["قريش",["لِإِيلَافِ قُرَيْشٍ","إِيلَافِهِمْ رِحْلَةَ الشِّتَاءِ وَالصَّيْفِ","فَلْيَعْبُدُوا رَبَّ هَٰذَا الْبَيْتِ","الَّذِي أَطْعَمَهُم مِّن جُوعٍ وَآمَنَهُم مِّنْ خَوْفٍ"]],
      107:["الماعون",["أَرَأَيْتَ الَّذِي يُكَذِّبُ بِالدِّينِ","فَذَٰلِكَ الَّذِي يَدُعُّ الْيَتِيمَ","وَلَا يَحُضُّ عَلَىٰ طَعَامِ الْمِسْكِينِ","فَوَيْلٌ لِّلْمُصَلِّينَ","الَّذِينَ هُمْ عَن صَلَاتِهِمْ سَاهُونَ","الَّذِينَ هُمْ يُرَاءُونَ","وَيَمْنَعُونَ الْمَاعُونَ"]],
      108:["الكوثر",["إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ","فَصَلِّ لِرَبِّكَ وَانْحَرْ","إِنَّ شَانِئَكَ هُوَ الْأَبْتَرُ"]],
      109:["الكافرون",["قُلْ يَا أَيُّهَا الْكَافِرُونَ","لَا أَعْبُدُ مَا تَعْبُدُونَ","وَلَا أَنتُمْ عَابِدُونَ مَا أَعْبُدُ","وَلَا أَنَا عَابِدٌ مَّا عَبَدتُّمْ","وَلَا أَنتُمْ عَابِدُونَ مَا أَعْبُدُ","لَكُمْ دِينُكُمْ وَلِيَ دِينِ"]],
      110:["النصر",["إِذَا جَاءَ نَصْرُ اللَّهِ وَالْفَتْحُ","وَرَأَيْتَ النَّاسَ يَدْخُلُونَ فِي دِينِ اللَّهِ أَفْوَاجًا","فَسَبِّحْ بِحَمْدِ رَبِّكَ وَاسْتَغْفِرْهُ ۚ إِنَّهُ كَانَ تَوَّابًا"]],
      111:["المسد",["تَبَّتْ يَدَا أَبِي لَهَبٍ وَتَبَّ","مَا أَغْنَىٰ عَنْهُ مَالُهُ وَمَا كَسَبَ","سَيَصْلَىٰ نَارًا ذَاتَ لَهَبٍ","وَامْرَأَتُهُ حَمَّالَةَ الْحَطَبِ","فِي جِيدِهَا حَبْلٌ مِّن مَّسَدٍ"]],
      112:["الإخلاص",["قُلْ هُوَ اللَّهُ أَحَدٌ","اللَّهُ الصَّمَدُ","لَمْ يَلِدْ وَلَمْ يُولَدْ","وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ"]],
      113:["الفلق",["قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ","مِن شَرِّ مَا خَلَقَ","وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ","وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ","وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ"]],
      114:["الناس",["قُلْ أَعُوذُ بِرَبِّ النَّاسِ","مَلِكِ النَّاسِ","إِلَٰهِ النَّاسِ","مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ","الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ","مِنَ الْجِنَّةِ وَالنَّاسِ"]]};
    var cols=["#2a6a4a","#4a3a7a","#6a3a2a","#2a4a6a","#5a4a1a","#3a5a3a","#6a2a4a","#1a5a5a","#5a2a5a","#3a4a6a"];
    var rec=[["العفاسي","https://cdn.islamic.network/quran/audio-surah/128/ar.alafasy/"],["عبدالباسط","https://cdn.islamic.network/quran/audio-surah/128/ar.abdulbasitmurattal/"],["الحصري","https://cdn.islamic.network/quran/audio-surah/128/ar.husary/"],["المنشاوي","https://cdn.islamic.network/quran/audio-surah/128/ar.minshawi/"],["السدیس","https://cdn.islamic.network/quran/audio-surah/128/ar.sudais/"]];
    var nums=Object.keys(SU),box=document.getElementById('surahBox');
    if(!box)return;
    box.innerHTML='<div class="player-row"><select id="qari">'+rec.map(function(r,i){return '<option value="'+i+'">'+r[0]+'</option>'}).join('')+
      '</select><select id="sura">'+nums.map(function(n){return '<option value="'+n+'">'+n+' – '+SU[n][0]+'</option>'}).join('')+'</select></div>'+
      '<div class="eq" id="eq">'+'<i></i>'.repeat(12)+'</div><audio id="player" controls preload="none" style="width:100%"></audio>'+
      '<div class="audio-status"><span id="amsg" role="status">قاري او سورت غوره کړئ.</span><span id="audioTime">00:00 / 00:00</span></div><div id="ayat" class="arabic" style="padding:10px;border-radius:12px;border:1px solid var(--line);background:rgba(0,0,0,.2);margin-bottom:12px"></div>'+
      '<div class="surah-grid">'+nums.map(function(n,i){var d=SU[n],c=cols[i%10];
        return '<article class="surah-card" style="background:linear-gradient(145deg,'+c+'55,#0a1a14);border-color:'+c+'" data-n="'+n+'"><h3 style="color:'+c+'">سُورَةُ '+d[0]+'</h3><div class="arabic" style="font-size:1.05rem;color:var(--gold2)">'+d[1].slice(0,2).join(' ')+' …</div></article>'}).join('')+'</div>';
    var p=document.getElementById('player'),q=document.getElementById('qari'),s=document.getElementById('sura'),msg=document.getElementById('amsg'),ayat=document.getElementById('ayat'),eq=document.getElementById('eq');
    function load(){var n=s.value,d=SU[n];if(!d)return;
      ayat.innerHTML='<h3 style="color:var(--gold2);margin-bottom:6px">سُورَةُ '+d[0]+'</h3>'+d[1].map(function(a,i){return a+' <b style="color:var(--gold)">﴿'+(i+1).toLocaleString('ar-EG')+'﴾</b>'}).join(' ');
      p.src=rec[q.value][1]+n+'.mp3';msg.textContent='غږ چمتو دی؛ د اورېدو لپاره د غږولو تڼۍ کېکاږئ.';}
    q.onchange=s.onchange=load;load();
    p.onplay=function(){eq.classList.add('on');msg.textContent='د قرآن کریم تلاوت روان دی.'};
    p.onwaiting=function(){msg.textContent='مهرباني وکړئ، د تلاوت غږ ته لږ انتظار وکړئ…'};
    p.oncanplay=function(){if(p.paused)msg.textContent='غږ چمتو دی؛ د اورېدو لپاره د غږولو تڼۍ کېکاږئ.'};
    p.onerror=function(){eq.classList.remove('on');msg.textContent='غږیز فایل نه پرانیستل کېږي. مهرباني وکړئ، خپل انټرنېټ او د غږ سرچینه وګورئ.'};
    p.onpause=p.onemptied=function(){eq.classList.remove('on')};
    p.ontimeupdate=function(){var f=function(v){if(!isFinite(v))return '00:00';return String(Math.floor(v/60)).padStart(2,'0')+':'+String(Math.floor(v%60)).padStart(2,'0')};var tm=document.getElementById('audioTime');if(tm)tm.textContent=f(p.currentTime)+' / '+f(p.duration)};
    document.querySelectorAll('.surah-card').forEach(function(c){c.onclick=function(){s.value=c.dataset.n;s.dispatchEvent(new Event('change'));p.play().catch(function(){})}});
  })();

  /* Duas + 50 sayings */
  (function(){
    var duas=[["رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ","البقرة ۲۰۱","ربه! په دنیا او آخرت کې ښېګڼه راکړه."],
      ["رَبِّ زِدْنِي عِلْمًا","طه ۱۱۴","ربه! زما علم زیات کړه."],
      ["رَبَّنَا لَا تُزِغْ قُلُوبَنَا بَعْدَ إِذْ هَدَيْتَنَا","آل عمران ۸","ربه! له سمې لارې وروسته زموږ زړونه مه کږوه."],
      ["رَبِّ اجْعَلْنِي مُقِيمَ الصَّلَاةِ وَمِن ذُرِّيَّتِي","ابراهيم ۴۰","ربه! ما او زما اولادونه لمونځ کوونکي وګرځوه."],
      ["رَبِّ اغْفِرْ وَارْحَمْ وَأَنتَ خَيْرُ الرَّاحِمِينَ","المؤمنون ۱۱۸","ربه! وبښه او رحم وکړه."],
      ["لَا إِلَٰهَ إِلَّا أَنتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ الظَّالِمِينَ","الأنبياء ۸۷","له تا پرته بل معبود نشته؛ ته پاک یې."],
      ["رَبَّنَا ظَلَمْنَا أَنفُسَنَا","الأعراف ۲۳","ربه! پر ځانونو مو ظلم کړی."],
      ["رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ","الفرقان ۷۴","ربه! زموږ د سترګو د خوښۍ لامل وګرځه."],
      ["رَبِّ اشْرَحْ لِي صَدْرِي وَيَسِّرْ لِي أَمْرِي","طه ۲۵","ربه! سینه پراخه او کار اسان کړه."],
      ["حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ","آل عمران ۱۷۳","الله مو بس دی."]];
    var says=["هر کار په بسم الله پیل کړه.","لمونځ پر وخت وکړه.","د مور خبرې په مینه واوره او درناوی یې وکړه.","د خپل پلار درناوی وکړه.","تل رښتیا ووایه.","دروغ مه وایه.","مشرانو ته سلام وکړه.","پر کشرانو رحم وکړه.","د خپل ښوونکي درناوی وکړه.","هره ورځ یو نوی څه زده کړه.","قرآن کریم هره ورځ ولوله.","خپل لاسونه پاک وساته.","له خوړو مخکې خپل لاسونه ومینځه.","په ښي لاس خوراک وکړه.","اوبه مه ضایع کوه.","ډوډۍ ته درناوی وکړه.","امانت خپل اصلي خاوند ته وسپاره.","خپله ژمنه پوره کړه.","د بل چا شی له اجازې پرته مه اخله.","له تېروتنې وروسته بښنه وغواړه.","نور وبښه.","غوسه دې کابو کړه.","ښکنځلې مه کوه.","پر چا ملنډې مه وهه.","غیبت مه کوه.","له ملګرو سره مرسته وکړه.","خپل شیان له نورو سره شریک کړه.","اړمنو ته لاس ورکړه.","د ګاونډي حقونه وپېژنه او درناوی یې وکړه.","مېلمه ته په درناوي ښه راغلاست ووایه.","پر حیواناتو رحم وکړه.","ونې وکره او ساتنه یې وکړه.","کوڅه پاکه وساته.","له لارې ځوروونکی شی لرې کړه.","د خبرو پر مهال د نورو خبرو ته په غور غوږ ونیسه.","په نرمۍ خبرې وکړه.","تل په ورین تندي او موسکا له خلکو سره چلند وکړه.","شکر ادا کړه.","په ستونزو کې صبر وکړه.","کتاب خپل ملګری وګرځوه.","وخت مه ضایع کوه.","سهار وختي پاڅېږه.","پر وخت ویده شه.","په کورنیو کارونو کې مرسته وکړه.","خپلې جامې پاکې وساته.","په ازموینه کې نقل مه کوه.","له بدو ملګرو ځان وساته.","نور ښو کارونو ته راوبله.","له خپل هېواد سره مینه ولره.","تل د الله جل جلاله یاد ساته."];
    var db=document.getElementById('duaBox'),sbx=document.getElementById('sayBox');
    if(db) db.innerHTML='<div class="says one">'+duas.map(function(d,i){return '<article class="say" style="--h:'+((i*37)%360)+'"><span class="arabic">'+d[0]+'</span><br>'+d[2]+'<br><small>'+d[1]+'</small><button class="heart" data-t="'+encodeURIComponent(d[0])+'">♥</button></article>'}).join('')+'</div>';
    if(sbx) sbx.innerHTML='<div class="says">'+says.map(function(t,i){return '<article class="say" style="--h:'+((i*40)%360)+'"><p>'+t+'</p><button class="heart" data-t="'+encodeURIComponent(t)+'">♥</button></article>'}).join('')+'</div>';
    var fav=[];try{fav=JSON.parse(localStorage.getItem('fav'))||[]}catch(e){}
    function paint(){
      document.querySelectorAll('.heart').forEach(function(b){b.classList.toggle('on',fav.indexOf(b.dataset.t)>=0)});
      var box=document.getElementById('saveBox');
      if(box) box.innerHTML=fav.length?fav.map(function(t){return '<article class="say"><p>'+decodeURIComponent(t)+'</p></article>'}).join(''):'<p class="fine">ستاسو ثبت شوي معلومات لا تر اوسه نشته.</p>';
    }
    document.addEventListener('click',function(e){
      var b=e.target.closest('.heart');if(!b)return;
      var t=b.dataset.t;var i=fav.indexOf(t);if(i>=0)fav.splice(i,1);else fav.push(t);
      localStorage.setItem('fav',JSON.stringify(fav));paint();
    });
    paint();
  })();
})();
