'use strict';
(()=>{const factories=Object.create(null),cache=Object.create(null);
factories["./engine"]=function(require,module,exports){
(function(root,factory){const api=factory(); if(typeof module==='object')module.exports=api;else root.HomeTidy=api})(typeof globalThis==='object'?globalThis:this,function(){
const I=(id,name,kind,w,h,look,color)=>({id,name,kind,w,h,look,color});
const R=(name,w,h,kinds=[],order=null)=>({name,w,h,kinds,order});
const kitchen=[
 I('soy','酱油','瓶',1,3,'bottle','#533a30'),I('oil','食用油','瓶',2,3,'bottle','#dda43b'),I('vinegar','醋瓶','瓶',1,3,'bottle','#876341'),
 I('salt','盐罐','罐',1,1,'jar','#9eb1c0'),I('sugar','糖罐','罐',1,1,'jar','#e6c99b'),I('pepper','胡椒','罐',1,2,'jar','#a76b46'),I('chili','辣椒粉','罐',1,2,'jar','#c65047'),
 I('mug','马克杯','杯',2,1,'cup','#8db4bc'),I('tea','茶杯','杯',1,1,'cup','#d0a6b4'),I('glass','玻璃杯','杯',1,2,'cup','#77b2c5')
];
const toys=[I('car','小汽车','车辆',2,1,'car','#e06e58'),I('truck','玩具卡车','车辆',2,2,'car','#e3b74f'),I('train','小火车','车辆',1,1,'car','#6899bb'),I('bear','小熊','毛绒',2,2,'bear','#ba956d'),I('bunny','兔子','毛绒',1,3,'bear','#dca1b0'),I('doll','布娃娃','毛绒',1,2,'bear','#a8b9e4'),I('blocks','积木盒','积木',2,2,'box','#7baab4'),I('puzzle','拼图盒','积木',2,1,'box','#e0ae61'),I('cube','魔方','积木',1,1,'box','#ab87bb')];
const bath=[I('shampoo','洗发水','洗护',1,3,'bottle','#6f9fb4'),I('soap','沐浴露','洗护',1,3,'bottle','#a6bb92'),I('cream','面霜','洗护',1,1,'jar','#e4b1b7'),I('wash','洗面奶','洗护',1,2,'bottle','#caa7d5'),I('toothbrush','牙刷杯','牙具',1,3,'cup','#85a6c2'),I('toothpaste','牙膏','牙具',1,2,'bottle','#8cc1b3'),I('floss','牙线盒','牙具',1,1,'box','#e6bf78'),I('towel','毛巾','纺织',2,1,'cloth','#eab5a6'),I('handtowel','小毛巾','纺织',1,1,'cloth','#b8b2d2')];
const desk=[I('shortbook','笔记本','书',1,1,'book','#d2a073'),I('book1','绘本','书',1,2,'book','#9e9bcc'),I('book2','词典','书',2,3,'book','#719a8c'),I('book3','大画册','书',1,3,'book','#b77772'),I('pens','笔筒','文具',1,2,'cup','#e0ad63'),I('eraser','橡皮盒','文具',1,1,'box','#8db8cb'),I('case','笔袋','文具',2,1,'cloth','#a69bc1'),I('tape','胶带','文具',1,1,'jar','#d7b786')];
const entry=[I('sports','运动鞋','鞋',2,2,'shoe','#89a7b5'),I('slip','拖鞋','鞋',2,1,'shoe','#c7aab2'),I('boots','雨靴','鞋',2,3,'shoe','#b8a36e'),I('bag','书包','包',2,3,'bag','#7b9dbe'),I('handbag','手提包','包',2,2,'bag','#d99777'),I('key','钥匙盒','杂物',1,1,'box','#c7a2d0'),I('umbrella','折叠伞','杂物',1,2,'bottle','#6b9788')];
const closet=[I('tee','短袖','上衣',2,1,'cloth','#b1c3ca'),I('sweater','毛衣','上衣',2,2,'cloth','#d1a4ba'),I('shirt','衬衫','上衣',2,1,'cloth','#9ab6a1'),I('jeans','牛仔裤','裤子',2,2,'cloth','#6888aa'),I('pants','休闲裤','裤子',2,1,'cloth','#b0a793'),I('socks','袜子','小件',1,1,'cloth','#e0b38c'),I('hat','帽子','小件',2,1,'cloth','#bc9bcb'),I('scarf','围巾','小件',1,1,'cloth','#d99c8e')];
const L=(room,title,desc,items,rows,solution)=>({room,title,desc,items,rows,solution});
const dupe=(items,id,copy,name)=>({...items.find(i=>i.id===id),id:copy,sprite:id,name});
const pick=(a,...ids)=>ids.map(id=>a.find(v=>v.id===id));
const levels=[
 L('厨房','第一层瓶罐','把高瓶放进高架，矮调料罐收到底层。',pick(kitchen,'soy','oil','vinegar','salt','sugar','pepper','chili'),[R('高架 · 4格',4,3),R('矮架 · 4格',4,2)], [['soy','oil','vinegar'],['salt','sugar','pepper','chili']]),
 L('儿童房','玩具回家','赛车、毛绒和积木各进自己的玩具箱。',pick(toys,'car','truck','train','bear','bunny','doll','blocks','puzzle','cube'),[R('车辆箱',5,2,['车辆']),R('毛绒篮',4,3,['毛绒']),R('积木箱',5,2,['积木'])],[['car','truck','train'],['bear','bunny','doll'],['blocks','puzzle','cube']]),
 L('浴室','洗漱台清爽','洗护竖放，牙具独立，毛巾叠在最矮的抽屉。',bath,[R('洗护架',4,3,['洗护']),R('牙具架',3,3,['牙具']),R('毛巾抽屉',3,1,['纺织'])],[['shampoo','soap','wash','cream'],['toothbrush','toothpaste','floss'],['towel','handtowel']]),
 L('书房','书桌顺眼了','书按从矮到高排成一列，文具收进右侧格。',desk,[R('书架 · 由矮到高',5,3,['书'],'asc'),R('文具格',5,2,['文具'])],[['shortbook','book1','book2','book3'],['pens','eraser','case','tape']]),
 L('玄关','出门不再找鞋','高雨靴、矮鞋和包都要有归属。',entry,[R('高鞋架',2,3,['鞋']),R('矮鞋架',4,2,['鞋']),R('包与杂物',6,3,['包','杂物'])],[['boots'],['sports','slip'],['bag','handbag','key','umbrella']]),
 L('卧室','衣柜抽屉','上衣、裤子、围巾袜子分开；每格置满。',closet,[R('上衣抽屉',6,2,['上衣']),R('裤子抽屉',4,2,['裤子']),R('小件抽屉',4,1,['小件'])],[['tee','sweater','shirt'],['jeans','pants'],['socks','hat','scarf']]),
 L('厨房','晚饭后的调味架','高瓶一架，罐从高到矮，杯子留给饮水角。',kitchen,[R('油醋高架',4,3,['瓶']),R('调料 · 由高到矮',4,2,['罐'],'desc'),R('饮水角',4,2,['杯'])],[['soy','oil','vinegar'],['pepper','chili','salt','sugar'],['mug','tea','glass']]),
 L('儿童房','玩具箱没那么多','车和积木可以共用大箱，绒毛玩具留一格。箱口高度不同，别放不下。',toys,[R('低玩具长箱',6,1,['车辆','积木']),R('中等玩具箱',4,2,['车辆','积木']),R('毛绒篮',4,3,['毛绒'])],[['car','train','puzzle','cube'],['truck','blocks'],['bear','bunny','doll']]),
 L('浴室','小浴室大空间','高瓶排一起，低瓶只能放在带限高的浅架。',bath,[R('高洗漱架',3,3,['洗护','牙具']),R('小物架',4,2,['洗护','牙具']),R('毛巾抽屉',3,1,['纺织'])],[['shampoo','soap','toothbrush'],['cream','wash','toothpaste','floss'],['towel','handtowel']]),
 L('书房','最后的复合收纳','书由高到矮。高文具和短文具各进不同格。',desk,[R('书架 · 由高到矮',5,3,['书'],'desc'),R('笔筒架',1,2,['文具']),R('浅抽屉',4,1,['文具'])],[['book3','book2','book1','shortbook'],['pens'],['eraser','case','tape']]),
 L('厨房','周末厨房大清理','14件混在一起的瓶罐和杯子，从上层开始取物；分区、限高、由高到矮。',[...kitchen,dupe(kitchen,'soy','soy2','备用酱油'),dupe(kitchen,'salt','salt2','备用盐罐'),dupe(kitchen,'glass','glass2','另一个玻璃杯'),dupe(kitchen,'mug','mug2','另一个马克杯')],[R('油醋高架',5,3,['瓶']),R('调料 · 由高到矮',5,2,['罐'],'desc'),R('饮水长架',7,2,['杯'])],[['soy','oil','vinegar','soy2'],['pepper','chili','salt','sugar','salt2'],['mug','tea','glass','glass2','mug2']]),
 L('儿童房','游戏结束后的大扫除','14件混放的玩具，毛绒、车辆和积木分别放进自己的箱子。',[...toys,dupe(toys,'train','train2','第二辆火车'),dupe(toys,'car','car2','第二辆小车'),dupe(toys,'doll','doll2','第二个布娃娃'),dupe(toys,'bunny','bunny2','第二只兔子'),dupe(toys,'cube','cube2','第二个魔方')],[R('车辆大箱',8,2,['车辆']),R('毛绒大篮',6,3,['毛绒']),R('积木箱',6,2,['积木'])],[['car','truck','train','train2','car2'],['bear','bunny','doll','doll2','bunny2'],['blocks','puzzle','cube','cube2']]),
 // 13–20: hand-authored constraint combinations with the existing licensed sprite set.
 L('浴室','双人洗漱分区','两人的高瓶与牙刷杯进高架，短件由高到矮错位收纳，长毛巾进浅格。',[...bath,dupe(bath,'shampoo','shampoo2','备用洗发水'),dupe(bath,'toothpaste','toothpaste2','备用牙膏'),dupe(bath,'handtowel','handtowel2','第二条小毛巾')],[R('高件共用架',4,3,['洗护','牙具']),R('浅架 · 由高到矮',5,2,['洗护','牙具'],'desc'),R('毛巾浅抽屉',4,1,['纺织'])],[['shampoo','soap','toothbrush','shampoo2'],['wash','toothpaste','toothpaste2','cream','floss'],['towel','handtowel','handtowel2']]),
 L('书房','阅读角小书柜','先将大书归到高阁，矮书与文具混排时必须由高到矮，留出正好两格笔袋。',[...desk,dupe(desk,'book1','book1b','故事书'),dupe(desk,'shortbook','shortbook2','随身笔记'),dupe(desk,'pens','pens2','彩色笔筒')],[R('高书阁',3,3,['书']),R('矮书文具 · 由高到矮',7,2,['书','文具'],'desc'),R('浅笔袋槽',3,1,['文具'])],[['book2','book3'],['book1','book1b','pens','pens2','shortbook','shortbook2','eraser'],['case','tape']]),
 L('玄关','雨天回家的玄关','高靴和高包同架，短鞋与折伞进限高格，小包和钥匙按高低放。',[...entry,dupe(entry,'umbrella','umbrella2','另一把折叠伞'),dupe(entry,'slip','slip2','备用拖鞋'),dupe(entry,'key','key2','门禁钥匙盒')],[R('高件混放格',4,3,['鞋','包']),R('矮鞋折伞格',8,2,['鞋','杂物']),R('小包钥匙 · 由高到矮',4,2,['包','杂物'],'desc')],[['boots','bag'],['sports','slip','slip2','umbrella','umbrella2'],['handbag','key','key2']]),
 L('卧室','换季衣物收纳','厚衣、中层衣及小配件的格宽不同，上衣与裤子允许混放，别让薄衣占掉厚格。',[...closet,dupe(closet,'tee','tee2','第二件短袖'),dupe(closet,'jeans','jeans2','备用牛仔裤'),dupe(closet,'hat','hat2','第二顶帽子'),dupe(closet,'socks','socks2','备用袜子')],[R('厚衣两层格',6,2,['上衣','裤子']),R('浅衣长格',8,1,['上衣','裤子']),R('配件浅格',7,1,['小件'])],[['sweater','jeans','jeans2'],['tee','shirt','pants','tee2'],['socks','hat','scarf','hat2','socks2']]),
 L('厨房','早茶的双层架','瓶罐先分高低，矮罐和杯可以混放但须保持从矮到高；给大杯留双格。',[...kitchen,dupe(kitchen,'tea','tea2','另一个茶杯'),dupe(kitchen,'mug','mug2','大把马克杯'),dupe(kitchen,'salt','salt2','备用盐罐')],[R('瓶与高罐格',6,3,['瓶','罐']),R('杯罐 · 由矮到高',6,2,['杯','罐'],'asc'),R('早餐杯浅格',4,1,['杯'])],[['soy','oil','vinegar','pepper','chili'],['salt','sugar','salt2','mug','glass'],['tea','tea2','mug2']]),
 L('儿童房','小车积木换大箱','大箱里车辆积木都可放，上层只能放薄件，毛绒按由高到矮整理。',[...toys,dupe(toys,'blocks','blocks2','新积木盒'),dupe(toys,'train','train2','另一辆火车'),dupe(toys,'puzzle','puzzle2','备用拼图盒'),dupe(toys,'bear','bear2','另一只熊')],[R('车辆积木低格',9,1,['车辆','积木']),R('方盒与大车格',6,2,['车辆','积木']),R('毛绒 · 由高到矮',6,3,['毛绒'],'desc')],[['car','train','train2','puzzle','puzzle2','cube'],['truck','blocks','blocks2'],['bunny','bear','bear2','doll']]),
 L('书房','书架文具共用','两边书架都允许文具，限高及高低顺序不同，只有短小件可进浅抽屉。',[...desk,dupe(desk,'book3','book3b','另一本大画册'),dupe(desk,'book1','book1c','小画册'),dupe(desk,'case','case2','备用笔袋'),dupe(desk,'tape','tape2','花纹胶带')],[R('高格 · 由高到矮',5,3,['书','文具'],'desc'),R('低格 · 由矮到高',5,2,['书','文具'],'asc'),R('扁小件抽屉',5,1,['文具'])],[['book2','book3','book3b','pens'],['shortbook','eraser','tape2','book1','book1c'],['case','case2','tape']]),
 L('浴室','全家储物架挑战','洗护、牙具及纺织都有重复件；上架高物由高到矮，中架低物由矮到高，薄件最后一层。',[...bath,dupe(bath,'soap','soap2','另一瓶沐浴露'),dupe(bath,'toothbrush','toothbrush2','备用牙刷杯'),dupe(bath,'wash','wash2','另一支洗面奶'),dupe(bath,'floss','floss2','备用牙线'),dupe(bath,'towel','towel2','第二条毛巾')],[R('高件架 · 由高到矮',5,3,['洗护','牙具'],'desc'),R('低件架 · 由矮到高',6,2,['洗护','牙具'],'asc'),R('纺织浅层',5,1,['纺织'])],[['shampoo','soap','toothbrush','soap2','toothbrush2'],['cream','floss','floss2','wash','wash2','toothpaste'],['towel','handtowel','towel2']])
];
// 21–30: room-specific mixed categories and tight full-width shelves. Exact widths
// are derived from the authored solution only at initialization; gameplay uses normal constraints.
function advanced(room,title,desc,items,specs){
 const rows=specs.map(([name,h,kinds,order,ids])=>R(name,ids.reduce((n,id)=>n+items.find(i=>i.id===id).w,0),h,kinds,order));
 return L(room,title,desc,items,rows,specs.map(spec=>spec[4]));
}
levels.push(
 advanced('厨房','备餐台的三种高度','宽油瓶占双格，高低罐分层；浅排杯罐从矮到高。',[...kitchen,dupe(kitchen,'oil','oil2','备用食用油'),dupe(kitchen,'chili','chili2','备用辣椒粉'),dupe(kitchen,'tea','tea2','另一个茶杯')],[
 ['高瓶宽架',3,['瓶'],null,['oil','vinegar','oil2','soy']],
 ['中层杯罐 · 由高到矮',2,['杯','罐'],'desc',['pepper','chili','chili2','glass','mug']],
 ['浅杯罐 · 由矮到高',2,['杯','罐'],'asc',['salt','sugar','tea','tea2']]
 ]),
 advanced('儿童房','拼图大盒的归属','薄车和小积木混排，中盒必须专给方盒与大车，毛绒由矮到高。',[...toys,dupe(toys,'truck','truck2','另一辆卡车'),dupe(toys,'car','car2','第二辆赛车'),dupe(toys,'cube','cube2','彩色魔方'),dupe(toys,'doll','doll2','另一个布娃娃')],[
 ['薄车积木槽',1,['车辆','积木'],null,['car','train','puzzle','car2','cube','cube2']],
 ['中高混箱',2,['车辆','积木'],null,['truck','truck2','blocks']],
 ['毛绒 · 由矮到高',3,['毛绒'],'asc',['bear','doll','doll2','bunny']]
 ]),
 advanced('浴室','晨晚用品分开','高件全在顶层；中层牙具、洗护错位，毛巾与方盒可混放。',[...bath,dupe(bath,'soap','soap2','第二瓶沐浴露'),dupe(bath,'cream','cream2','备用面霜'),dupe(bath,'floss','floss2','旅行牙线盒'),dupe(bath,'towel','towel2','第二条毛巾')],[
 ['高件共用格',3,['洗护','牙具'],null,['shampoo','soap','toothbrush','soap2']],
 ['中格 · 由高到矮',2,['洗护','牙具'],'desc',['wash','toothpaste','cream','cream2']],
 ['浅层毛巾牙具',1,['纺织','牙具'],null,['floss','floss2','towel','towel2','handtowel']]
 ]),
 advanced('书房','图册与画具的书橱','词典留双格，随身书和文具混放；两层顺序相反，双笔袋进底格。',[...desk,dupe(desk,'book2','book2b','另一部词典'),dupe(desk,'pens','pens2','备用笔筒'),dupe(desk,'case','case2','彩色笔袋'),dupe(desk,'eraser','eraser2','另一盒橡皮')],[
 ['高格 · 由高到矮',3,['书','文具'],'desc',['book2','book3','book2b','pens']],
 ['矮格 · 由矮到高',2,['书','文具'],'asc',['shortbook','eraser','eraser2','book1','pens2']],
 ['笔袋浅槽',1,['文具'],null,['case','case2','tape']]
 ]),
 advanced('玄关','雨具与鞋的分层','高雨靴和书包混格，矮鞋包从高到矮，折伞与钥匙另放。',[...entry,dupe(entry,'boots','boots2','备用雨靴'),dupe(entry,'slip','slip2','第二双拖鞋'),dupe(entry,'handbag','handbag2','另一只手提包'),dupe(entry,'key','key2','门卡小盒')],[
 ['高鞋包架',3,['鞋','包'],null,['boots','boots2','bag']],
 ['鞋包 · 由高到矮',2,['鞋','包'],'desc',['sports','handbag','handbag2','slip','slip2']],
 ['伞钥匙 · 由矮到高',2,['杂物'],'asc',['key','key2','umbrella']]
 ]),
 advanced('卧室','衣柜上中下层','厚衣占深格，上衣裤子浅层共用，配件一行排满。',[...closet,dupe(closet,'sweater','sweater2','另一件毛衣'),dupe(closet,'shirt','shirt2','备用衬衫'),dupe(closet,'scarf','scarf2','另一条围巾')],[
 ['厚衣 · 两格深',2,['上衣','裤子'],null,['jeans','sweater','sweater2']],
 ['薄衣共用槽',1,['上衣','裤子'],null,['tee','shirt','shirt2','pants']],
 ['小件长槽',1,['小件'],null,['hat','socks','scarf','scarf2']]
 ]),
 advanced('玄关','家人归家的小玄关','两只书包先进高格；鞋分深浅，配件与小包按由高到矮错位排。',[...entry,dupe(entry,'bag','bag2','第二只书包'),dupe(entry,'sports','sports2','另一双运动鞋'),dupe(entry,'umbrella','umbrella2','备用折叠伞'),dupe(entry,'key','key2','备用钥匙盒'),dupe(entry,'slip','slip2','客用拖鞋')],[
 ['高包高鞋',3,['鞋','包'],null,['bag','bag2','boots']],
 ['日常鞋格 · 由高到矮',2,['鞋'],'desc',['sports','sports2','slip','slip2']],
 ['小包杂物 · 由高到矮',2,['包','杂物'],'desc',['handbag','umbrella','umbrella2','key','key2']]
 ]),
 advanced('卧室','旅行回家的衣柜','厚裤与薄衣混合层按高度排，另一个浅格只留单层衣物。',[...closet,dupe(closet,'jeans','jeans2','第二条牛仔裤'),dupe(closet,'tee','tee2','换洗短袖'),dupe(closet,'hat','hat2','备用帽子'),dupe(closet,'socks','socks2','另一双袜子'),dupe(closet,'scarf','scarf2','备用围巾')],[
 ['深层衣物 · 由高到矮',2,['上衣','裤子'],'desc',['sweater','jeans','jeans2','tee']],
 ['薄衣架',1,['上衣','裤子'],null,['tee2','shirt','pants']],
 ['配件抽屉',1,['小件'],null,['hat','hat2','socks','socks2','scarf','scarf2']]
 ]),
 advanced('玄关','雨季最后的整顿','雨靴和高包占双层空间，中格混放低包、鞋、折伞，浅格只可拖鞋和钥匙。',[...entry,dupe(entry,'boots','boots2','第二双雨靴'),dupe(entry,'bag','bag2','备用书包'),dupe(entry,'sports','sports2','第二双运动鞋'),dupe(entry,'key','key2','备用钥匙盒'),dupe(entry,'umbrella','umbrella2','备用折叠伞'),dupe(entry,'slip','slip2','另一双拖鞋')],[
 ['高鞋包双层',3,['鞋','包'],null,['boots','boots2','bag','bag2']],
 ['中层 · 由高到矮',2,['鞋','包','杂物'],'desc',['sports','sports2','handbag','umbrella','umbrella2']],
 ['浅格杂物鞋',1,['鞋','杂物'],null,['slip','slip2','key','key2']]
 ]),
 advanced('卧室','四季衣物终极归位','厚衣裤和小件在中层按高低排，薄衣浅层留下正好空位，配件最后收齐。',[...closet,dupe(closet,'sweater','sweater2','厚毛衣'),dupe(closet,'jeans','jeans2','备用牛仔裤'),dupe(closet,'shirt','shirt2','第二件衬衫'),dupe(closet,'socks','socks2','备用袜子'),dupe(closet,'hat','hat2','另一个帽子')],[
 ['中深层 · 由高到矮',2,['上衣','裤子','小件'],'desc',['sweater','sweater2','jeans','jeans2','socks']],
 ['薄衣窄层',1,['上衣','裤子'],null,['tee','shirt','shirt2','pants']],
 ['配件浅层',1,['小件'],null,['hat','hat2','scarf','socks2']]
 ])
);
function create(l){return {positions:{},history:[]};}
function cellOwners(l,s,r){const c=Array(l.rows[r].w).fill(null);for(const [id,p] of Object.entries(s.positions)){if(p.r!==r)continue;const it=l.items.find(i=>i.id===id);for(let k=p.c;k<p.c+it.w;k++)c[k]=id;}return c;}
function reason(l,s,id,r,c){const it=l.items.find(i=>i.id===id),row=l.rows[r];if(!it||!row||!Number.isInteger(c)||c<0||c+it.w>row.w)return '这里宽度不够';if(it.h>row.h)return '这件太高了，试试高架';if(row.kinds.length&&!row.kinds.includes(it.kind))return '这里放 '+row.kinds.join(' / ');let cells=cellOwners(l,s,r);if(cells.slice(c,c+it.w).some(x=>x&&x!==id))return '这个位置已经有东西了';return null;}
function move(l,s,id,r,c){if(!l.items.some(x=>x.id===id))return '没有这件物品';if(r>=0){let f=reason(l,s,id,r,c);if(f)return f;}let old=s.positions[id];if(r<0&&!old||old&&old.r===r&&old.c===c)return null;s.history.push(JSON.parse(JSON.stringify(s.positions)));if(r<0)delete s.positions[id];else s.positions[id]={r,c};return null;}
function undo(s){if(!s.history.length)return false;s.positions=s.history.pop();return true}
function solved(l,s){if(Object.keys(s.positions).length!==l.items.length)return false;for(let r=0;r<l.rows.length;r++){let cells=cellOwners(l,s,r);if(cells.some(c=>!c))return false;let ids=cells.filter((x,i)=>i===0||x!==cells[i-1]);let heights=ids.map(id=>l.items.find(i=>i.id===id).h);if(l.rows[r].order==='asc'&&heights.some((v,i)=>i&&v<heights[i-1]))return false;if(l.rows[r].order==='desc'&&heights.some((v,i)=>i&&v>heights[i-1]))return false;}return true}
function solutionMap(l){let p={};l.solution.forEach((ids,r)=>{let c=0;ids.forEach(id=>{p[id]={r,c};c+=l.items.find(i=>i.id===id).w})});return p}
// Try visible items that can go straight to their final cells before clearing stacks.
function hint(l,s,available){
 if(available){
  const plan=solutionMap(l);
  for(const it of l.items){
   const t=plan[it.id], old=s.positions[it.id];
   if(!available(it.id)||(old&&old.r===t.r&&old.c===t.c)) continue;
   if(!reason(l,s,it.id,t.r,t.c))return {id:it.id,r:t.r,c:t.c};
  }
 }
const target=solutionMap(l);let id=l.items.find(it=>{let p=s.positions[it.id],t=target[it.id];return !p||p.r!==t.r||p.c!==t.c;})?.id;if(!id)return null;let p=target[id],blockers=[...new Set(cellOwners(l,s,p.r).slice(p.c,p.c+l.items.find(i=>i.id===id).w).filter(x=>x&&x!==id))];if(blockers.length)return {id:blockers[0],r:-1,c:0};return {id,r:p.r,c:p.c}}
function orderIssue(l,s){if(Object.keys(s.positions).length!==l.items.length)return null;for(let r=0;r<l.rows.length;r++){if(!l.rows[r].order)continue;let cells=cellOwners(l,s,r),ids=cells.filter((x,i)=>x&&(i===0||x!==cells[i-1]));let heights=ids.map(id=>l.items.find(i=>i.id===id).h);if(heights.some((v,i)=>i&&(l.rows[r].order==='asc'?v<heights[i-1]:v>heights[i-1])))return r;}return null}
function stackOrder(l,idx){let count=l.items.length>10?4:3;let sorted=l.items.slice().sort((a,b)=>((a.id.charCodeAt(0)*13+a.id.length*7+idx*3)%29)-((b.id.charCodeAt(0)*13+b.id.length*7+idx*3)%29));let piles=Array.from({length:count},()=>[]);sorted.forEach((it,k)=>piles[k%count].push(it.id));return piles}
function topOf(pile,s,aside){const ids=pile.filter(id=>!s.positions[id]&&!aside.has(id));return ids[ids.length-1]||null}
function snapSlot(l,s,id,r,relative){let it=l.items.find(i=>i.id===id),row=l.rows[r];if(!it||!row||!Number.isFinite(relative))return {c:0,error:'无可用位置'};let ideal=Math.max(0,Math.min(row.w-it.w,Math.round(relative*row.w-it.w/2)));let f=reason(l,s,id,r,ideal);if(!f)return {c:ideal,error:null};for(const c of [ideal-1,ideal+1])if(!reason(l,s,id,r,c))return{c,error:null};return{c:ideal,error:f}}
return {levels,create,reason,move,undo,solved,cellOwners,solutionMap,hint,orderIssue,stackOrder,topOf,snapSlot};
});

};
factories["./game"]=function(require,module,exports){
'use strict';
const E=require('./engine');
const BGM=require('./native-bgm')(wx,()=>[mode==='compare'?compIdx:mode==='game'?idx:save.done.length,N]);
const api=wx,canvas=api.createCanvas(),ctx=canvas.getContext('2d');
let storageReadFailed=false;const storageWarning='存档暂不可用，本次进度不会保存';
const N=E.levels.length,PAGE=15,KEY='shoushi-home-native-v01';
const rooms=['厨房','儿童房','浴室','书房','玄关','卧室'];
const iconIds=[['soy','salt','mug'],['bear','car','puzzle'],['toothbrush','shampoo','cream'],['book2','pens','case'],['sports','handbag','umbrella'],['tee','socks','jeans']];
const C={bg:'#f0e8d9',card:'#fff9ee',line:'#ac9377',wood:'#977454',shelf:'#ead4b0',floor:'#dfc9a7',ink:'#25392e',muted:'#4b6b56',accent:'#286d51',pale:'#cce3d2',gold:'#d5a044',bad:'#b34435'};
let W,H,DPR,A,hidden=false,mode='home',idx=0,state=null,aside=new Set(),history=[],selected=null,target=null,finished=false,msg='',bad=false,drag=null,trayPage=0,buttons=[],items=[],lockedPiles=[],shelves=[],asideRect=null,pileRect=null,layout=null,compIdx=0,compPage=0,homePage=0,compBack='home',save={version:1,done:[],layouts:{},drafts:{}};
const sprites=new Map();let framePending=false;
const allItems=E.levels.reduce((all,l)=>all.concat(l.items),[]);
const last=a=>a.length?a[a.length-1]:undefined;
function item(id){return E.levels[idx].items.find(x=>x.id===id)}
function stage(){return E.levels[idx]}
function checkedSnapshot(l,i,v){if(!v||typeof v!=='object'||!v.positions||typeof v.positions!=='object'||Array.isArray(v.positions)||!Array.isArray(v.aside))return null;let s=E.create(l),ids=new Set(),allowed=new Set(l.items.map(it=>it.id));for(const [id,pos] of Object.entries(v.positions)){if(!allowed.has(id)||!pos||!Number.isInteger(pos.r)||pos.r<0||!Number.isInteger(pos.c)||E.move(l,s,id,pos.r,pos.c))return null;ids.add(id)}for(const id of v.aside){if(!allowed.has(id)||ids.has(id))return null;ids.add(id)}for(const p of E.stackOrder(l,i)){let touched=false;for(const id of p){if(ids.has(id))touched=true;else if(touched)return null}}if(E.solved(l,s))return null;return {positions:s.positions,aside:v.aside.slice()}}
function checkedDraft(i,v){let ss=checkedSnapshot(E.levels[i],i,v);if(!ss)return null;ss.history=Array.isArray(v.history)?v.history.slice(-64).map(x=>checkedSnapshot(E.levels[i],i,x)).filter(Boolean):[];return ss}
function putDraft(){if(mode!=='game'||finished||!state)return;save.drafts[idx]={...snapshot(),history:history.slice(-64)};writeSave()}
function safeLoad(){
 let v;try{v=api.getStorageSync(KEY)}catch(_){storageReadFailed=true;return}
 try{if(!v||v.version!==1||!Array.isArray(v.done))return;save.done=[...new Set(v.done.filter(i=>Number.isInteger(i)&&i>=0&&i<N))];for(const i of save.done){const p=v.layouts?.[i];if(p&&typeof p==='object'){const l=E.levels[i],s=E.create(l);let ok=true;for(const [id,pos] of Object.entries(p)){if(!pos||!l.items.some(it=>it.id===id)||!Number.isInteger(pos.r)||!Number.isInteger(pos.c)||pos.r<0||pos.r>=l.rows.length||E.move(l,s,id,pos.r,pos.c)){ok=false;break}}if(ok&&E.solved(l,s))save.layouts[i]=s.positions}}for(let i=0;i<N;i++){let d=checkedDraft(i,v.drafts?.[i]);if(d)save.drafts[i]=d}}catch(_){}
}
function writeSave(){if(storageReadFailed)return;try{api.setStorageSync(KEY,JSON.parse(JSON.stringify(save)))}catch(_){}}
function sys(){let s=null;try{if(typeof api.getWindowInfo==='function')s=api.getWindowInfo()}catch(_){}if(!s||typeof s!=='object'){try{if(typeof api.getSystemInfoSync==='function')s=api.getSystemInfoSync()}catch(_){}}if(!s||typeof s!=='object')s={};
 W=Number(s.windowWidth||s.screenWidth)||375;H=Number(s.windowHeight||s.screenHeight)||812;DPR=Math.max(1,Math.min(3,Number(s.pixelRatio)||1));let safe=s.safeArea||{},menu=0;
 try{const m=api.getMenuButtonBoundingClientRect&&api.getMenuButtonBoundingClientRect();if(m&&m.bottom<H/4)menu=m.bottom}catch(_){}
 A={x:Math.max(0,Number(safe.left)||0)+8,y:Math.max(menu,Number(safe.top)||0)+5,w:Math.min(W,Number(safe.right)||W)-Math.max(0,Number(safe.left)||0)-16,bottom:Math.min(H,Number(safe.bottom)||H)-6};
 A.h=Math.max(320,A.bottom-A.y);canvas.width=Math.round(W*DPR);canvas.height=Math.round(H*DPR);if(ctx.setTransform)ctx.setTransform(DPR,0,0,DPR,0,0);else ctx.scale(DPR,DPR);
}
function redrawSoon(){if(framePending||hidden)return;framePending=true;const run=()=>{framePending=false;if(!hidden)render()};if(typeof requestAnimationFrame==='function')requestAnimationFrame(run);else if(canvas.requestAnimationFrame)canvas.requestAnimationFrame(run);else setTimeout(run,16)}
function preload(){if(!api.createImage)return;const ids=new Set(allItems.map(it=>it.sprite||it.id));iconIds.forEach(row=>row.forEach(id=>ids.add(id)));for(const id of ids){try{const decoded=api.getReadyImage?.('assets/'+id+'.png');if(decoded){sprites.set(id,{im:decoded,ready:true});continue;}const im=api.createImage(),s={im,ready:false};sprites.set(id,s);im.onload=()=>{s.ready=true;redrawSoon()};im.onerror=()=>{s.ready=false;redrawSoon()};im.src='assets/'+id+'.png'}catch(_){}}}
function box(x,y,w,h,fill,stroke=null,width=1){if(w<=0||h<=0)return;ctx.fillStyle=fill;ctx.fillRect(x,y,w,h);if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=width;ctx.strokeRect(x+width/2,y+width/2,Math.max(0,w-width),Math.max(0,h-width))}}
function text(s,x,y,w,size=14,col=C.ink,align='left',bold=false){ctx.font=(bold?'bold ':'')+size+'px sans-serif';ctx.textAlign=align;ctx.textBaseline='middle';ctx.fillStyle=col;ctx.fillText(String(s),x,y,Math.max(1,w))}
// Avoid horizontal micro-text from Canvas fillText(maxWidth) on narrow cells.
// Preserve the full model name and selection feedback; abbreviate only its
// redundant qualifier on tight tiles, and append an explicit ellipsis if needed.
function fitText(s,x,y,w,size=14,col=C.ink,align='left',bold=false,min=size,noun=false){
 let v=String(s),px=size;const font=()=>{ctx.font=(bold?'bold ':'')+px+'px sans-serif'};font();
 const width=z=>ctx.measureText(z).width;
 if(width(v)>w&&min<size){px=Math.max(min,Math.floor(size*w/Math.max(1,width(v))*4)/4);font()}
 if(noun&&width(v)>w){const short=v.replace(/^(?:备用|旅行|另一(?:件|个|只|把|盒|条|辆|本|顶|瓶|双|部|支)|第二(?:件|个|只|把|盒|条|辆|本|顶|瓶|双|部|支)|换洗|花纹|彩色|新)/,'');if(short&&short!==v)v=short}
 if(width(v)>w){const more='…';while(v&&width(v+more)>w)v=v.slice(0,-1);v+=more}
 text(v,x,y,w,px,col,align,bold);
}
function navH(){return A.h<450?32:A.h<560?38:44}
function wrap(s,x,y,w,size=12,col=C.muted,max=2){ctx.font=size+'px sans-serif';let t='',ls=[];for(const v of String(s)){if(t&&ctx.measureText(t+v).width>w){ls.push(t);t=v}else t+=v}if(t)ls.push(t);if(ls.length>max){ls=ls.slice(0,max);let v=ls[max-1];while(v&&ctx.measureText(v+'…').width>w)v=v.slice(0,-1);ls[max-1]=v+'…'}ls.forEach((v,i)=>text(v,x,y+i*(size+3),w,size,col));return ls.length;}
function btn(id,label,x,y,w,h,on=true,active=false){box(x,y,w,h,active?C.accent:on?C.card:'#e3e1d8',active?C.accent:C.line,active?2:1);const px=h>=30?Math.min(16,14+(h-30)*.15):h>=24?13:11;fitText(label,x+w/2,y+h/2,w-6,px,active?'#fff':on?C.ink:'#77817a','center',true,h>=40?13:Math.min(12,px));if(on)buttons.push({id,x,y,w,h})}
function inside(p,r){return !!r&&p.x>=r.x&&p.x<r.x+r.w&&p.y>=r.y&&p.y<r.y+r.h}
// Only used when no normal button/available item was hit. Record the rotated
// artwork envelope from the same dimensions as sprite(), not the whole floor.
function lockedAt(p){return lockedPiles.slice().reverse().find(r=>{const dx=p.x-r.cx,dy=p.y-r.cy,c=Math.cos(r.a),v=Math.sin(r.a);return Math.abs(dx*c+dy*v)<=r.hw&&Math.abs(-dx*v+dy*c)<=r.hh;})}

// Saturate and deepen the rendered item palette without touching the original sprite files.
function deepColor(hex){const m=/^#([0-9a-f]{6})$/i.exec(hex||'');if(!m)return '#927a5f';const n=parseInt(m[1],16),rgb=[n>>16,(n>>8)&255,n&255],avg=rgb.reduce((a,b)=>a+b,0)/3;return '#'+rgb.map(v=>Math.max(0,Math.min(255,Math.round((avg+(v-avg)*1.26)*.74))).toString(16).padStart(2,'0')).join('')}
function labelInk(hex){const n=parseInt(hex.slice(1),16),rgb=[n>>16,(n>>8)&255,n&255].map(x=>{x/=255;return x<=.04045?x/12.92:Math.pow((x+.055)/1.055,2.4)});return rgb[0]*.2126+rgb[1]*.7152+rgb[2]*.0722>.179?'#1c2c23':'#fffdfa'}
function sprite(it,r,tilt=0,alpha=1,label=true){if(!it)return;let {x,y,w,h}=r;let s=sprites.get(it.sprite||it.id);ctx.save();ctx.globalAlpha=alpha;ctx.translate(x+w/2,y+h/2);if(tilt)ctx.rotate(tilt*Math.PI/180);let labelh=label?Math.min(14,h*.21):0,ah=Math.max(1,h-labelh),aw=w;
 if(s?.ready){const iw=s.im.width||1,ih=s.im.height||1,scale=Math.min(aw/iw,ah/ih);// On hosts supporting the standard Canvas filter, deepen the real artwork as well.
  // The dark item color tiles below are the deterministic visual fallback.
  if('filter' in ctx){try{ctx.filter='saturate(1.22) brightness(0.91)'}catch(_){}}ctx.drawImage(s.im,-iw*scale/2,-h/2+(ah-ih*scale)/2,iw*scale,ih*scale);if('filter' in ctx){try{ctx.filter='none'}catch(_){}}}else {box(-w*.29,-h/2+3,w*.58,Math.max(3,ah-6),deepColor(it.color),C.line);text(it.name||it.id,0,-h/2+ah/2,w-4,10,C.ink,'center')}
 if(label){box(-w/2,h/2-labelh,w,labelh,'#fff9ed');text(it.name,0,h/2-labelh/2,w-3,Math.min(11,labelh-1),C.ink,'center',true)}ctx.restore();
}
function donePct(){return Math.floor(save.done.length*100/N)}
function navHome(){drag=null;homePage=Math.floor(idx/PAGE);mode='home';render()}
function start(i,fresh=false,cold=false){drag=null;idx=Math.max(0,Math.min(N-1,i));state=E.create(stage());aside=new Set();history=[];selected=null;target=null;trayPage=0;finished=false;bad=false;let d=!fresh&&save.drafts[idx];if(d){state.positions=JSON.parse(JSON.stringify(d.positions));aside=new Set(d.aside);history=JSON.parse(JSON.stringify(d.history));msg='已恢复未完成的整理。'}else{if(!cold){delete save.drafts[idx];writeSave()}msg='先拿每堆最上面一件，放进上方收纳架。'}mode='game';render()}
function pileOrder(){return E.stackOrder(stage(),idx)}
function topFor(id){for(const p of pileOrder())if(p.includes(id))return last(p.filter(id=>!state.positions[id]&&!aside.has(id)))||null;return null}
function available(id){return !!id&&(!!state.positions[id]||aside.has(id)||topFor(id)===id)}
function snapshot(){return {positions:JSON.parse(JSON.stringify(state.positions)),aside:[...aside]}}
function saveHistory(old){if(JSON.stringify(old)!==JSON.stringify(snapshot())){history.push(old);if(history.length>64)history.shift();if(state.history.length>64)state.history.shift()}}
function feedback(s,e=false){msg=s;bad=e}
// The legacy aside set is now simply the unlocked loose items in the ONE source tray.
// Keep it in version-1 saves to preserve old drafts; it is not a second board or scored area.
function trayEntries(){let entries=[];for(const p of pileOrder()){const rem=p.filter(id=>!state.positions[id]&&!aside.has(id)),id=last(rem);if(id)entries.push({id,count:rem.length,loose:false})}for(const id of aside)entries.push({id,count:1,loose:true});return entries}
function reveal(id){const k=trayEntries().findIndex(v=>v.id===id);if(k>=0)trayPage=Math.floor(k/layout.trayCap)}
function choose(id){if(finished)return;if(!available(id)){feedback('先拿这一堆最上面的 '+item(topFor(id))?.name,true);render();return}selected=selected===id?null:id;target=null;feedback(selected?'选中 '+item(id).name+'（宽'+item(id).w+'高'+item(id).h+'），点架子空格或拖动。':'选择上层物件或架中物件。');render()}
function completeCheck(){if(E.solved(stage(),state)){finished=true;save.layouts[idx]=JSON.parse(JSON.stringify(state.positions));if(!save.done.includes(idx))save.done.push(idx);delete save.drafts[idx];writeSave();feedback('地面清空！全部物件整理完成。')}else if(Object.keys(state.positions).length===stage().items.length){let r=E.orderIssue(stage(),state);feedback(r!=null?stage().rows[r].name+' 高低顺序不对，请取出调整。':'尚未完成，请检查摆放规则。',true)}}
function stash(id){if(finished||!available(id)||aside.has(id))return;let old=snapshot(),fromShelf=!!state.positions[id];if(fromShelf)E.move(stage(),state,id,-1,0);aside.add(id);saveHistory(old);selected=null;target=null;feedback(fromShelf?item(id).name+' 已放回物品栏，可以重新摆放。':'已翻出 '+item(id).name+'，下一件也可以取了。');if(fromShelf)reveal(id);else trayPage=0;putDraft();render()}
function place(id,r,c){if(finished||!available(id))return;if(r<0){stash(id);return}let old=snapshot(),f=E.move(stage(),state,id,r,c);if(f){selected=id;target=null;feedback(f,true);render();return}aside.delete(id);saveHistory(old);selected=null;target=null;feedback('咔哒！'+item(id).name+' 收整齐了。');completeCheck();putDraft();render()}
function undo(){if(finished||!history.length)return;let old=history.pop();state.positions=old.positions;state.history=[];aside=new Set(old.aside);selected=null;target=null;feedback('已撤回上一步。');putDraft();render()}
function hint(){if(finished)return;let h=E.hint(stage(),state,available);if(!h)return;if(!available(h.id))h={id:topFor(h.id),r:-1,c:0};if(!h.id)return;selected=h.id;target=h;feedback(h.r<0?'先点「放回 / 翻找」：'+item(h.id).name:'试试 '+item(h.id).name+' → '+stage().rows[h.r].name+' 第'+(h.c+1)+'格');reveal(h.id);render()}
function header(title,caption=''){text(title,A.x,A.y+13,A.w,20,C.ink,'left',true);if(caption)fitText(caption,A.x,A.y+36,A.w-48,12,C.muted,'left',false,11)}
function drawHome(){header('收拾我的家',storageReadFailed?storageWarning:'家庭整理 · 30关候选 V0.3.1-N30-UI-BGM1-C2');text('全屋整洁 '+save.done.length+'/'+N+' 个区域 · '+donePct()+'%',A.x,A.y+56,A.w,13,C.accent,'left',true);box(A.x,A.y+67,A.w,8,'#d7d7c6');box(A.x,A.y+67,A.w*donePct()/100,8,C.accent);
 const cols=5,gridRows=Math.ceil(PAGE/cols),stride=A.h<420?27:32,startH=A.h<450?40:44,pageH=A.h<450?30:34,galleryH=A.h<450?36:40,y0=A.y+83,roomH=Math.min(116,Math.max(27,(A.h-(83+12+6+startH+6+pageH+3+gridRows*stride+galleryH+2))/3)),cw=(A.w-8)/2;
 rooms.forEach((r,i)=>{let x=A.x+(i%2)*(cw+8),y=y0+Math.floor(i/2)*(roomH+4),ls=E.levels.map((l,j)=>l.room===r?j:-1).filter(j=>j>=0),n=ls.filter(j=>save.done.includes(j)).length,clean=n===ls.length;
  box(x,y,cw,roomH,clean?C.pale:C.card,C.line);text(r,x+8,y+11,cw-60,14,C.ink,'left',true);text(n+'/'+ls.length,x+cw-8,y+11,48,12,C.accent,'right',true);
  iconIds[i].forEach((id,k)=>{const it=allItems.find(it=>it.id===id)||{id,name:id},ww=(cw-20)/3,hh=roomH-25;let rr={x:x+10+k*ww,y:y+20,w:ww,h:hh};sprite(it,rr,clean?0:[-16,12,-12][k],1,false)});buttons.push({id:'room:'+i,x,y,w:cw,h:roomH});});
 let y=y0+3*(roomH+4)+6,next=E.levels.findIndex((_,i)=>!save.done.includes(i));btn('start',next<0?'全屋已整齐 · 再整理':'开始整理 · 第'+(next+1)+'关'+(save.drafts[next]?' · 继续':''),A.x,y,A.w,startH,true,true);y+=startH+6;
 const pageW=(A.w-4)/2;for(let pi=0;pi<2;pi++)btn('levelPage:'+pi,(pi*PAGE+1)+'–'+Math.min(N,(pi+1)*PAGE)+'关',A.x+pi*(pageW+4),y,pageW,pageH,true,pi===homePage);y+=pageH+3;const bw=(A.w-(cols-1)*4)/cols;for(let j=0;j<PAGE&&homePage*PAGE+j<N;j++){const i=homePage*PAGE+j;btn('level:'+i,(save.done.includes(i)?'✓':'')+(i+1),A.x+(j%cols)*(bw+4),y+Math.floor(j/cols)*stride,bw,stride-3,true,save.done.includes(i))}y+=gridRows*stride+2;
 btn('gallery',save.done.length?'查看整理前后 · '+save.done.length+'区':'通关后解锁整理前后',A.x,y,A.w,galleryH,save.done.length>0);
}
function gameLayout(){const compact=A.h<560,tight=A.h<450,nh=navH(),head=nh+(tight?47:54),shelfY=A.y+head;
 const l=stage(),ctrlH=44,rowGap=tight?17:20,trayH=tight?110:Math.max(118,Math.min(190,Math.round(A.h*.25))),rackW=A.w,rackX=A.x;
 // The organizing area takes the remaining safe viewport; the tray is a compact shared picker.
 const rackH=Math.max(84,A.bottom-shelfY-ctrlH-trayH-13),rowH=(rackH-l.rows.length*rowGap-5)/l.rows.length;
 const slots=l.rows.map((r,i)=>({r:i,x:rackX+5,y:shelfY+rowGap+i*(rowH+rowGap),w:rackW-10,h:rowH,cell:(rackW-10)/r.w}));
 const cy=shelfY+rackH+5,py=cy+ctrlH+8,ph=Math.max(0,A.bottom-py),trayCols=A.w<340?4:5,trayCap=trayCols*2;
 return {compact,tight,nh,head,rackX,rackW,rackH,shelfY,slots,cy,ctrlH,py,ph,trayCols,trayCap};
}
function drawRack(l,positions,x,y,w,heights,interactive=false){let wrong=interactive?E.orderIssue(l,state):null;
 l.rows.forEach((r,i)=>{let rr=heights[i];text(r.name,x+8,rr.y-10,w-72,12,wrong===i?'#fbe3d8':'#fff8e9','left',true);text(r.h===3?'高物':r.h===2?'中等':'矮物',x+w-7,rr.y-10,65,11,'#f9f1e6','right');box(rr.x,rr.y,rr.w,rr.h,C.shelf,wrong===i?C.bad:C.wood,1);for(let c=0;c<r.w;c++){let xx=rr.x+c*rr.cell;box(xx,rr.y,rr.cell,rr.h,target?.r===i&&target.id===selected&&c>=target.c&&c<target.c+(item(target.id)?.w||1)&&interactive?'#ffe3a4':'#fff6e6',C.line,1)}
 for(const it of l.items){let p=positions[it.id];if(p?.r!==i)continue;let h=Math.min(rr.h-2,Math.max(21,(rr.h-2)*it.h/r.h)),r2={x:rr.x+p.c*rr.cell+1,y:rr.y+rr.h-h,w:rr.cell*it.w-2,h};
 box(r2.x,r2.y,r2.w,r2.h,deepColor(it.color),interactive&&selected===it.id?C.accent:deepColor(it.color),interactive&&selected===it.id?3:1);
 const pad=Math.min(4,r2.w*.08);box(r2.x+pad,r2.y+pad,r2.w-2*pad,Math.max(2,r2.h-2*pad),'#f7e7cf');
 // Keep the label above the wooden lip instead of scaling it down with short items.
 // The original hit rectangle, height rules and snapping geometry remain unchanged.
 const band=Math.min(18,Math.max(interactive?14:11,Math.floor(rr.h*.26))),labelY=rr.y+rr.h-3-band,artH=Math.max(1,labelY-r2.y);
 sprite(it,{...r2,h:artH},0,1,false);box(r2.x,labelY,r2.w,band,deepColor(it.color));
 fitText(it.name,r2.x+r2.w/2,labelY+band/2,r2.w-3,Math.min(13,band-2),labelInk(deepColor(it.color)),'center',true,Math.min(13,band-2),true);if(interactive)items.push({id:it.id,...r2,source:'shelf'})}
 box(rr.x,rr.y+rr.h-3,rr.w,3,C.wood);if(interactive)shelves.push(rr);});
}
function drawPiles(l,r,ps,positions,as,interactive=false){
 const count=ps.length,centers=count===3?[[.25,.30],[.75,.30],[.50,.74]]:[[.25,.30],[.75,.30],[.25,.75],[.75,.75]],offsets=[[-.025,-.05,-35],[.025,-.034,32],[-.02,0,-22],[.012,.035,20],[.005,.055,-13]];
 let iw=Math.min(r.w*.37,124),ih=Math.min(r.h*.42,110);ps.forEach((p,k)=>{let remaining=p.filter(id=>!positions[id]&&!as.has(id));if(!remaining.length)return;let cx=r.x+centers[k][0]*r.w,cy=r.y+centers[k][1]*r.h,top=last(remaining);
 remaining.forEach((id,j)=>{const [dx,dy,tilt]=offsets[j],it=l.items.find(a=>a.id===id);const maxTilt=Math.asin(Math.max(0,Math.min(1,(r.h-ih)/iw,(r.w-iw)/ih)))*180/Math.PI,angle=id===selected?0:Math.sign(tilt)*Math.min(Math.abs(tilt),maxTilt),co=Math.cos(angle*Math.PI/180),si=Math.abs(Math.sin(angle*Math.PI/180)),hw=(iw*co+ih*si)/2,hh=(iw*si+ih*co)/2,mx=Math.max(r.x+hw,Math.min(r.x+r.w-hw,cx+dx*r.w)),my=Math.max(r.y+hh,Math.min(r.y+r.h-hh,cy+dy*r.h)),rr={x:mx-iw/2,y:my-ih/2,w:iw,h:ih};if(interactive&&selected===id)box(rr.x,rr.y,rr.w,rr.h,C.pale,C.accent,2);sprite(it,rr,angle,1,id===top&&(interactive||r.h>95));if(interactive&&id===top)items.push({id,...rr,source:'pile'});else if(interactive){const spr=sprites.get(it.sprite||it.id),iw2=spr?.ready?spr.im.width||1:0,ih2=spr?.ready?spr.im.height||1:0,k2=iw2&&ih2?Math.min(rr.w/iw2,rr.h/ih2):0;lockedPiles.push({id,cx:mx,cy:my,a:angle*Math.PI/180,hw:k2?iw2*k2/2:rr.w*.29,hh:k2?ih2*k2/2:Math.max(3,rr.h-6)/2})}});
 if(interactive){let rr={x:cx-iw*.53,y:Math.max(r.y,cy-ih/2-15),w:iw*1.06,h:17};box(rr.x,rr.y,rr.w,rr.h,'#fff9dc',C.wood);text(remaining.length+'件 · '+l.items.find(it=>it.id===top).name,rr.x+rr.w/2,rr.y+8.5,rr.w-4,11,C.ink,'center',true);items.push({id:top,...rr,source:'pileLabel'});}
 });
}
function drawTray(l,L,n){
 const entries=trayEntries(),pages=Math.max(1,Math.ceil(entries.length/L.trayCap));trayPage=Math.min(Math.max(0,trayPage),pages-1);
 box(A.x,L.py,A.w,L.ph,C.floor,C.wood,1);pileRect={x:A.x,y:L.py,w:A.w,h:L.ph};
 const remain=l.items.length-n,bw=44,ph=L.tight?26:L.compact?32:36,top=pages>1?ph+3:25;
 fitText('待收纳 · '+remain+'件 · '+entries.length+'件可取',A.x+6,L.py+(pages>1?ph/2+1:11),A.w-(pages>1?129:12),12,C.ink,'left',true,11);
 if(pages>1){btn('prevTray','‹',A.x+A.w-122,L.py+1,bw,ph,trayPage>0);fitText((trayPage+1)+'/'+pages,A.x+A.w-61,L.py+ph/2+1,29,12,C.ink,'center',true,11);btn('nextTray','›',A.x+A.w-45,L.py+1,bw,ph,trayPage<pages-1)}
 if(!remain){text('物品栏已清空，检查高低顺序。',A.x+A.w/2,L.py+L.ph*.56,A.w-12,12,C.muted,'center');return}
 const shown=entries.slice(trayPage*L.trayCap,(trayPage+1)*L.trayCap),cols=Math.min(L.trayCols,shown.length),rows=Math.ceil(shown.length/cols),cw=(A.w-10-(cols-1)*3)/cols,ch=(L.ph-top-5-(rows-1)*3)/rows;
 shown.forEach((e,k)=>{
  const it=item(e.id),x=A.x+5+(k%cols)*(cw+3),y=L.py+top+Math.floor(k/cols)*(ch+3),r={x,y,w:cw,h:ch};
  const tint=deepColor(it.color),active=selected===e.id,band=Math.min(18,Math.max(14,ch*.27));
  box(x,y,cw,ch,tint,active?C.accent:tint,active?3:1);
  box(x+2,y+2,cw-4,ch-band-3,active?C.pale:C.card);
  sprite(it,{x:x+3,y:y+3,w:cw-6,h:ch-band-5},0,1,false);
  fitText(it.name,x+cw/2,y+ch-band/2,cw-4,Math.min(13,band-2),labelInk(tint),'center',true,Math.min(13,band-2),true);
  if(e.count>1){box(x+cw-22,y+2,20,14,tint);text('×'+e.count,x+cw-12,y+9,17,10,labelInk(tint),'center',true)}
  if(active)box(x+1,y+1,3,ch-2,C.accent);
  items.push({id:e.id,...r,source:'tray',loose:e.loose,count:e.count});
 });
}
// Keep the moving artwork clear of the actual finger; snap/drop still uses
// the original finger coordinates, never the visual ghost's offset.
function dragPreview(){
 if(mode!=='game'||finished||!drag?.moving||!drag.id||!drag.last)return null;
 const p=drag.last,it=item(drag.id);if(!it)return null;
 const size=Math.min(80,Math.max(62,A.w*.20)),gap=24;
 const above=p.y-gap-size>=A.y,below=p.y+gap+size<=A.bottom;
 // Prefer above. Near the top edge, use below instead; clamp horizontally
 // to the same safe viewport. The vertical gap leaves the landing point clear.
 let gx=Math.max(A.x,Math.min(A.x+A.w-size,p.x-size/2)),gy;
 if(above)gy=p.y-gap-size;else if(below)gy=p.y+gap;else{
  gy=Math.max(A.y,Math.min(A.bottom-size,p.y-size/2));
  const right=p.x+gap+size<=A.x+A.w;
  gx=right?p.x+gap:Math.max(A.x,p.x-gap-size);
 }
 const row=shelves.find(r=>inside(p,r));let snap=null;
 if(row){const q=E.snapSlot(stage(),state,it.id,row.r,(p.x-row.x)/row.w),left=row.x+q.c*row.cell;
  snap={r:row.r,c:q.c,valid:!q.error,error:q.error||null,rect:{x:left,y:row.y,w:it.w*row.cell,h:row.h}};
 }
 return {id:it.id,finger:{...p},ghost:{x:gx,y:gy,w:size,h:size},snap};
}
function drawDragPreview(){
 const v=dragPreview();if(!v)return;
 sprite(item(v.id),v.ghost,0,.88,true);
 // A separate outline on the actual snapped shelf cells remains visible
 // even if the object or hand covers a cell center. Preview is read-only.
 if(v.snap){const r=v.snap.rect,c=v.snap.valid?'#227c52':'#b34435';ctx.save();ctx.strokeStyle='#fffefa';ctx.lineWidth=5;ctx.strokeRect(r.x+3,r.y+3,Math.max(1,r.w-6),Math.max(1,r.h-6));ctx.strokeStyle=c;ctx.lineWidth=3;if(!v.snap.valid&&ctx.setLineDash)ctx.setLineDash([5,3]);ctx.strokeRect(r.x+3,r.y+3,Math.max(1,r.w-6),Math.max(1,r.h-6));ctx.restore();
  const label=v.snap.valid?'松手摆放':'这里放不下',tw=Math.min(r.w-8,v.snap.valid?70:72);if(tw>=35){box(r.x+4,r.y+4,tw,17,c);text(label,r.x+4+tw/2,r.y+12.5,tw-4,10,'#fff','center',true)}
 }
 // The tiny open ring marks the exact finger point, not a second drop target.
 ctx.save();ctx.strokeStyle=v.snap?.valid?'#227c52':'#8b6946';ctx.lineWidth=2;ctx.beginPath();ctx.arc(v.finger.x,v.finger.y,7,0,Math.PI*2);ctx.stroke();ctx.restore();
}
function drawGame(){let l=stage(),L=layout=gameLayout(),n=Object.keys(state.positions).length;btn('home','全屋地图',A.x,A.y,82,L.nh);fitText((idx+1)+'/'+N+'关 · '+l.room,A.x+88,A.y+L.nh/2,A.w-188,13,C.accent,'left',true,12);fitText(n+'/'+l.items.length+'件',A.x+A.w-50,A.y+L.nh/2,49,13,C.accent,'right',true,12);
 fitText(l.title,A.x,A.y+L.nh+(L.tight?9:11),A.w,L.tight?15:17,C.ink,'left',true,15);wrap(storageReadFailed?storageWarning:l.desc,A.x,A.y+L.nh+(L.tight?25:29),A.w,L.tight?11:12,storageReadFailed?C.bad:C.muted,1);wrap(msg,A.x,A.y+L.nh+(L.tight?38:45),A.w,L.tight?11:12,bad?C.bad:C.accent,1);
 box(L.rackX,L.shelfY,L.rackW,L.rackH,C.wood,C.wood);
 drawRack(l,state.positions,L.rackX,L.shelfY,L.rackW,L.slots,true);
 let bw=(A.w-12)/4;
 [selected&&state.positions[selected]?'放回物品栏':'翻找下一件','撤回','提示','重来'].forEach((s,i)=>btn(['stash','undo','hint','restart'][i],s,A.x+i*(bw+4),L.cy,bw,L.ctrlH, i===0?!!selected&&!aside.has(selected)&&!finished:i===1?history.length>0&&!finished:i===2?!finished:true,i===0&&target?.r===-1));
 if(finished){box(A.x,L.py,A.w,L.ph,C.floor,C.wood,1);pileRect={x:A.x,y:L.py,w:A.w,h:L.ph};text('地面清空 ✓ · 已全部收进整理架',A.x+6,L.py+11,A.w-12,12,C.accent,'left',true)}
 if(finished){if(L.ph<186){let yy=L.py+23,bw=(A.w-32)/3,hh=Math.min(44,L.ph-49);box(A.x+8,yy,A.w-16,L.ph-27,C.card,C.line);text('整理完成！',A.x+A.w/2,yy+11,A.w-28,15,C.accent,'center',true);btn('next',idx+1<N?'下一区域':'整洁的家',A.x+12,yy+23,bw,hh,true,true);btn('compare','看前后',A.x+16+bw,yy+23,bw,hh);btn('home','全屋地图',A.x+20+2*bw,yy+23,bw,hh);}else{let yy=L.py+24,hh=Math.min(44,(L.ph-61)/3);box(A.x+10,yy,A.w-20,L.ph-28,C.card,C.line);text('整理完成！',A.x+A.w/2,yy+12,A.w-28,15,C.accent,'center',true);let by=yy+23;btn('next',idx+1<N?'整理下一区域':'查看整洁的家',A.x+20,by,A.w-40,hh,true,true);btn('compare','看整理前后',A.x+20,by+hh+5,A.w-40,hh);btn('home','返回全屋地图',A.x+20,by+(hh+5)*2,A.w-40,hh);}}
 else drawTray(l,L,n);
 drawDragPreview();
}
function showComparison(i,back){if(!save.done.includes(i))return;compIdx=i;compPage=Math.floor(i/PAGE);compBack=back;drag=null;mode='compare';render()}
function drawComparison(){const l=E.levels[compIdx],actual=save.layouts[compIdx],p=actual||E.solutionMap(l);const nh=navH();btn('backCompare','返回',A.x,A.y,66,nh);fitText(l.title,A.x+74,A.y+nh/2,A.w-124,16,C.ink,'left',true,14);fitText(storageReadFailed?storageWarning:actual?'你的实际摆放 · '+l.items.length+'件':'历史记录参考摆法 · '+l.items.length+'件',A.x,A.y+Math.max(42,nh+10),A.w,12,C.muted,'left',false,11);
 let cols=7,bw=(A.w-(cols-1)*3)/cols,pageW=(A.w-4)/2,pageY=A.y+Math.max(54,nh+21),pageH=A.h<450?26:30,listY=pageY+pageH+3,stride=A.h<450?26:30;for(let pi=0;pi<2;pi++)btn('compPage:'+pi,(pi*PAGE+1)+'–'+Math.min(N,(pi+1)*PAGE)+'关',A.x+pi*(pageW+4),pageY,pageW,pageH,true,pi===compPage);let shown=save.done.slice().sort((a,b)=>a-b).filter(i=>Math.floor(i/PAGE)===compPage);shown.forEach((i,k)=>btn('comp:'+i,(i+1)+'',A.x+(k%cols)*(bw+3),listY+Math.floor(k/cols)*stride,bw,stride-2,true,i===compIdx));let y=listY+Math.ceil(shown.length/cols)*stride+4;const afterWant=l.rows.length*(17+Math.max(34,Math.min(105,A.h*.11)))+4;let ph=Math.max(48,Math.min((A.bottom-y-35)*.44,A.bottom-y-41-afterWant));text('整理前 · 同样 '+l.items.length+' 件杂物',A.x,y+8,A.w,13,C.ink,'left',true);box(A.x,y+16,A.w,ph,C.floor,C.wood,1);drawPiles(l,{x:A.x+4,y:y+19,w:A.w-8,h:ph-6},E.stackOrder(l,compIdx),{},new Set(),false);let yy=y+ph+23,rw=A.w,rx=A.x; text('整理后 · 地面清空 ✓',A.x,yy+8,A.w,13,C.accent,'left',true);const gap=17,rackY=yy+18,rackH=A.bottom-rackY,h=(rackH-l.rows.length*gap-4)/l.rows.length;let slots=l.rows.map((r,i)=>({r:i,x:rx+4,y:rackY+gap+i*(h+gap),w:rw-8,h,cell:(rw-8)/r.w}));box(rx,rackY,rw,rackH,C.wood,C.wood,1);drawRack(l,p,rx,rackY,rw,slots,false);
}
function render(){if(hidden)return;BGM.sync();buttons=[];items=[];lockedPiles=[];shelves=[];asideRect=null;pileRect=null;box(0,0,W,H,C.bg);if(mode==='home')drawHome();else if(mode==='game')drawGame();else drawComparison();btn('bgm',BGM.text(),A.x+A.w-44,A.y,44,navH(),true,BGM.enabled())}
function action(id){if(id==='bgm'){BGM.toggle();render();return}else if(id==='start'){let next=E.levels.findIndex((_,i)=>!save.done.includes(i));start(next<0?0:next)}else if(id.startsWith('room:')){let r=rooms[Number(id.slice(5))],ls=E.levels.map((l,i)=>l.room===r?i:-1).filter(i=>i>=0);start(ls.find(i=>!save.done.includes(i))??ls[0])}else if(id.startsWith('levelPage:')){homePage=Number(id.slice(10));render()}else if(id.startsWith('compPage:')){compPage=Number(id.slice(9));render()}else if(id.startsWith('level:'))start(Number(id.slice(6)));else if(id==='home')navHome();else if(id==='stash')stash(selected);else if(id==='undo')undo();else if(id==='hint')hint();else if(id==='restart')start(idx,true);else if(id==='prevTray'){trayPage--;render()}else if(id==='nextTray'){trayPage++;render()}else if(id==='next'){idx+1<N?start(idx+1):navHome()}else if(id==='gallery')showComparison(last(save.done),'home');else if(id==='compare')showComparison(idx,'game');else if(id.startsWith('comp:'))showComparison(Number(id.slice(5)),compBack);else if(id==='backCompare'){mode=compBack;render()}}
const xy=t=>({x:Number(t.clientX??t.pageX??t.x),y:Number(t.clientY??t.pageY??t.y)}),ident=t=>t.identifier??0;
const ownerIn=(list,id)=>Array.isArray(list)&&list.some(t=>t&&ident(t)===id),ownerGone=(e,id)=>!!(e&&Array.isArray(e.touches)&&!ownerIn(e.touches,id));
function onStart(e){if(hidden)return;let ts=e.touches||[];if(drag&&ownerGone(e,drag.tid))cancel();if(drag||ts.length!==1){if(ts.length!==1)cancel();return;}let t=ts[0],p=xy(t);if(!Number.isFinite(p.x+p.y))return;let b=buttons.slice().reverse().find(r=>inside(p,r)),s=mode==='game'&&!finished?items.slice().reverse().find(r=>inside(p,r)):null;if(b?.id!=='bgm')BGM.touch();const lock=mode==='game'&&!finished&&!b&&!s?lockedAt(p):null;drag={tid:ident(t),start:p,last:p,id:b?null:s?.id||null,button:b?.id||null,locked:lock?.id||null,moving:false};}
function cancel(){drag=null;render()}
function onMove(e){if(!drag||hidden)return;let ts=e.touches||[];if(ts.length!==1){cancel();return}let t=ts[0];if(ident(t)!==drag.tid){cancel();return}let p=xy(t);if(!Number.isFinite(p.x+p.y)){cancel();return}if(Math.hypot(p.x-drag.start.x,p.y-drag.start.y)>7)drag.moving=true;drag.last=p;if(drag.moving&&drag.id){render()}}
function onEnd(e){if(!drag||hidden)return;let list=e.changedTouches||[],t=list.find(t=>ident(t)===drag.tid);if(!t){if(ownerGone(e,drag.tid)||!(e.touches||[]).length)cancel();return}let d=drag,p=xy(t);d.moving=d.moving||Math.hypot(p.x-d.start.x,p.y-d.start.y)>7;drag=null;if((e.touches||[]).length>0){render();return}if(!Number.isFinite(p.x+p.y)){render();return}
 if(d.locked&&mode==='game'&&!finished&&!available(d.locked)){const top=item(topFor(d.locked)),lower=item(d.locked);if(top&&lower){feedback('先拿这一堆最上面的 '+top.name+'，再拿 '+lower.name+'。');render();return}}
 if(d.moving&&d.id&&mode==='game'&&!finished){let r=shelves.find(s=>inside(p,s));if(r){let q=E.snapSlot(stage(),state,d.id,r.r,(p.x-r.x)/r.w);if(q.error){selected=d.id;feedback(q.error,true);render()}else place(d.id,r.r,q.c)}else if(inside(p,pileRect))stash(d.id);else{feedback('请放在架子空格，或放回物品栏。',true);render()}return}
 if(d.moving){render();return}if(d.button){let b=buttons.find(r=>r.id===d.button&&inside(p,r));if(b)action(b.id);return}
 if(mode!=='game'||finished)return;let row=shelves.find(r=>inside(p,r));const tappedCell=row&&Math.floor((p.x-row.x)/row.cell);if(row&&target?.id===selected&&row.r===target.r&&tappedCell>=target.c&&tappedCell<target.c+(item(selected)?.w||1)){place(selected,row.r,target.c);return}if(d.id){choose(d.id);return}if(row&&selected){place(selected,row.r,tappedCell);return}
}
safeLoad();sys();preload();
// C-plan cold start: go straight to a real board, not the level-number menu.
// Prefer a surviving unfinished draft; never delete or write any draft merely
// because the game opened. Completed homes retain the existing map/compare.
const firstUnfinished=E.levels.findIndex((_,i)=>!save.done.includes(i)),
 resumed=E.levels.findIndex((_,i)=>!save.done.includes(i)&&!!save.drafts[i]);
if(firstUnfinished>=0)start(resumed>=0?resumed:firstUnfinished,false,true);else render();
api.onTouchStart?.(onStart);api.onTouchMove?.(onMove);api.onTouchEnd?.(onEnd);api.onTouchCancel?.(cancel);api.onHide?.(()=>{BGM.hide();drag=null;putDraft();hidden=true});api.onShow?.(()=>{hidden=false;BGM.show();drag=null;sys();render()});api.onWindowResize?.(()=>{drag=null;sys();render()});
if(typeof module==='object')module.exports={inspect:()=>({mode,idx,positions:state?.positions||{},aside:[...aside],selected,finished,done:[...save.done],target,buttons:buttons.map(x=>({...x})),items:items.map(x=>({...x})),shelves:shelves.map(x=>({...x})),asideRect,pileRect,layout,area:A,msg,trayPage,visibleTray:mode==='game'&&!finished?trayEntries():[],hidden,drag:!!drag,storageReadFailed,assets:sprites.size,key:KEY,comparison:compIdx,dragPreview:dragPreview()})};

};
factories["./native-bgm"]=function(require,module,exports){
'use strict';
// Platform adapter for wx/tt local MP3 playback. No network, payment, ads or gameplay mutation.
module.exports=function makeBGM(api,getStage,key='xy-bgm-v1'){
 let enabled=true,unlocked=false,hidden=false,audio=null,phase=-1,failed=false;
 try{enabled=api.getStorageSync(key)!==0}catch{}
 function release(){if(audio){try{audio.stop()}catch{}try{audio.destroy()}catch{}audio=null}}
 function target(){try{let x=getStage();if(Array.isArray(x))x=3*Math.max(0,Number(x[0])||0)/Math.max(1,Number(x[1])||1);return Math.min(2,Math.max(0,Math.floor(Number(x)||0)))}catch{return 0}}
 function sync(retry=false){
  if(hidden||!enabled||!unlocked||typeof api.createInnerAudioContext!=='function')return;
  let n=target();if(audio&&phase===n)return;if(failed&&!retry&&phase===n)return;
  release();phase=n;failed=false;
  try{let player=api.createInnerAudioContext();audio=player;player.src='bgm/'+n+'.mp3';player.loop=true;player.volume=.34;player.onError?.(()=>{if(audio===player){failed=true;release()}});player.play()}
  catch{failed=true;release()}
 }
 function touch(){unlocked=true;sync(true)}
 function toggle(){enabled=!enabled;try{api.setStorageSync(key,enabled?1:0)}catch{}if(!enabled)release();else touch();return enabled}
 function hide(){hidden=true;release()}
 function show(){hidden=false;sync(true)}
 return{touch,sync,toggle,hide,show,enabled:()=>enabled,text:()=>enabled?'♪':'静',inspect:()=>({enabled,unlocked,hidden,phase,active:!!audio,failed})}
};

};
function load(id){id=id.replace(/\.js$/,'');if(cache[id])return cache[id].exports;if(!factories[id])throw Error('Unknown local module '+id);const m={exports:{}};cache[id]=m;factories[id](load,m,m.exports);return m.exports;}
window.__h5StartWhenArtworkReady(()=>{load('./game');});
})();
