/* bodytur: инструкции к упражнениям, все данные локальные */
(()=>{"use strict";
const GUIDES={
 "scap":{title:"Лопаточные подтягивания",steps:["Возьмись за надёжную перекладину прямым хватом. Локти остаются выпрямленными.","Без сгибания рук плавно опусти плечи от ушей, слегка поднимая корпус.","На секунду задержись и вернись в контролируемый вис."],breath:"Выдох при подъёме, вдох при возвращении.",avoid:"Сгибание локтей, рывки, раскачивание и боль в плече.",easy:"Частично разгрузи вес ногами на устойчивой опоре."},
 "pike":{title:"Отжимания уголком (Pike Push-Up)",steps:["Ладони на ширине плеч, стопы на полу, таз высоко, колени можно слегка согнуть.","Согни локти и плавно направь голову вперёд и вниз между ладонями, не касаясь пола.","Выжми себя вверх, сохраняя высокий таз и контролируемое положение плеч."],breath:"Вдох вниз, выдох вверх.",avoid:"Рывки, удар головой об пол, провал плеч и боль в запястьях.",easy:"Уменьши глубину, при дискомфорте вернись к обычным отжиманиям."},
 "rdl":{title:"Румынская тяга со штангой",steps:["Возьми лёгкую штангу безопасно с опоры или пола; встань прямо, стопы на ширине таза.","Слегка согни колени, напряги корпус и отведи таз назад.","Веди гриф близко к ногам до натяжения задней поверхности бедра, сохраняя нейтральную спину.","Выпрямись движением таза, не отклоняясь назад."],breath:"Вдох перед опусканием, выдох при подъёме.",avoid:"Округление спины, рывки, попытка опустить гриф ниже доступной амплитуды.",easy:"Начни с движения без веса; если гриф тяжёлый, не используй его."},
 "barrow":{title:"Тяга штанги в наклоне",steps:["Возьми лёгкую штангу прямым хватом, стопы на ширине таза.","Слегка согни колени и наклонись за счёт отведения таза, удерживая спину нейтрально.","Тяни гриф к нижним рёбрам, ведя локти назад, не раскачивая корпус.","Медленно опусти гриф, сохраняя положение корпуса."],breath:"Выдох при тяге, вдох при опускании.",avoid:"Рывки корпусом, округление спины, слишком тяжёлый гриф.",easy:"Используй минимальный доступный вес; при дискомфорте пропусти упражнение."},
 "pull": {
  "title": "Подтягивания",
  "steps": [
   "Возьмись за перекладину прямым хватом примерно на ширине плеч. Удерживай корпус без раскачивания.",
   "Опусти плечи от ушей, напряги пресс и ягодицы.",
   "Плавно подтягивайся, сгибая руки и ведя локти вниз.",
   "Подбородок проходит над перекладиной без вытягивания шеи; затем плавно опускайся до комфортного выпрямления рук."
  ],
  "breath": "Выдох при подъёме, вдох при опускании. Не задерживай дыхание.",
  "avoid": "Раскачивание, рывок ногами, сильное запрокидывание головы.",
  "easy": "Если техника ухудшается, уменьши число повторений или используй устойчивую опору для ног."
 },
 "push": {
  "title": "Отжимания",
  "steps": [
   "Поставь ладони немного шире плеч, вытяни ноги назад, выровняй голову, таз и пятки.",
   "Напряги живот и ягодицы, не прогибаясь в пояснице.",
   "Сгибая локти примерно под углом 30–45° к корпусу, плавно опускай грудь вниз до комфортной глубины.",
   "Оттолкнись руками и вернись в исходное положение, сохраняя ровный корпус."
  ],
  "breath": "Вдох при опускании, выдох при подъёме.",
  "avoid": "Сильно разведённые локти, проваленная поясница, неполная контролируемая амплитуда.",
  "easy": "Если трудно, отжимайся от прочной высокой опоры, например устойчивого стола."
 },
 "squat": {
  "title": "Приседания",
  "steps": [
   "Поставь стопы примерно на ширине плеч, носки немного разверни.",
   "Согни колени и отведи таз назад и вниз, удерживая корпус устойчивым.",
   "Опускайся на комфортную глубину, не отрывая пяток.",
   "Разогни ноги и поднимись, опираясь на всю стопу."
  ],
  "breath": "Вдох при опускании, выдох при подъёме.",
  "avoid": "Колени заваливаются внутрь, пятки отрываются, движение выполняется рывком.",
  "easy": "Начни с приседаний до высокого стула, при необходимости держись за опору."
 },
 "plank": {
  "title": "Планка",
  "steps": [
   "Расположи локти под плечами, предплечья на полу.",
   "Упрись носками в пол и вытяни тело в одну линию.",
   "Напряги живот и ягодицы, сохрани нейтральное положение шеи.",
   "Удерживай положение нужное число секунд, не меняя высоту таза."
  ],
  "breath": "Спокойное непрерывное дыхание на протяжении удержания.",
  "avoid": "Провисание поясницы, слишком высокий таз, задержка дыхания.",
  "easy": "Сократи время или попробуй планку с опорой на колени."
 },
 "bridge": {
  "title": "Ягодичный мост",
  "steps": [
   "Ляг на спину, согни колени, поставь стопы на ширине таза.",
   "Напряги живот и надави пятками в пол.",
   "Подними таз, пока плечи, таз и колени не окажутся приблизительно на одной линии.",
   "Сожми ягодицы на секунду и медленно опусти таз."
  ],
  "breath": "Выдох при подъёме таза, вдох при опускании.",
  "avoid": "Чрезмерный прогиб поясницы, отрыв пяток, рывки.",
  "easy": "Уменьши высоту подъёма и подбери удобное расстояние от стоп до таза."
 },
 "lunge": {
  "title": "Выпады назад",
  "steps": [
   "Встань прямо, стопы на ширине таза.",
   "Сделай шаг назад одной ногой и согни обе ноги.",
   "Держи корпус устойчиво; переднее колено направлено по линии стопы.",
   "Оттолкнись передней ногой, вернись и повтори на другую сторону."
  ],
  "breath": "Вдох при движении вниз, выдох при подъёме.",
  "avoid": "Завал переднего колена внутрь, резкий шаг, потеря равновесия.",
  "easy": "Сделай неглубокий выпад, держась за стену. В приложении считай повторения на каждую ногу."
 },
 "deadbug": {
  "title": "Мёртвый жук",
  "steps": [
   "Ляг на спину, подними согнутые ноги: колени над тазом, руки вверх.",
   "Напряги живот, удерживая стабильное положение поясницы.",
   "Медленно вытяни правую руку за голову и левую ногу ближе к полу.",
   "Вернись в исходное положение и повтори другой парой."
  ],
  "breath": "Медленный выдох при вытяжении, вдох при возвращении.",
  "avoid": "Поясница сильно прогибается, движения становятся быстрыми или резкими.",
  "easy": "Опускай только пятку согнутой ноги или двигай по одной конечности."
 },
 "step": {
  "title": "Зашагивания на устойчивую опору",
  "steps": [
   "Подбери низкую нескользящую платформу, которая не сдвинется под весом.",
   "Поставь на платформу всю стопу одной ноги.",
   "Перенеси вес на эту ногу и поднимись, стараясь меньше отталкиваться нижней ногой.",
   "Медленно спустись, затем смени ногу."
  ],
  "breath": "Выдох при подъёме, вдох при спуске.",
  "avoid": "Использование шаткого стула, резкое падение вниз, завал колена внутрь.",
  "easy": "Выбери более низкую ступень и держись за поручень. Повторы — на каждую ногу."
 },
 "sideplank": {
  "title": "Боковая планка",
  "steps": [
   "Ляг на бок, расположи локоть под плечом.",
   "Выпрями ноги; для устойчивости можно поставить верхнюю стопу впереди нижней.",
   "Подними таз и выровняй корпус в одну линию.",
   "Удерживай положение и повтори на другую сторону."
  ],
  "breath": "Дыши спокойно, не задерживая дыхание.",
  "avoid": "Провал таза, плечо поднимается к уху, тело скручивается.",
  "easy": "Согни колени и опирайся на нижнее колено. Время в трекере — для каждой стороны."
 },
 "bird": {
  "title": "Птица-собака",
  "steps": [
   "Встань на четвереньки, ладони под плечами, колени под тазом.",
   "Напряги живот, сохрани ровное положение корпуса.",
   "Вытяни правую руку вперёд и левую ногу назад, не поворачивая таз.",
   "На секунду задержись, вернись и поменяй сторону."
  ],
  "breath": "Выдох при вытяжении, вдох при возвращении.",
  "avoid": "Прогиб поясницы, разворот таза, слишком высокий подъём ноги.",
  "easy": "Начни с подъёма только одной руки или ноги. Повторы — на каждую сторону."
 },
 "walk": {
  "title": "Ходьба на месте",
  "steps": [
   "Встань прямо, расслабь плечи.",
   "Мягко шагай на месте, поочерёдно отрывая стопы от пола.",
   "Свободно двигай руками, сохраняй разговорный темп около одной минуты."
  ],
  "breath": "Дыши естественно.",
  "avoid": "Слишком быстрый старт, задержка дыхания.",
  "easy": "Уменьши темп и держись за опору при необходимости."
 },
 "shoulders": {
  "title": "Круги плечами и руками",
  "steps": [
   "Встань прямо и расслабь шею.",
   "Медленно выполни круги плечами вперёд и назад.",
   "Выполни небольшие круги руками, постепенно увеличивая амплитуду без боли."
  ],
  "breath": "Спокойное дыхание.",
  "avoid": "Рывки и вращение через боль.",
  "easy": "Уменьши радиус кругов."
 },
 "twists": {
  "title": "Повороты и наклоны корпуса",
  "steps": [
   "Поставь стопы на ширине плеч, слегка согни колени.",
   "Мягко поверни плечи вправо и влево, не пружиня.",
   "Сделай небольшие наклоны корпуса вперёд и вернись в исходное положение."
  ],
  "breath": "Дыши свободно, выдыхая на движении.",
  "avoid": "Резкие скручивания и наклоны через боль.",
  "easy": "При дискомфорте сократи амплитуду или пропусти наклоны."
 },
 "calf": {
  "title": "Подъёмы на носки",
  "steps": [
   "Встань ровно, при необходимости держись за стену.",
   "Плавно поднимись на носки обеих ног.",
   "Задержись на секунду и медленно опусти пятки на пол."
  ],
  "breath": "Дыши ровно.",
  "avoid": "Раскачивание и завал стоп внутрь или наружу.",
  "easy": "Держись за устойчивую опору и уменьши амплитуду."
 }
};

/* Local schematic exercise animations, no network requests. */
const P=(...xy)=>xy;
const stand=P(150,33,150,56,150,112,140,84,160,84,139,112,161,112,143,147,157,147,140,182,160,182);
const squat=P(143,76,151,98,176,139,126,112,136,112,108,119,118,119,139,142,148,142,140,182,160,182);
const hinge=P(104,75,121,93,174,121,130,120,138,120,139,151,147,151,151,150,159,150,150,182,158,182);
const row=P(104,75,121,93,174,121,151,85,157,91,141,110,149,115,151,150,159,150,150,182,158,182);
const pull0=P(150,77,150,99,150,148,117,69,183,69,113,35,187,35,139,165,161,165,139,182,161,182);
const pull1=P(150,12,150,36,150,86,109,66,191,66,113,35,187,35,139,116,161,116,139,151,161,151);
const push0=P(78,100,98,117,172,135,97,145,106,145,97,177,106,177,214,152,222,152,257,174,265,174);
const push1=P(69,147,91,157,168,164,130,165,138,165,97,177,106,177,214,170,222,170,257,174,265,174);
const plank=P(78,122,98,135,172,149,98,177,108,177,128,177,138,177,214,161,222,161,257,174,265,174);
const lunge0=P(146,32,146,56,146,112,132,81,161,81,130,111,163,111,141,147,151,147,137,182,155,182);
const lunge1=P(150,62,150,85,150,138,136,110,163,110,134,140,165,140,105,138,170,174,105,182,211,182);
const bridge0=P(67,164,90,172,160,177,117,177,118,173,142,177,142,173,204,120,213,122,230,182,240,182);
const bridge1=P(67,164,90,172,160,130,117,177,118,173,142,177,142,173,204,120,213,122,230,182,240,182);
const dead0=P(61,166,83,173,151,173,83,133,91,133,83,93,91,93,151,117,160,117,198,117,207,117);
const dead1=P(61,166,83,173,151,173,52,154,91,133,23,145,91,93,206,155,160,117,252,159,207,117);
const bird0=P(89,96,108,112,182,112,108,145,118,145,108,180,118,180,182,180,192,180,220,180,230,180);
const bird1=P(89,96,108,112,182,112,65,112,118,145,24,112,118,180,182,180,222,112,220,180,266,112);
const side=P(80,113,103,127,174,145,103,177,111,100,136,177,114,70,215,159,220,159,260,177,265,177);
const step0=P(122,38,122,62,122,112,109,84,135,84,109,112,135,112,121,148,174,131,121,182,206,135);
const step1=P(205,0,205,24,205,76,192,50,218,50,192,78,218,78,198,106,213,106,198,135,213,135);
const walkA=P(150,33,150,56,150,112,130,80,170,80,114,99,184,99,130,145,170,144,116,181,187,181);
const walkB=P(150,33,150,56,150,112,170,80,130,80,184,99,114,99,170,144,130,145,187,181,116,181);
const armsUp=P(150,33,150,56,150,112,114,55,186,55,91,35,209,35,143,147,157,147,140,182,160,182);
const armsMid=P(150,33,150,56,150,112,118,70,182,70,86,80,214,80,143,147,157,147,140,182,160,182);
const heel=P(150,25,150,48,150,104,140,76,160,76,139,104,161,104,143,139,157,139,140,174,160,174);
const scap1=P(150,67,150,89,150,138,117,64,183,64,113,35,187,35,139,155,161,155,139,172,161,172);
const pike0=P(99,111,113,122,177,65,112,150,122,150,112,177,122,177,213,122,221,122,246,182,254,182);
const pike1=P(95,154,108,149,177,65,133,145,143,145,112,177,122,177,213,122,221,122,246,182,254,182);
const demos={scap:[pull0,scap1,'bar'],pike:[pike0,pike1],pull:[pull0,pull1,'bar'],push:[push0,push1],squat:[stand,squat],plank:[plank,plank,'','Удерживай корпус неподвижно'],bridge:[bridge0,bridge1],lunge:[lunge0,lunge1],deadbug:[dead0,dead1],step:[step0,step1,'step'],sideplank:[side,side,'','Удерживай положение, затем смени сторону'],bird:[bird0,bird1],rdl:[stand,hinge,'weight'],barrow:[hinge,row,'weight'],walk:[walkA,walkB],shoulders:[armsMid,armsUp],twists:[stand,hinge,'','Схема наклона; повороты смотри в описании'],calf:[stand,heel,'heel']};
const sourceMap={scap:['NASM — подготовка к подтягиваниям','https://www.nasm.org/resource-center/blog/training/chin-ups-vs-pull-ups-the-difference-the-benefits-muscles-worked'],pike:['NASM — Pike Push-Up','https://www.nasm.org/resource-center/exercise-library/pike-push-up'],
pull:['NASM — Pull-Up','https://www.nasm.org/resource-center/exercise-library/pull-up'],
push:['NASM — Push-Up','https://www.nasm.org/resource-center/exercise-library/push-up'],
rdl:['NASM — Romanian Deadlift','https://www.nasm.org/resource-center/exercise-library/romanian-deadlift-barbell'],
barrow:['ACE — Bent-Over Row','https://www.acefitness.org/resources/everyone/exercise-library/12/bent-over-row/'],
lunge:['Harvard Health — Reverse Lunge','https://www.health.harvard.edu/exercise-and-fitness/try-this-take-a-step-back'],
plank:['ACE — Front Plank','https://www.acefitness.org/resources/everyone/exercise-library/32/front-plank/'],
squat:['ACE — библиотека упражнений','https://www.acefitness.org/resources/everyone/exercise-library/'],
bridge:['NASM — библиотека упражнений','https://www.nasm.org/resource-center/exercise-library'],
deadbug:['NASM — библиотека упражнений','https://www.nasm.org/resource-center/exercise-library'],
step:['ACE — библиотека упражнений','https://www.acefitness.org/resources/everyone/exercise-library/'],
sideplank:['NASM — библиотека упражнений','https://www.nasm.org/resource-center/exercise-library'],
bird:['NASM — библиотека упражнений','https://www.nasm.org/resource-center/exercise-library']};
const arrows={scap:[[232,116,232,92,'Корпус немного вверх']],pike:[[58,104,58,150,'Голова вперёд и вниз']],pull:[[228,139,228,64,'Корпус вверх'],[198,58,198,103,'Локти вниз']],push:[[53,80,53,144,'Грудь вниз'],[270,153,270,112,'Затем вверх']],rdl:[[179,103,219,103,'Таз назад'],[92,112,92,155,'Гриф вниз']],barrow:[[95,157,95,109,'Гриф к корпусу']],lunge:[[173,172,221,172,'Шаг назад'],[242,83,242,135,'Таз вниз']],plank:[],squat:[[211,70,211,137,'Таз вниз']],bridge:[[158,158,158,106,'Таз вверх']],deadbug:[[63,128,26,145,'Рука назад'],[208,118,260,150,'Нога вперёд']],step:[[265,164,265,90,'Подъём']],sideplank:[],bird:[[61,87,20,87,'Рука вперёд'],[220,89,272,89,'Нога назад']],walk:[[210,160,210,120,'Шаг']],shoulders:[[65,110,65,56,'Руки вверх']],twists:[[184,68,210,103,'Мягкий наклон']],calf:[[203,162,203,127,'Пятки вверх']]};
const cues={scap:'Прямые руки · движение лопатками · малая амплитуда',pike:'Таз высоко · опускай голову контролируемо · не касайся пола',pull:'Локти вниз · подбородок над перекладиной · без рывка',push:'Прямой корпус · локти около 45° · руки неподвижны',rdl:'Таз назад · колени слегка согнуты · гриф рядом с ногами',barrow:'Корпус неподвижен · локти назад · гриф к нижним рёбрам',lunge:'Шаг назад · передняя стопа на полу · заднее колено вниз',plank:'Локти под плечами · ровная линия корпуса · спокойное дыхание',sideplank:'Таз поднят · удерживай положение'};
let anim=0,activeDemo=null,activeId='',playing=false,elapsed=0,last=0,atEnd=false;
const NS='http://www.w3.org/2000/svg';
function svgEl(tag,attrs){const el=document.createElementNS(NS,tag);for(const [k,v] of Object.entries(attrs))el.setAttribute(k,String(v));return el;}
function drawDemo(t,svg=by('guideArt')){if(!activeDemo||!svg)return;
 const [a,b,prop]=activeDemo,q=a.map((v,i)=>v+(b[i]-v)*t);
 const point=i=>[q[2*i],q[2*i+1]];
 const line=(x1,y1,x2,y2,stroke,width)=>svgEl('line',{x1,y1,x2,y2,stroke,'stroke-width':width,'stroke-linecap':'round'});
 const seg=(i,j,color,width)=>line(...point(i),...point(j),color,width);
 const nodes=[line(18,185,282,185,'#4d6e65',2)];
 if(prop==='bar')nodes.push(line(80,35,220,35,'#9bada8',5),line(80,35,80,-5,'#627e75',3),line(220,35,220,-5,'#627e75',3));
 if(prop==='step')nodes.push(svgEl('rect',{x:185,y:137,width:70,height:48,rx:4,fill:'#304d45',stroke:'#80a99b'}));
 for(const [i,j] of [[1,4],[4,6],[2,8],[8,10]])nodes.push(seg(i,j,'#78a89a',6));
 nodes.push(seg(1,2,'#d7f0ba',10),seg(1,0,'#d7f0ba',5));
 for(const [i,j] of [[1,3],[3,5],[2,7],[7,9]])nodes.push(seg(i,j,'#c7f36e',7));
 nodes.push(svgEl('circle',{cx:q[0],cy:q[1],r:12,fill:'#e5f3d9',stroke:'#9dbea4','stroke-width':2}));
 if(prop==='weight'){const [x,y]=point(5);nodes.push(line(x-16,y,x+25,y,'#bfc9c5',4),svgEl('rect',{x:x-17,y:y-10,width:8,height:20,rx:2,fill:'#f9d68e'}),svgEl('rect',{x:x+17,y:y-10,width:8,height:20,rx:2,fill:'#f9d68e'}));}
 if(prop==='heel'){const [x,y]=point(9);nodes.push(line(x,y,x+8,183,'#c7f36e',5));}
 for(const [x1,y1,x2,y2] of (arrows[activeId]||[])){const ang=Math.atan2(y2-y1,x2-x1),l=8;nodes.push(line(x1,y1,x2,y2,'#ffb45c',3));nodes.push(svgEl('path',{d:'M '+(x2-l*Math.cos(ang-.55))+' '+(y2-l*Math.sin(ang-.55))+' L '+x2+' '+y2+' L '+(x2-l*Math.cos(ang+.55))+' '+(y2-l*Math.sin(ang+.55)),stroke:'#ffb45c','stroke-width':3,fill:'none','stroke-linecap':'round','stroke-linejoin':'round'}));}
 while(svg.firstChild)svg.removeChild(svg.firstChild);for(const node of nodes)svg.appendChild(node);
}
function tickDemo(ts){if(!playing)return;if(!last)last=ts;elapsed+=Math.min(80,ts-last);last=ts;drawDemo((1-Math.cos(elapsed/2800*2*Math.PI))/2);anim=requestAnimationFrame(tickDemo);}
function pauseDemo(){playing=false;cancelAnimationFrame(anim);last=0;by('guidePlay').textContent='▶ Воспроизвести';}
function playDemo(){if(!activeDemo||activeDemo[0]===activeDemo[1])return;playing=true;last=0;by('guidePlay').textContent='Ⅱ Пауза';anim=requestAnimationFrame(tickDemo);}
function showDemo(id){pauseDemo();activeId=id;activeDemo=demos[id]||null;elapsed=0;atEnd=false;by('guideVisual').hidden=!activeDemo;if(!activeDemo)return;drawDemo(0);drawDemo(0,by('guideStartArt'));drawDemo(1,by('guideEndArt'));by('guideCue').textContent=cues[id]||(arrows[id]||[]).map(a=>a[4]).join(' · ');const source=sourceMap[id];const link=by('guideSource');link.hidden=!source;if(source){link.href=source[1];link.textContent=source[0]+' — источник техники';}const hold=activeDemo[0]===activeDemo[1];by('guidePlay').hidden=hold;by('guidePhase').hidden=hold;by('guideFrames').hidden=hold;by('guidePhase').textContent='Конечное положение';by('guideVisualNote').textContent=activeDemo[3]||'Упрощённая схема движения; сверяйся с текстовой техникой ниже.';if(!hold&&(!window.matchMedia||!window.matchMedia('(prefers-reduced-motion: reduce)').matches))playDemo();}

const dialog=document.createElement('dialog');
dialog.className='guide-dialog';dialog.id='exerciseGuide';
dialog.setAttribute('aria-labelledby','guideTitle');
dialog.innerHTML='<div class="guide-panel"><div class="guide-top"><div><div class="eyebrow">ИНСТРУКЦИЯ К УПРАЖНЕНИЮ</div><h2 id="guideTitle"></h2></div><button type="button" class="guide-close" id="guideClose" aria-label="Закрыть">×</button></div><section id="guideVisual" class="guide-visual"><svg id="guideArt" viewBox="0 -15 300 210" role="img" aria-label="Схема упражнения"></svg><div class="guide-visual-controls"><button type="button" id="guidePlay">▶ Воспроизвести</button><button type="button" id="guidePhase">Конечное положение</button></div><p id="guideCue" class="guide-cue"></p><div id="guideFrames" class="guide-frames"><figure><svg id="guideStartArt" viewBox="0 -15 300 210" role="img" aria-label="Начальное положение"></svg><figcaption>1. Начало</figcaption></figure><figure><svg id="guideEndArt" viewBox="0 -15 300 210" role="img" aria-label="Конечное положение"></svg><figcaption>2. Конец</figcaption></figure></div><p id="guideVisualNote" class="smallnote"></p><a id="guideSource" class="guide-source" target="_blank" rel="noopener noreferrer"></a></section><h3>Как выполнять</h3><ol class="guide-steps" id="guideSteps"></ol><h3>Дыхание</h3><p class="guide-copy" id="guideBreath"></p><h3>Частые ошибки</h3><p class="guide-copy" id="guideAvoid"></p><div class="guide-hint"><h3>Как облегчить упражнение</h3><p class="guide-copy" id="guideEasy"></p></div><p class="smallnote">Остановись при боли, головокружении или необычной одышке.</p><button type="button" id="guideDone" class="primary full guide-done">Понятно</button></div>';
document.body.appendChild(dialog);
const by=id=>document.getElementById(id);
let returnFocus=null;
function openGuide(id,from){
 const g=GUIDES[id];if(!g)return;
 returnFocus=from;by('guideTitle').textContent=g.title;
 const list=by('guideSteps');list.replaceChildren();
 g.steps.forEach(step=>{const li=document.createElement('li');li.textContent=step;list.appendChild(li);});
 by('guideBreath').textContent=g.breath;by('guideAvoid').textContent=g.avoid;by('guideEasy').textContent=g.easy;
 showDemo(id);
 if(!dialog.open){if(typeof dialog.showModal==='function')dialog.showModal();else dialog.setAttribute('open','');}
 document.body.classList.add('guide-open');dialog.scrollTop=0;by('guideClose').focus();
}
function closeGuide(){if(dialog.open){if(typeof dialog.close==='function')dialog.close();else{dialog.removeAttribute('open');pauseDemo();document.body.classList.remove('guide-open');}}}
document.addEventListener('click',event=>{const button=event.target.closest('button[data-guide]');if(button)openGuide(button.dataset.guide,button);});
by('guidePlay').addEventListener('click',()=>playing?pauseDemo():playDemo());
by('guidePhase').addEventListener('click',()=>{pauseDemo();atEnd=!atEnd;elapsed=atEnd?1400:0;drawDemo(atEnd?1:0);by('guidePhase').textContent=atEnd?'Начальное положение':'Конечное положение';});
by('guideClose').addEventListener('click',closeGuide);
by('guideDone').addEventListener('click',closeGuide);
dialog.addEventListener('click',event=>{if(event.target===dialog)closeGuide();});
dialog.addEventListener('close',()=>{pauseDemo();document.body.classList.remove('guide-open');if(returnFocus&&returnFocus.isConnected)returnFocus.focus();});
})();
