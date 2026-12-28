;(()=>{
'use strict'
const models=AT.models=[],challenges=AT.challenges=[]
// Regional teaching cases. Each header starts with a signed year.
// Type of economy + eight scenario parameters. Tasks: stress, target, title.
const cases=`
-1900|埃及中王国|Middle Kingdom Egypt|a86567353
f a 低洪水后的灌溉 Water fields after a low flood
p n 修复谷仓运输网 Reconnect granaries after damage
t w 平衡王室征收与口粮 Balance royal levies and rations
-500|雅典|Athens|m44855567
b d 争取谷物船通行 Negotiate passage for grain ships
c i 缓和债务分化 Reduce divisions over debt
u w 为港区工匠筹粮 Provision harbour artisans
-120|西汉|Western Han|a77678565
t g 改善盐税征收 Improve salt tax administration
f s 安置关中灾民 Resettle Guanzhong flood victims
b x 联络西域商队 Reopen links to western caravans
110|罗马帝国|Roman Empire|m67778577
p n 加固台伯河转运点 Strengthen Tiber transhipment
u a 减轻粮食供应压力 Ease food supply pressure
c w 保障贫民配给 Protect poor households’ rations
260|玛雅低地|Maya lowlands|a65356443
f n 建设雨季蓄水池 Build reservoirs for wet seasons
u w 保障新聚落饮水 Supply water to new settlements
b t 恢复黑曜石交换 Restore obsidian exchange
410|笈多时期恒河流域|Gupta Ganges basin|a85656454
c e 维持学术赞助 Maintain scholarly patronage
t g 清查土地授予 Clarify grants of land
f a 保障季风失常时的耕作 Secure cultivation through erratic rains
760|唐代江南|Tang Jiangnan|a86756566
u s 接纳北方移民 Receive migrants from the north
p t 重开漕运 Resume canal shipments
t i 分担地方税负 Share local tax burdens
820|阿拔斯巴格达|Abbasid Baghdad|m56867578
b x 恢复译者往来 Restore contacts among translators
t e 筹措抄本经费 Finance manuscript copying
u n 保护运河水源 Protect canal water supplies
980|太平洋岛屿社会|Pacific island communities|v55635437
r a 保护芋田土壤 Preserve soil in taro gardens
p t 补造损毁的航海独木舟 Replace lost voyaging canoes
b d 重建岛际互助 Renew mutual aid across islands
1080|北宋开封|Northern Song Kaifeng|m76868686
c i 改善小农借贷 Broaden smallholder credit
u n 疏通汴河淤段 Dredge silt from the Bian
t w 控制新法执行成本 Contain costs of implementing reforms
1160|吴哥|Angkor|a87368473
p n 修复溢洪口 Repair damaged spillways
r a 减轻上游侵蚀 Reduce erosion upstream
f s 调解村落用水 Mediate village water access
1250|蒙古草原|Mongol steppe|v47356445
r w 缓解冬牧场压力 Relieve winter pasture pressure
t g 协调驿马征调 Coordinate relay remount levies
b d 斡旋商旅通行 Mediate transit for travelling merchants
1320|马里帝国|Empire of Mali|m67567456
b t 恢复盐队通路 Restore salt caravan routes
t e 筹集学校捐助 Raise endowments for learning
r n 维护商道水井 Maintain caravan wells
1370|斯瓦希里海岸|Swahili coast|m54846467
p n 修复珊瑚石码头 Repair coral quays
b d 协商季风停泊权 Negotiate seasonal anchorage
u x 接待季节性侨商 Welcome seasonal merchant communities
1430|佛罗伦萨|Florence|m44867768
c i 扩大染工议价权 Improve dyers’ bargaining position
t e 为学徒寻找资助 Secure support for apprentices
b y 应对羊毛信贷冻结 Respond to a wool credit freeze
1470|印加安第斯|Inca Andes|v68478473
p t 接通断裂的山路 Reconnect broken mountain roads
f w 调配高地冻灾储粮 Share stores after upland frost
c s 协调轮役安排 Reconcile rotating labour obligations
1490|墨西哥盆地|Basin of Mexico|a75467464
p n 修复堤道缺口 Repair a causeway breach
t i 调整贡赋分摊 Revise tribute allocation
u a 保障湖畔菜园 Secure lakeside gardens
1520|葡萄牙里斯本|Portuguese Lisbon|m45968578
t y 分散香料市场风险 Diversify spice market risks
p n 重建设施应对船坞火灾 Rebuild after a dockyard fire
b d 协商港口补给 Negotiate port provisions
1580|莫卧儿北印度|Mughal North India|a78678565
t g 改进丈量登记 Improve survey registers
f w 旱季延缓征收 Defer collections in drought
c x 缓和宫廷派系隔阂 Bridge divisions among court factions
1650|德川日本|Tokugawa Japan|m66667575
u s 协调城镇行会 Coordinate town guilds
b t 维持沿海大米市场 Sustain coastal rice markets
p w 重安火灾后家庭 Rehouse households after fire
1780|英国中部|English Midlands|i58768675
r k 提高蒸汽动力效率 Improve steam efficiency
u w 应对工厂住房拥挤 Tackle crowding in mill housing
1805|海地|Haiti|a67448433
b d 打破贸易孤立 Reduce commercial isolation
c i 协调种植园与家庭土地 Balance estate and household land
1845|爱尔兰|Ireland|a54548453
f w 组织地方救济 Organise local famine relief
t a 筹措替代作物 Fund alternative crops
1867|埃及赫迪夫领|Khedival Egypt|a75758464
t g 整顿外债账目 Reconcile foreign debt accounts
b y 缓解棉价冲击 Cushion cotton price shocks
1890|明治日本|Meiji Japan|i65867576
b k 以在地培训应对进口受阻 Train locally as imports falter
c w 改善纺织工人生活 Improve textile workers’ lives
1910|南非矿区|South African mines|i49349453
c i 争取平等居住权 Pursue equal housing rights
u w 改善矿区卫生 Improve mining district sanitation
1929|美国|United States|i88867687
t y 恢复地方信贷 Restore local lending
r a 保护尘暴区耕地 Protect Dust Bowl farmland
1947|印度|India|a76658554
u n 修建临时安置设施 Build resettlement facilities
b d 重谈跨境交通 Renegotiate cross-border transport
1957|加纳|Ghana|m78556555
b y 降低可可出口依赖 Limit cocoa export dependence
r n 发展替代电力 Develop alternative power supplies
1973|日本|Japan|s43968798
r k 改造高耗能设备 Retrofit energy-intensive machinery
b d 协调能源供应协议 Coordinate energy supply agreements
`
let m
for(const line of cases.trim().split('\n')){
 if(line.includes('|')){
   const [yr,cn,en,v]=line.split('|')
   m={id:'m'+(models.length+1),year:+yr,title:[cn,en],regime:v[0],params:v.slice(1).split('').map(Number)}
   models.push(m)
 }else{
   const [shock,target,cn,...en]=line.split(' ')
   challenges.push({id:'d'+(challenges.length+1),model:m.id,shock,target,title:[cn,en.join(' ')]})
 }
}

// Regional mechanisms supplement the shared equations. Each explanation
// describes a teaching hypothesis, not a measured historical coefficient.
const response=[
 ['水渠养护缓冲低洪水','Canal upkeep buffers flood failure',(z,u,q)=>({a:(z.n-40)*.035+q('f')*u.n*.65})],
 ['海运互信缓解缺粮','Trusted shippers reduce shortages',(z,u,q)=>({w:Math.min(z.d,z.t)*.034-1.5,a:u.d*z.t*.04})],
 ['盐税专营增加税入但加重负担','Salt monopoly raises receipts at a social cost',(z,u,q)=>({v:u.g*z.t*.05,i:-u.g*(1-u.w)*1.7})],
 ['港口瓶颈削弱城市供粮','Port bottlenecks constrain provisioning',(z,u,q)=>({w:Math.min(0,z.n-z.u)*.18-q('p')*.3,a:u.n*z.t*.03})],
 ['蓄水技术降低旱损','Water storage moderates drought',(z,u,q)=>({a:q('f')*z.k*z.n/6500,r:(z.n-z.u)*.035})],
 ['土地授予分散税源并支持学术','Grants disperse revenue and support scholarship',(z,u,q)=>({v:-z.a*(1-u.g)*.035,e:z.a*(1-u.g)*.033})],
 ['水路受损降低财政转运能力','Canal damage reduces fiscal transfers',(z,u,q)=>({v:(z.n-54)*.1-q('p')*.65,t:(u.n+u.a)*.65})],
 ['翻译链接交流、教育与工艺','Translation links exchange, study and technique',(z,u,q)=>({k:Math.max(0,z.x+z.e-90)*.021,e:u.d*z.x*.02})],
 ['岛际互助受舟运条件制约','Voyaging capacity limits inter-island support',(z,u,q)=>({h:(z.n-40)*.04,d:u.n*z.h*.04,r:-q('p')*.5})],
 ['信贷准入影响农业与阶层','Credit access affects farming and equity',(z,u,q)=>({a:u.i*z.g*.04,i:(u.g-u.t)*(z.g-30)*.04})],
 ['大水网消耗维护资源并保护稻田','Waterworks use maintenance resources and protect rice',(z,u,q)=>({r:-Math.max(0,z.n-44)*.09,a:Math.min(z.n,z.r)*.055-2})],
 ['驿传征用挤压牧场','Relay requisitions pressure pasture',(z,u,q)=>({r:-z.t*.055*(1-u.r),t:u.g*z.n*.04,w:Math.min(0,z.r-z.p)*.04})],
 ['盐金贸易依赖沿途补给','Gold and salt routes depend on provisioning',(z,u,q)=>({t:(z.r-50)*.05-q('b')*.28,v:u.n*z.t*.035})],
 ['季风港口把外交联系转为交流','Port diplomacy feeds cultural exchange',(z,u,q)=>({x:u.d*z.t*.045,t:(Math.min(z.n,z.d)-48)*.05})],
 ['信贷短缺影响手工业赞助','Credit shortages affect artisan patronage',(z,u,q)=>({e:(z.y-50)*.06-q('b')*.32,y:u.e*z.k*.035})],
 ['劳役维持山路，也压缩家庭劳力','Labour dues sustain roads but burden households',(z,u,q)=>({n:u.g*z.g*.04,w:-u.g*(1-u.i)*2.3,a:u.n*z.r*.03})],
 ['堤道缺口影响湖区农田','Causeway breaches disrupt lake gardens',(z,u,q)=>({a:-q('p')*.75+(z.n-50)*.035,w:u.a*z.n*.035})],
 ['远航盈利取决于港口和互信','Long voyages depend on ports and trust',(z,u,q)=>({y:(Math.min(z.n,z.d)-55)*.07-q('b')*.52,v:u.t*z.d*.03})],
 ['丈量地税取决于行政能力','Survey assessments depend on administration',(z,u,q)=>({v:u.g*z.g*.055-q('f')*.7,s:-Math.max(0,55-z.g)*.05})],
 ['沿海稻米运输缓和城市压力','Coastal rice routes cushion urban pressure',(z,u,q)=>({w:(Math.min(z.t,z.a)-z.u)*.055,s:u.t*z.a*.025})],
 ['煤运放大机械化，也加速消耗','Coal transport magnifies output and depletion',(z,u,q)=>({y:Math.min(z.r,z.n,z.k)*.06-1.6,r:-z.k*.04*(1-u.r)})],
 ['小农自主改善粮食并改变出口','Smallholder autonomy shifts food and exports',(z,u,q)=>({a:u.i*z.j*.07,t:-1.4*u.i*(1-u.d),w:(z.i-40)*.04})],
 ['救济可达性制约歉收后的福祉','Relief access moderates crop losses',(z,u,q)=>({w:-q('f')*(1-u.w*z.n/65)*.66,i:u.w*(z.g/45)})],
 ['棉价影响债务与税源','Cotton prices transmit stress to public debt',(z,u,q)=>({v:-q('b')*1.3+(z.t-52)*.08,g:u.d*z.x*.04})],
 ['学校通过技术吸收促进工艺','Schools support adaptation of imported techniques',(z,u,q)=>({k:u.e*Math.min(z.x,z.t)*.052,y:(z.k-45)*.045})],
 ['矿业收入与居住排斥并存','Mine revenues coexist with housing exclusion',(z,u,q)=>({y:(z.r-52)*.06,i:-1.1*(1-u.i),w:-Math.max(0,z.u-z.i)*.1})],
 ['金融紧缩加剧就业与需求冲击','Tight credit amplifies employment and demand shocks',(z,u,q)=>({y:-q('t')*.58+u.n*z.g*.04,w:Math.min(0,z.y-54)*.06})],
 ['安置服务承受人口迁移压力','Resettlement services face displacement pressure',(z,u,q)=>({n:-q('u')*.88,s:Math.min(0,z.n-z.u)*.095+u.w*z.i*.04})],
 ['单一作物市场波动影响电力投资','Export volatility affects power investment',(z,u,q)=>({v:-q('b')*.76,n:u.r*z.g*.04,y:(z.t-46)*.06})],
 ['能效改善缓和进口能源冲击','Energy efficiency moderates import shocks',(z,u,q)=>({r:(z.k-38)*.05+u.k*q('r')*.6,y:-q('r')*(1-z.k/100)})]
]
models.forEach((m,i)=>m.mechanism=response[i].slice(0,2))
// Each voluntary programme links two actions to locally specific
// benefits and opportunity costs. Other routes to the goal remain open.
const packages=`
an a4r-3 疏渠引水 Clear irrigation channels
gn n4v-3 征工修仓 Mobilise granary repairs
aw w4a-2 以粮代役 Offer rations for service
dt d4v-2 谷船停泊保证 Guarantee berths for grain ships
ig i4v-4 调解欠款 Arbitrate arrears
nw w5n-2 开放码头仓库 Open dock stores
gn g4t-2 设盐运稽核 Audit salt shipments
aw s5a-2 开垦安置 Settle farming households
ed x5v-2 派译者随行 Send caravan interpreters
nr n4r-2 加筑河岸 Reinforce riverbanks
at a5y-2 采购外省粮 Purchase provincial grain
gi w5v-3 调整配给名册 Amend ration rolls
nk n5r-4 修筑蓄水平台 Build catchment terraces
rw w5r-3 共用井水 Share well access
td t5h-2 商定石料互换 Negotiate stone exchanges
et e4y-2 资助游学 Sponsor itinerant scholars
ig g5s-2 重订授田边界 Review grant boundaries
ak a5r-3 试种耐旱作物 Trial drought-resistant crops
in s5n-2 开放市镇居所 Open town housing
nt t5r-2 联运粮船 Link grain barges
gi i4g-2 分级减免 Grant graduated rebates
et x4v-3 开放书市 Open a manuscript market
eg e5v-3 设抄写津贴 Stipend copyists
nr n5t-2 分渠供水 Divide canal supplies
ra a4t-2 轮歇耕地 Rotate fallows
kn t5r-4 协作造舟 Pool boatbuilding skills
dw d5a-3 互赠口粮 Exchange provisions
it i4v-2 互保借贷 Guarantee group loans
nr n4a-2 组织清淤 Organise dredging
gw w4g-2 减少征收环节 Simplify collections
nk n5v-4 改造导流渠 Reroute spillways
ar a5r-2 建立护坡林 Plant hillside buffers
iw s5y-2 轮流取水 Rotate water access
rw w4t-2 保留越冬地 Reserve winter grounds
gn g4r-2 共管驿马 Pool relay horses
dt d4v-3 互认通行文书 Recognise travel documents
nt t5v-3 共修商站 Maintain caravan stops
eg e4y-2 筹设公益基金 Endow schools
nr n5v-3 约定轮值护井 Rotate well stewardship
kn n5r-3 共建防浪设施 Cooperate on breakwaters
dt d5y-2 协商港务费 Negotiate harbour dues
et x5n-2 设多语商馆 Open multilingual lodges
it i5y-2 羊毛行会协商 Bargain with wool guilds
ek e5v-2 建工坊学徒席 Create workshop apprenticeships
gt y5i-2 共同担保汇票 Guarantee bills of exchange
nt t5r-3 重建绳桥 Reweave suspension bridges
nw w4a-3 转运储粮 Move stored grain
ig s5n-2 减少轮役时间 Shorten labour rotations
nr n5r-3 修筑堤防 Shore up dikes
ig i5a-2 调换实物贡单 Revise tribute in kind
an a5v-2 修整湖田水道 Restore garden channels
dt y5v-3 分担海运风险 Pool voyage risk
nk n5r-5 改建船厂 Refit shipyards
dw d5t-2 互供淡水 Exchange freshwater access
ge g5v-2 培训测量员 Train surveyors
iw w5v-3 推迟土地税 Defer land revenue
ed x5g-2 组织宫廷辩论 Host court debates
it s5y-2 分配行商摊位 Allocate vendor pitches
nt t5a-3 组织海运米市 Coordinate coastal rice sales
nw w5v-3 重建街坊 Rehouse neighbourhoods
kr k5y-3 改造锅炉 Retrofit boilers
in w5v-2 共建工人住房 Build workers’ housing
dt d5i-2 争取出口承认 Secure export recognition
ia i5t-3 扶助小农 Support family plots
nw w5a-2 组织赈济厨房 Organise soup kitchens
ak a5v-2 设立种子库 Maintain seed stores
gd g5s-2 重议还款期 Renegotiate maturities
kt y5r-2 试办本地加工 Trial local processing
ek k5t-2 设技术讲习所 Open technical institutes
iw w5y-3 协商工时 Negotiate working hours
in i5g-2 改革居住许可 Reform residence permits
rw w5v-3 共享净水设施 Share sanitation facilities
gt y5v-3 担保社区存款 Insure local deposits
ar a5y-3 设立防风林 Plant shelterbelts
nw n5r-2 营建安置区 Build resettlement sites
dt d5v-2 协作通车 Restore rail connections
kt y5v-2 设农产加工厂 Process crops locally
nr n5y-3 推动分散供电 Decentralise electricity supply
kr k5v-3 实施余热回收 Recover waste heat
dt d5r-2 签订互供安排 Negotiate reciprocal supply
`.trim().split('\n')
challenges.forEach((d,i)=>{
 const [pair,formula,zh,...en]=packages[i].split(' ')
 d.plan={pair:pair.split(''),title:[zh,en.join(' ')],delta:Object.fromEntries(formula.match(/[a-z]-?\d+/g).map(s=>[s[0],+s.slice(1)]))}
})
const stats={
 w:['民众福祉','Welfare'],s:['社会稳定','Stability'],y:['社会财富','Wealth'],v:['可用财力','Treasury'],
 p:['人口','Population'],a:['农业供给','Agriculture'],r:['可用资源','Resources'],t:['贸易','Trade'],
 k:['生产技术','Technology'],e:['教育','Education'],n:['基础设施','Infrastructure'],i:['阶层平等','Class equity'],
 j:['制度开放','Civic voice'],g:['行政能力','Administration'],x:['文化交流','Exchange'],d:['外交互信','Diplomacy'],
 u:['城市化','Urbanisation'],h:['邻区供给','Nearby supply'],l:['远区供给','Distant supply'],q:['远路通达','Route access']
}
const shockNames={
 o:['无外来冲击','No external shock'],f:['歉收 → 粮食减少','Crop loss → less food'],b:['市场中断 → 贸易与互信受损','Market disruption → trade and trust fall'],
 c:['权利冲突 → 阶层分化','Rights dispute → greater inequality'],t:['财政危机 → 财力缩减','Fiscal crisis → lower revenue'],
 u:['迁入高峰 → 城市承压','Influx → urban pressure'],r:['资源紧张 → 原料减少','Scarcity → less raw material'],p:['设施受损 → 运输中断','Damage → transport disruption']
}
const roles={a:['农业管理者','Agrarian official'],w:['社会组织者','Community organiser'],d:['外交人员','Envoy'],x:['文化使者','Cultural envoy'],s:['地方管理者','Local administrator'],i:['制度改革者','Reformer'],n:['工程管理者','Works administrator'],e:['教育改革者','Education reformer'],g:['财政管理者','Fiscal officer'],y:['商人','Merchant'],t:['商人','Merchant'],k:['工艺改革者','Technical reformer']}
const policies={
 a:['农业投入','Farm support'],t:['开放贸易','Open trade'],n:['交通建设','Transport'],e:['支持教育','Education'],i:['制度改革','Reform'],
 d:['外交协商','Diplomacy'],w:['公共救济','Public relief'],g:['财政整顿','Revenue reform'],r:['保护资源','Conservation'],k:['改进工艺','Innovation']
}
const effects={
 a:['增加产出，消耗资源','More food at a resource cost'],t:['增加贸易和收入，加剧分化','Trade and income up, equity down'],
 n:['改善往来，占用原料','Access improves, supplies fall'],e:['人才积累，促进技术扩散','Skills feed technical diffusion'],
 i:['扩大参与，短期有摩擦','More voice, initial friction'],d:['增强信任与交流','Trust and exchange rise'],w:['改善生活，增加财政负担','Better welfare costs revenue'],
 g:['提升税收和行政能力','Improve collection and administration'],r:['保育储备，放缓增长','Replenish reserves at a growth cost'],k:['提升生产技术，占用原料','Raise technology, use raw materials']
}
const regimes={
 a:['农耕与地租','Agriculture and rents'],v:['跨地带互助','Ecological exchange'],m:['市场与航路','Merchant networks'],i:['工业生产','Industrial production'],s:['现代服务与工业','Modern services and industry']
}
const partnerNames=[['限制外销','Limits exports'],['维持交换','Maintains exchange'],['主动拓市','Expands markets']]
const metrics=[['稳定','Stability'],['经济','Economy'],['资源','Resources'],['福祉','Welfare'],['时代适配','Feasibility'],['长期韧性','Resilience']]
const keys=Object.keys(policies)
const clip=(n,max=100)=>Math.min(max,Math.max(0,n))
const rnd=n=>Math.round(n*10)/10
function setup(model,task){
 const [soil,min,route,admin,div,learn,net,links]=model.params
 const target=task?.target||'w'
 return {id:model.id,task:task?.id||'',label:'',horizon:task?8:25,shock:task?.shock||'o',onset:1,force:task?7:4,
 target,gain:6,quota:admin>=7?3:2,allowed:keys.slice(),weights:[1,1,1,1,1,1],
 initial:{p:50,a:15+soil*6,r:18+min*7,t:6*route+10,k:15+learn*5,e:10+learn*6,n:8+net*7,i:90-div*7,j:74-div*5,
 g:10+admin*7,x:10+links*6,d:35+links*3,u:15+net*4,h:30+route*3,l:32+links*4,q:10+net*3+links*3,y:rnd(20+(route+soil)*2.6),s:64,w:58,v:28+admin*3}}
}
function limits(c,z){
 return Math.max(0,Math.min(c.quota,1+Math.floor(z.g/30),Math.floor(z.v/6),1+Math.floor(z.r/12)))
}
function advice(c,z){
 const need={a:59-z.a+.45*(z.p-50),t:56-z.t,n:54-z.n,e:52-z.e,i:53-z.i,d:54-z.d,w:64-z.w,g:55-z.g+Math.max(0,30-z.v),r:48-z.r,k:47-z.k}
 const bonus={x:'d',s:'w',y:'t',v:'g',u:'n',p:'w',j:'i',h:'d',l:'t',q:'n'}[c.target]||c.target
 need[bonus]+=13
 need.i+=Math.max(0,52-z.j)*.28
 need.t+=Math.max(0,45-z.h)*.2
 need.w+=Math.max(0,z.u-z.n)*.45
 need.d+=Math.max(0,50-z.s)*.2
 return {tax:z.v<22?3:z.s<50?1:2,items:c.allowed.slice().sort((a,b)=>need[b]-need[a]).slice(0,limits(c,z))}
}
function advance(c,z,input,year){
 const model=models.find(m=>m.id===c.id)
 const [soil,,route]=model.params
 const [farm,merc,factory,modern]=['a','m','i','s'].map(k=>+(model.regime===k))
 const travel=model.year<1400?.42:model.year<1800?.58:model.year<1930?.8:1
 const cap=limits(c,z)
 const items=[...new Set(input.items)].filter(k=>keys.includes(k)&&c.allowed.includes(k)).slice(0,cap)
 const tax=clip(Math.floor(input.tax),4),levy=tax-2
 const u=Object.fromEntries(keys.map(k=>[k,+items.includes(k)]))
 const age=year-c.onset
 const shock=k=>c.shock===k&&age>=0&&age<3?c.force*[1,.6,.3][age]:0
 // Regional partner changes behaviour as both states change.
 const ai=z.h<36||z.d<32||z.s<42?0:z.d+z.n*travel+route*2>98&&z.h>=47?2:1
 // Local, neighbouring and distant markets exchange index units. Imports
 // substitute across routes within the limits of transport and stocks.
 const block=clip(shock('b')/15+shock('p')/26,.95)
 const remote=z.l<35||z.q<22?0:z.l>55&&z.q+z.d>98?2:1
 const capacity=travel*z.q*route/280
 const demand=(ai+1)*route*(z.n+z.d)/630
 const nearIn=Math.min(z.h*.08,demand*(1-block))
 const farIn=Math.min(capacity,z.l*.06,(remote+1)*.17+(demand-nearIn)*.76+Math.max(0,z.p-z.a)*.024)
 const offer=route*z.a*(1+u.t*.8)/460
 const farOut=Math.min(capacity*.76,offer*(.08+.42*block+.12*u.t)*(1.2-z.l/140))
 const nearOut=(offer-farOut)*(1-block*.65)
 const transit=Math.max(-capacity,Math.min(capacity,(z.l-z.h)*.064))*(1-block*.5)
 const imports=nearIn+farIn,exports=nearOut+farOut
 const supply=z.a+imports*3-z.p
 const migration=(z.w+z.s-112)/75+shock('u')*.55
 const skill=z.g/140+.58
 const job=items.length
 const revenue=5+tax*(z.g+z.y)/26+u.g*4
 const cost=6*job+u.w*2+z.n/28
 const invest=(u.n+u.a+u.k)
 const production=(z.a-48)*(.025+farm*.025)+(z.k-40)*(.021+.025*factory+.018*modern)+(z.t-45)*(.03+merc*.025)
 const external=shock('f')+shock('b')+shock('p')+shock('u')+shock('r')+shock('t')+shock('c')
 const next={
 p:z.p+(.35+(z.w-58)*.024+Math.min(0,supply)*.046)+migration,
 a:z.a+(14+soil*6-z.a)*.12+u.a*5.5*skill+(z.k+z.n-85)*.025+(z.r-50)*.034-shock('f')*1.5,
 r:z.r+(56-z.r)*.065+u.r*7-invest*1.6+.5*imports-factory*1.1-shock('r')*1.55,
 t:z.t+(route*5+z.d*.3+z.n*travel*.35-z.t)*.1+u.t*4.4*skill+imports+exports-1.55-shock('b')*1.35,
 k:z.k+(z.e+z.x-z.k*2)*.04*travel+u.k*(3.3+travel)*skill+u.e*.7,
 e:z.e+4.5*u.e*skill+.03*(z.j-z.e),
 n:z.n+6.1*u.n*skill-.016*z.n-.08*shock('u')-1.55*shock('p'),
 i:z.i+4.8*u.i*skill+u.w*.85-u.t*.82-.58*levy-shock('c')*1.5,
 j:z.j+u.i*3.1*skill+u.e*.5-.02*(z.j-z.i),
 g:z.g+u.g*4.1+u.i*.75+.024*(z.e-z.g)-.025*Math.max(0,40-z.v),
 x:z.x+(z.t+z.d-z.x*2)*.046*travel+u.d*3.1+u.e*1.3,
 d:z.d+u.d*4.7*skill+u.t*.63+(ai-1)*.64-.4*shock('b')-.035*(z.d-50),
 u:z.u+(z.t+z.k-z.u*2)*.018+migration*.65,
 h:z.h+(50-z.h)*.08+nearOut-nearIn+transit+(1-ai)*2.6-shock('b')*.5+u.d,
 l:z.l+(52-z.l)*.08+farOut-farIn-transit+(1-remote)*1.4+.55*u.t,
 q:z.q+((z.n+z.d)*.5-z.q)*.085*travel+2.1*u.n+1.35*u.d-.7*shock('p')-.36*shock('b'),
 y:z.y+production+u.t*2.4+u.k-1.1*levy-1.25*u.r-2*Math.max(0,1-z.v/18)-external*.3,
 s:z.s+.065*(z.w-z.s)+.042*(z.i-45)+1.6*u.w-.95*levy-u.i*(1.5-z.j/62)-external*.3,
 w:z.w+(z.y+z.i-z.w*2)*.041+clip(supply+24,48)*.078-1.872+u.w*5.4*skill-.72*levy-Math.max(0,z.u-z.n)*.06-external*.33,
 v:z.v+revenue-cost-shock('t')*2
 }
 const local=response[models.indexOf(model)][2](z,u,shock)
 const programme=challenges.find(d=>d.id===c.task&&d.model===c.id)?.plan
 const combo=!!programme&&programme.pair.every(k=>items.includes(k))
 const crisis=z.v<13&&z.y<45
 if(crisis){next.t-=2.4;next.s-=1.8;next.w-=1.2}
 for(const k in next){
   const effect=(local[k]||0)+(combo?programme.delta[k]||0:0)
   next[k]=rnd(clip(next[k]+effect))
 }
 const regional=Object.fromEntries(Object.keys(local).map(k=>[k,rnd(local[k])]))
 return {z:next,tax,items,ai,remote,flows:[nearIn,nearOut,farIn,farOut,transit].map(rnd),regional,combo,crisis,external:rnd(external),imports:rnd(imports),exports:rnd(exports),migration:rnd(migration),revenue:rnd(revenue),cost:rnd(cost)}
}
function flows(f){
 if(!Array.isArray(f.flows)||f.flows.length!==5||!f.flows.every(Number.isFinite))return ''
 const [a,b1,c,d,e]=f.flows
 const home=t('本地','Home'),near=t('邻区','Near'),far=t('远区','Far')
 const pairs=[[near,home,a],[home,near,b1],[far,home,c],[home,far,d],[e<0?near:far,e<0?far:near,Math.abs(e)]]
 const maximum=Math.max(...pairs.map(p=>p[2]),1)
 return `<div class="sm-flow"><b>${t('贸易流向 · 教学指数','Trade flows · index units')}</b>
 ${pairs.map(([start,end,v])=>`<div><span>${start} → ${end}</span><i><em style="width:${Math.min(100,Math.max(0,v/maximum*100))}%"></em></i><b>${v}</b></div>`).join('')}
 <small>${far} · ${E(b(partnerNames[f.remote]))} · ${t('改道能力受交通、库存与时代限制','Rerouting depends on access, stocks and era')}</small></div>`
}
function scores(c,z){
 const o=c.initial
 const list=[z.s-o.s,z.y-o.y,z.r-o.r,z.w-o.w,(z.v-o.v)*.26+(z.g-o.g)*.55+(z.j-o.j)*.19,(z.e+z.n+z.k+z.i-o.e-o.n-o.k-o.i)/4]
 const points=list.map(d=>Math.round(clip(55+d*2)))
 const goal=rnd(Math.min(o[c.target]+c.gain,100))
 const value=rnd(z[c.target])
 const score=Math.round(.8*points.reduce((s,p,i)=>s+c.weights[i]*p,0)/Math.max(1,c.weights.reduce((a,b)=>a+b,0))+.2*clip(100+5*(value-goal)))
 return {score,points,goal,value,met:value>=goal}
}
// One common origin, two explicit interventions. Never reuse the historic timeline.
function trace(c,frames,n){
 let baseline=c.initial,calm=c.initial,constrained=0
 const noShock={...c,shock:'o'}
 for(let i=1;i<=n;i++){
   baseline=advance(c,baseline,{tax:2,items:[]},i).z
   const input={tax:frames[i].tax,items:frames[i].items}
   const attempt=advance(noShock,calm,input,i)
   if(attempt.items.length!==input.items.length)constrained++
   calm=attempt.z
 }
 return {baseline,calm,constrained}
}
AT.simEngine={setup,advance,advice,limits,scores,trace}

const {t,b,esc:E}=AT
const opt=(v,current,text)=>`<option value="${E(v)}" ${current===v?'selected':''}>${E(text)}</option>`
const btn=(a,s,cl='',no=false)=>`<button type="button" data-sm="${a}" class="${cl}" ${no?'disabled':''}>${s}</button>`
const delta=x=>`${x>0?'+':''}${rnd(x)}`
const has=(o,k)=>Object.prototype.hasOwnProperty.call(o,k)
const select=(o,z)=>Object.keys(o).map(k=>opt(k,z,b(o[k]))).join('')
const nums=(arr,z)=>arr.map((p,i)=>opt(i,z,p)).join('')
function run(c,auto=false,ref=null){
 const input=advice(c,c.initial)
 return {c,auto,ref,input,speed:2,n:0,stat:c.target,frames:[{z:c.initial}]}
}
function check(c){
 if(!models.some(m=>m.id===c?.id)||c.task!==''&&!challenges.some(d=>d.id===c.task&&d.model===c.id)||typeof c.label!=='string'||c.label.length>100||!has(shockNames,c.shock)||!has(stats,c.target))return false
 if(!Array.isArray(c.allowed)||new Set(c.allowed).size!==c.allowed.length||!Array.isArray(c.weights)||c.weights.length!==6||!c.allowed.every(k=>has(policies,k)))return false
 if(typeof c.target!=='string'||typeof c.shock!=='string')return false
 const ok=(x,a,b)=>Number.isInteger(x)&&x>=a&&x<=b
 return ok(c.horizon,1,60)&&ok(c.quota,1,4)&&ok(c.onset,1,60)&&ok(c.force,0,20)&&ok(c.gain,0,60)&&c.weights.every(w=>ok(w,0,5))&&c.weights.some(w=>w)&&valid(c.initial)&&c.gain+c.initial[c.target]<=100&&(c.shock==='o'||c.onset<=c.horizon)
}
const valid=z=>Object.keys(stats).every(k=>Number.isFinite(z?.[k])&&z[k]>=0&&z[k]<=100)
function trusted(s){
 return s&&check(s.c)&&Array.isArray(s.frames)&&s.frames.slice(1).every(f=>Array.isArray(f.items)&&Number.isInteger(f.tax)&&f.tax>=0&&f.tax<=4)&&Number.isInteger(s.input.tax)&&s.input.tax>=0&&s.input.tax<=4&&[0,1,2,3,4].includes(s.speed)&&s.frames.length<=s.c.horizon+1&&s.frames.length<=61&&s.frames.every(f=>valid(f.z)&&(!f.items||f.items.every(k=>has(policies,k))))&&Number.isInteger(s.n)&&s.frames[s.n]&&has(stats,s.stat)&&s.input.items.every(k=>has(policies,k))&&(!s.ref||s.ref.length<=61&&s.ref.every(f=>valid(f.z)))
}
function chart(s){
 const k=s.stat,W=440,H=124
 const X=i=>36+390*i/s.c.horizon,Y=v=>H-v*1.08
 const plot=(list,color,dash='')=>`<polyline points="${list.slice(0,s.c.horizon+1).map((f,i)=>`${X(i)},${Y(f.z[k])}`).join(' ')}" stroke="${color}" fill="none" stroke-width="2.5" stroke-dasharray="${dash}"/>`
 const z=s.frames[s.n].z
 return `<svg class="sm-chart" viewBox="0 0 ${W} 150" role="img" aria-label="${b(stats[k])} ${rnd(z[k])}">
 ${[0,25,50,75,100].map(x=>`<text x="26" y="${Y(x)+4}" text-anchor="end">${x}</text><path d="M34 ${Y(x)}H429" stroke="var(--line)"/>`).join('')}
 ${[0,Math.ceil(s.c.horizon/2),s.c.horizon].filter((v,i,a)=>a.indexOf(v)===i).map(n=>`<text x="${X(n)}" y="144" text-anchor="middle">+${n}</text>`).join('')}
 ${s.ref?plot(s.ref,'var(--gold)','5 4'):''}
 ${plot(s.frames,'var(--accent)')}<path d="M${X(s.n)} 16V125" stroke="var(--muted)" stroke-dasharray="2 3"/>
 <circle cx="${X(s.n)}" cy="${Y(z[k])}" r="5" fill="var(--accent)" stroke="var(--panel)" stroke-width="2"/></svg>`
}
function teacher(c,start){
 const num=(id,name,value,min,max)=>`<label>${name}<input type="number" value="${value}" name="${id}" min="${min}" max="${max}" required></label>`
 AT.modal(t('情景编辑器 · 虚构模拟','Scenario editor · Fictional simulation'),`<form class="sm-editor">
 <label>${t('情景名称','Scenario name')}<input name="label" maxlength="100" value="${E(c.label)}"></label>
 <label>${t('冲击事件','Shock')}<select name="shock">${select(shockNames,c.shock)}</select></label>
 <div>${num('onset',t('发生于第几年','Shock year'),c.onset,1,60)}${num('force',t('强度','Intensity'),c.force,0,20)}${num('horizon',t('总年数','Years'),c.horizon,1,60)}${num('quota',t('政策上限','Policy limit'),c.quota,1,4)}
 <label>${t('考核指标','Target')}<select name="target">${select(stats,c.target)}</select></label>${num('gain',t('增量目标','Gain'),c.gain,0,60)}</div>
 <h3>${t('可用政策','Policies')}</h3>
 <div>${keys.map(k=>`<label>${b(policies[k])}<input type="checkbox" name="allowed" value="${k}" ${c.allowed.includes(k)?'checked':''}></label>`).join('')}</div>
 <h3>${t('评价权重','Rubric weights')}</h3><div>${metrics.map((v,i)=>num('m'+i,b(v),c.weights[i],0,5)).join('')}</div>
 <h3>${t('初始指数','Starting indices')}</h3><div>${Object.keys(stats).map(k=>num(k,b(stats[k]),Math.round(c.initial[k]),0,100)).join('')}</div>
 <p role="alert"></p><button class="primary">${t('应用并重新开始','Apply and restart')}</button></form>`,p=>{
 const f=p.querySelector('form')
 f.onsubmit=e=>{
   e.preventDefault()
   const d=new FormData(f),out={...c,initial:{},allowed:d.getAll('allowed'),weights:metrics.map((_,i)=>+d.get('m'+i))}
   for(const k of ['target','shock','label'])out[k]=d.get(k)
   for(const k of ['gain','quota','force','horizon','onset'])out[k]=+d.get(k)
   for(const k in stats)out.initial[k]=+d.get(k)
   if(!check(out)||out.gain+out.initial[out.target]>100||out.onset>out.horizon&&out.shock!=='o'){
     f.querySelector('p').textContent=t('需有非零权重，目标不超过100，冲击须在期限内。','Use a non-zero weight, target ≤100 and shock within horizon.')
     return
   }
   p.close();start(out)
 }
 })
}
function attribution(s,n){
 if(!n)return ''
 const {baseline,calm,constrained}=trace(s.c,s.frames,n),frame=s.frames[n]
 const cols=['w','v','s','y','r',s.c.target,s.stat]
 const rows=[...new Set(cols)].map(k=>`<tr><th>${b(stats[k])}</th><td>${frame.z[k]}</td><td>${baseline[k]}</td><td>${delta(frame.z[k]-baseline[k])}</td><td>${calm[k]}</td></tr>`).join('')
 return `<div class="sm-breakdown"><strong>${t('反事实比较 · 第 ','Fictional trajectories · step ')}${n}</strong>
 <p>${t('从同一起点重算到本步。B 保留冲击、税档 2、无政策投入。C 取消外部冲击，逐步尝试重放 A 已实施的税档与政策，仍受当时资源约束。','Replay from the same start. B keeps shocks with tax 2 and no policies. C removes the external shock and retries A’s enacted taxes and policies under evolving constraints.')}</p>
 <table><tr><th>${t('指数','Index')}</th><th>A</th><th>B</th><th>A−B</th><th>C</th></tr>${rows}</table>
 <p>${t('A 为实际运行的虚构路径。C 因资源限制改变行动的步数','A is the fictional run. Steps with truncated actions in C')} · ${constrained}</p>
 <p>${t('本步税收等收入','Step receipts')} ${E(frame.revenue)} · ${t('支出','Spending')} ${E(frame.cost)} · ${t('外部冲击强度','Shock')} ${E(frame.external)} · ${t('信贷危机','Credit crisis')} ${frame.crisis?t('是','Yes'):t('否','No')}</p>
 <small>${t('含地区机制与指数上下限。对照差值只解释本模型，不估计真实历史因果。','Regional rules and index limits apply. Differences explain this model only.')}</small></div>`
}
function report(s){
 const c=s.c,m=models.find(m=>m.id===c.id),task=challenges.find(d=>d.id===c.task),goal=scores(c,c.initial).goal
 let rows=[t('虚构模拟 · 指数非史实','FICTIONAL SIMULATION · Illustrative indices'),E(c.label),b(m.title),AT.year(m.year),task?b(task.title):'',task?b(task.plan.title):'',t('模型假设','Model hypothesis'),b(m.mechanism),b(shockNames[c.shock]),`${b(stats[c.target])} ≥ ${goal}`]
 const table=(frames,prior=false)=>`<table><tr><th>+${t('年','Year')}</th><th>${t('税档','Tax')}</th><th>${t('政策','Policies')}</th><th>${t('评分','Score')}</th>${Object.keys(stats).map(k=>`<th>${b(stats[k])}</th>`).join('')}</tr>`+
 frames.map((f,i)=>`<tr><td>${i}</td><td>${E(f.tax)}</td><td>${(f.items||[]).map(k=>E(b(policies[k]))).join(', ')}</td><td>${prior?'—':scores(c,f.z).score}</td>${Object.keys(stats).map(k=>`<td>${rnd(f.z[k])}</td>`).join('')}</tr>`).join('')+'</table>'
 AT.download('history-atlas-simulation.html',`<!doctype html><meta charset="utf-8"><title>History Atlas</title><style>body{font:14px sans-serif}table{border-collapse:collapse;font-size:11px}td,th{padding:4px;border:1px solid #aaa}@page{size:landscape}</style><h1>History Atlas</h1>${rows.join(' · ')}${attribution(s,s.n)}${table(s.frames)}${s.ref?'<h2>'+t('对照','Reference')+'</h2>'+table(s.ref,true):''}<pre>${E(JSON.stringify(c,null,2))}</pre>`,'text/html')
}
AT.renderSim=function(root,mode,id){
 if(!AT.state.sim||typeof AT.state.sim!=='object'||Array.isArray(AT.state.sim))AT.state.sim={}
 const store=AT.state.sim,decision=mode==='decision',sandbox=mode==='sandbox'
 let s=store[mode],timer=0,interrupted=null
 const find=(list,id)=>list.find(o=>o.id===id)
 const choose=value=>{
   const task=decision?(find(challenges,value)||challenges[0]):null
   const model=find(models,task?.model||value)||models[0]
   return setup(model,task)
 }
 try{if(!trusted(s)||(id&&s.c.id!==id&&s.c.task!==id))s=run(choose(id),mode==='sim')}catch{s=run(choose(id),mode==='sim')}
 function stop(){clearInterval(timer);timer=0}
 function start(c,ref){
   stop()
   s=run(c,mode==='sim',ref)
   paint()
 }
 function step(){
   if(s.n<s.frames.length-1)s.n++
   else if(s.n<s.c.horizon){
     const z=s.frames[s.n].z
     const f=advance(s.c,z,s.auto?advice(s.c,z):s.input,s.n+1)
     s.frames.push(f)
     s.n++
     s.input=s.auto?advice(s.c,f.z):{...s.input,items:s.input.items.slice(0,limits(s.c,f.z))}
   }
   if(s.n>=s.c.horizon)stop()
   paint()
 }
 function paint(){
   const expanded=Array.from(root.querySelectorAll('.sm-wrap details[open]')).map(q=>q.className)
   store[mode]=s
   AT.save()
   const c=s.c,model=find(models,c.id),task=find(challenges,c.task)
   const title=E(c.label)||b(task?.title||model.title)
   const n=s.n,f=s.frames[n],z=f.z,score=scores(c,z),cap=limits(c,z)
   const end=n>=c.horizon,replay=n<s.frames.length-1
   const items=s.input.items,old=s.frames[Math.max(0,n-1)].z
   const action=advance(c,z,s.input,n+1),ref=s.ref?.[n]?.z
   const h=s.stat,shock=c.shock!=='o'?`+${c.onset} · ${b(shockNames[c.shock])}`:b(shockNames.o)
   const label=k=>b(stats[k])
   const limitInfo=[
     [c.quota,t('任务限额','Scenario')],
     [1+Math.floor(z.g/30),t('行政能力','Administration')],
     [Math.floor(z.v/6),t('财力','Treasury')],
     [1+Math.floor(z.r/12),t('资源','Resources')]
   ].filter(([v])=>v===cap).map(([,s])=>s).join(' · ')
   const describe=o=>Object.keys(stats).filter(k=>Number.isFinite(o?.[k])&&o[k]).map(k=>label(k)+' '+delta(o[k])).join(' · ')
   const plan=task?.plan
   const baseline=n?advance(c,old,{tax:2,items:[]},n).z:null
   const marginal=n?Object.fromEntries(Object.keys(stats).map(k=>[k,rnd(z[k]-baseline[k])])):{}
   const planActive=plan&&(replay||end?f.combo:plan.pair.every(k=>items.includes(k)))
   const planLocked=plan&&(end||replay||cap<2||plan.pair.some(k=>!c.allowed.includes(k)))
   const change=k=>`<span class="${z[k]>=old[k]?'sm-up':'sm-down'}">${delta(z[k]-old[k])}</span>`
   const num=(a,name)=>`<span><small>${name}</small><strong>${a}</strong></span>`
   const tile=k=>btn('plot-'+k,`<span>${label(k)}</span><b>${rnd(z[k])}</b><i style="width:${rnd(z[k])}%"></i>`,h===k?'on':'')
   const pick=decision?challenges.map((d,i)=>opt(d.id,c.task,`${i+1} · ${b(find(models,d.model).title)} · ${b(d.title)}`)):models.map(d=>opt(d.id,c.id,`${AT.year(d.year)} · ${b(d.title)}`))
   root.innerHTML=`<div class="sm-wrap">
     <div class="sm-top"><select aria-label="${t('切换情景','Scenario')}" data-smfield="model">${pick.join('')}</select>
     ${sandbox?btn('edit',t('编辑情景','Edit scenario'),'primary')+btn('save',t('导出情景','Save scenario'))+`<label class="sm-file">${t('导入情景','Import')}<input data-smfield="upload" type="file" accept=".json"></label>`:btn('fork',t('复制到沙盒','Copy to sandbox'))}
     ${btn('export',t('导出报告','Export report'))}</div>
     <header class="sm-hero">
       <div><div class="sm-caption">${t('虚构模拟','FICTIONAL SIMULATION')} · ${AT.year(model.year)} · ${b(regimes[model.regime])}${task?' · '+b(roles[c.target]||roles.s):''}</div>
       <h2>${title}</h2><div>${b(model.title)} · ${t('模拟冲击','Model shock')} ${shock}</div></div>
       <div class="sm-headscore">${num('+'+n+' / '+c.horizon,t('模拟年份','Years'))}${num(score.score,t('综合评分','Score'))}</div>
     </header>
     <div class="sm-clock">
       ${btn('play',timer?t('Ⅱ 暂停','Ⅱ Pause'):replay?t('▶ 回放','▶ Replay'):t('▶ 运行','▶ Run'),'primary',end)}
       ${btn('step',t('单步','Step'),'',end)}
       <select data-smfield="speed" aria-label="${t('速度','Speed')}">${nums(['¼×','½×','1×','2×','4×'],s.speed)}</select>
       <input type="range" min="0" max="${s.frames.length-1}" value="${n}" data-smfield="cursor" aria-label="${t('回放','Replay')}" ${s.frames.length===1?'disabled':''}>
       ${btn('reset','↺ '+t('重置','Reset'))}${btn('compare',t('保留对照并重试','Retry & compare'),'',!n)}
     </div>
     <div class="sm-grid"><section class="sm-card sm-actions">
       <div class="sm-line"><h3>${t('政策组合','Policy mix')}</h3><label><input type="checkbox" data-smfield="auto" ${s.auto?'checked':''} ${replay||end?'disabled':''}>${t('自主决策','Autopilot')}</label></div>
       <p class="sm-hint">${end?t('已结算，可回放或对照。','Complete. Replay or compare.'):replay?t('回放中，返回末步继续决策。','Replay. Return to latest year to decide.'):t('当前限制由以下因素决定 ','Binding limit from ')+limitInfo+t('。取消已选政策后可替换。','. Deselect a policy to replace it.')}</p>
       <label class="sm-line">${model.regime==='v'?t('公共负担','Contributions'):t('征税力度','Tax effort')}<select data-smfield="tax" ${end||replay?'disabled':''}>${nums([t('免征','None'),t('低','Low'),t('适中','Moderate'),t('高','High'),t('极高','Very high')],end||replay?f.tax??s.input.tax:s.input.tax)}</select></label>
       <div class="sm-line sm-hint"><span>${end||replay?t('已执行','Enacted'):t('下年度','Next year')} ${end||replay?(f.items||[]).length:items.length} / ${end||replay&&n?limits(c,old):cap}</span><span>${t('收 / 支','In / out')} ${end||replay?E(f.revenue??0)+' / '+E(f.cost??0):action.revenue+' / '+action.cost}</span></div>
       <div class="sm-pols">${keys.map(k=>{
         const active=(end||replay?f.items||[]:items).includes(k)
         return btn('pol-'+k,`${active?'✓':'＋'} ${b(policies[k])}`,active?'on':'',end||replay||!c.allowed.includes(k)||!active&&items.length>=cap)
       }).join('')}</div>
       <p class="sm-hint">${(end||replay?f.items||[]:items).map(k=>b(effects[k])).join(' · ')||t('未选政策','No policies')}</p>
       ${plan?`<div class="sm-local">
       <div class="sm-line"><b>${t('本地方案','Local option')}</b>${btn('plan',b(plan.title)+(planActive?' ✓':''),planActive?'on':'',planLocked)}</div>
       <small>${plan.pair.map(k=>b(policies[k])).join(' + ')} → ${describe(plan.delta)}</small>
       </div>`:''}
       <details class="sm-assumptions"><summary>${t('计算与限制','Rules and limits')}</summary><p class="sm-hint">${t('教学指数为0–100，并非史实数据。税负增加财力但压低福祉。地理影响运输，时代影响传播。邻区和远区为抽象市场。','Teaching indices (0–100), not historical values. Taxes fund spending but reduce welfare. Geography constrains transport and era limits diffusion. The two outside markets are abstract.')}</p>
       <p class="sm-hint">${t('角色代表政策倡议者。默认每项占6点预算，救济另加2点，设施需维护。农业、工程和技术消耗资源。商路和政制影响邻区与本地反应。','Roles advocate policies. Each action costs 6, relief costs 2 more and infrastructure needs upkeep. Farming, works and technology consume materials. Routes and institutions shape responses.')}</p>
       <p class="sm-hint">${t('占比80%的六项表现比较当前与初始状态。另20%看目标差距，达到目标得满额。评分只用于比较同一情景的取舍。','Six changes from baseline account for 80%. The remaining 20% rewards progress toward the target. Compare choices within this scenario only.')}</p></details>
     </section>
     <section class="sm-card sm-series">
       <div class="sm-line"><h3>${label(h)} · ${rnd(z[h])}</h3><span>${t('本年','Annual')} ${change(h)} · ${t('累计','Total')} ${delta(z[h]-c.initial[h])}</span></div>
       ${chart(s)}
       ${s.ref?`<div class="sm-down">${t('虚线为上次运行','Dashed line • prior run')} ${ref?label(h)+' '+ref[h]+' · Δ '+delta(z[h]-ref[h]):''}</div>`:''}
       <div class="sm-tiles">${Object.keys(stats).map(tile).join('')}</div>
       ${flows(f)}
       <p class="sm-hint">${t('选择指标查看趋势。指数不代表实际人口或经济总量。','Select a trend. Indices do not represent population or economic totals.')}</p>
     </section>
     <section class="sm-card sm-analysis">
       <h3>${end?t('结算','Outcome'):t('阶段目标','Objective')}</h3>
       <div class="sm-goal"><strong>${label(c.target)} ≥ ${score.goal}</strong><span>${score.value} ${score.met?'✓':''}</span></div>
       <div class="sm-meters">${metrics.map((pair,i)=>`<div><span>${b(pair)} ${c.weights[i]!==1?'×'+c.weights[i]:''}</span><i><em style="width:${score.points[i]}%"></em></i><b>${score.points[i]}</b></div>`).join('')}</div>
       <h3>${t('决策回顾','Annual review')}</h3>
       <div class="sm-hint">${n?`${(f.items||[]).map(k=>b(policies[k])).join(' · ')||'—'} · ${t('冲击','Shock')} ${E(f.external)}<br>
        ${t('邻区','Partner')} · ${E(b(partnerNames[f.ai]))}<br>← ${t('进口','Imports')} ${E(f.imports)}　→ ${t('出口','Exports')} ${E(f.exports)}<br>
        ${t('净迁入','Net migration')} ${E(f.migration)} · ${label('v')} ${change('v')}`:t('可先用建议政策运行一年，观察贸易与迁移。','Try the suggested mix for a year to see trade and migration.')}</div>
       ${n?`<details class="sm-factor"><summary>${t('政策效应','Policy effects')} · ${label(h)} ${delta(marginal[h])}</summary>
       <p class="sm-hint">${t('与同年同冲击、适中税负且无政策投入的分支相比','Against the same shock with moderate tax and no policies')}<br>${describe(marginal)||'—'}</p>
       ${f.combo&&plan?`<p>${b(plan.title)} · ${describe(plan.delta)}</p>`:''}
       ${f.crisis?t('低财力和财富触发信贷危机。','Low treasury and wealth triggered a credit crisis.'):''}</details>`:''}
       ${n?`<details class="sm-counter"><summary>${t('累计比较 · 无投入与无冲击','Long-run comparison · no investment or no shock')}</summary>${attribution(s,n)}</details>`:''}
       <h3>${t('模型假设','Model hypothesis')}</h3>
       <div class="sm-hint">${b(model.mechanism)}${n&&describe(f.regional)?' · '+describe(f.regional):''}</div>
     </section></div>
    </div>`
   root.querySelectorAll('.sm-wrap details').forEach(q=>q.open=expanded.includes(q.className))
 }
 function click(e){
   const a=e.target.closest('[data-sm]')?.dataset.sm
   if(!a)return
   const c=s.c,z=s.frames[s.n].z
   if(a==='play'){
     if(timer)stop()
     else timer=setInterval(step,[4000,2000,1000,500,250][s.speed])
   }else if(a==='step'){stop();step();return}
   else if(a==='reset'){start(c);return}
   else if(a==='compare'){start(c,s.frames);return}
   else if(a==='export'){stop();report(s)}
   else if(a==='edit'){stop();teacher(c,out=>start(out,s.n?s.frames:s.ref))}
   else if(a==='save'){AT.download('atlas-scenario.json',JSON.stringify(c,null,2),'application/json')}
   else if(a==='fork'){
     stop()
     store.sandbox=run({...c,initial:{...c.initial}},false,s.frames)
     AT.save();AT.go('sandbox');return
   }else if(a.startsWith('plot-'))s.stat=a.slice(5)
   else if(a==='plan'){
     stop()
     const task=find(challenges,c.task)
     s.auto=false
     s.input.items=task.plan.pair.slice()
   }
   else if(a.startsWith('pol-')){
     stop();s.auto=false
     const k=a.slice(4),arr=s.input.items
     if(arr.includes(k))arr.splice(arr.indexOf(k),1)
     else if(arr.length<limits(c,z)&&c.allowed.includes(k))arr.push(k)
   }
   paint()
 }
 async function change(e){
   const el=e.target,k=el.dataset.smfield
   if(!k)return
   const running=!!timer||interrupted===el
   interrupted=null
   stop()
   if(k==='model'){start(choose(el.value));return}
   if(k==='upload'){
     try{
       if(el.files[0].size>65536)throw Error()
       const out=JSON.parse(await el.files[0].text())
       if(!check(out))throw Error()
       if(root.contains(el)){start(out);return}
       return
     }catch{AT.toast(t('情景无效','Invalid scenario'))}
   }
   if(k==='speed'){s.speed=+el.value;if(running)timer=setInterval(step,[4000,2000,1000,500,250][s.speed])}
   if(k==='cursor')s.n=+el.value
   if(k==='tax'){s.input.tax=+el.value;s.auto=false}
   if(k==='auto'){s.auto=el.checked;if(s.auto)s.input=advice(s.c,s.frames[s.n].z)}
   paint()
 }
 // Keep a running simulation from replacing the native controls mid-gesture.
 function begin(e){
   const el=e.target
   if(timer&&el.dataset.smfield){
     interrupted=el
     stop()
     root.querySelector('[data-sm=play]').textContent=t('▶ 运行','▶ Run')
   }
 }
 root.addEventListener('pointerdown',begin)
 root.addEventListener('click',click)
 root.addEventListener('change',change)
 paint()
 return ()=>{stop();root.removeEventListener('pointerdown',begin);root.removeEventListener('click',click);root.removeEventListener('change',change)}
}

})();
