(()=>{
const A=AT,{t,b,esc:E}=A
const original=()=>t('原创训练与自订量表，非 Cambridge 官方试题或评分标准。','Original practice and local rubrics. No official Cambridge questions or mark schemes.')
const ids=x=>/^[a-z]\d+$/.test(x)
const txt=x=>E(b(x))
const btn=(act,label,val='',cls='')=>'<button data-do="'+act+'" data-val="'+E(val)+'" class="'+cls+'">'+label+'</button>'
const option=(v,label,sel)=>'<option value="'+E(v)+'" '+(String(v)===String(sel)?'selected':'')+'>'+E(label)+'</option>'
const field=(obj,key,label,rows=2)=>'<label>'+E(label)+'<textarea data-field="'+key+'" rows="'+rows+'">'+E(obj[key])+'</textarea></label>'
const exportsFor=(name,label)=>'<div class="row xpExport"><select aria-label="'+t('格式','Format')+'">'+['docx','pdf','html','csv','json'].map(x=>option(x,x==='pdf'?t('打印 PDF','Print PDF'):x.toUpperCase())).join('')+'</select>'+btn('export',label,name)+'</div>'
const source=id=>A.sources.find(s=>s.id===id)
const sourceText=id=>{let s=source(id);return s?[b(s.title),b(s.author),s.date,t('编者摘要','Editorial summary'),b(s.body),s.source,A.scope(s)].join(' · '):''}
const scoreList=(arr)=>[0,1,2,3].map(i=>arr?.[i]).filter(Number.isInteger)
const score=(arr)=>scoreList(arr).length===4?scoreList(arr).reduce((x,y)=>x+y,0)+'/8':'—'
A.renderExam=(root,mode,id)=>{
  const S=A.state.exam??={view:'teach',task:'',page:0,answers:{},custom:[],courses:[],log:[]}
  const figures=S.custom.slice()
  const lookup=k=>figures.find(q=>q.id===k)
  const tasks=()=>S.courses
  const find=k=>tasks().find(u=>u.id===k)
  const work=k=>S.answers[k]??={}
  const qs=u=>u.items.map(lookup).filter(Boolean)
  const types=t(['快答','知识','解释','材料','论述','综合'],['Check','Recall','Explain','Evidence','Essay','Project'])
  const labels=t(['训练','学习记录','教师工作台'],['Practice','Progress','Teaching'])
  const suggest=t([
    '先独立作答，再核对选项。','区分人物、时间和地点，给出两项具体史实。','写出原因、作用过程和结果，说明各因素之间的关联。',
    '材料为编者概述或练习论点，并非引文。辨析目的、受众、局限与证据选择，说明如何互证。','先界定评价标准。用证据支持论点，回应有力的不同解释。','综合本组作答，引用至少两项有出处的证据，比较另一种解读后提交作品与结论。'
  ],[
    'Choose independently, then check.','Identify people, dates and places. Include two concrete facts.','Explain mechanisms linking causes to outcomes and show how factors interact.',
    'Material is a paraphrase or practice thesis, never a quotation. Consider purpose, audience, limits, selection and corroboration.','Set criteria, support claims with evidence and respond to a strong alternative.','Use earlier answers, cite at least two traceable pieces of evidence, address an alternative reading and submit your project and verdict.'
  ])
  const done=k=>!!S.answers[k]?.submitted
  const count=u=>[...u.items,u.id].filter(done).length
  const project=u=>({id:u.id,title:u.brief,type:5,criteria:u.criteria})
  const pages=u=>qs(u).concat(project(u))
  const current=()=>find(S.task)||tasks()[0]
  const question=()=>pages(current())[S.page]||pages(current())[0]
  const heading=()=>t('自建课程','Local course')
  const rubric=q=>[t('事实准确','Accuracy'),t('证据与出处','Evidence and origin'),q.type===3?t('语境与局限','Context and limits'):t('逻辑与结构','Logic and structure'),q.criteria||current().criteria||([1,2].includes(q.type)?t('细节与关联','Detail and links'):t('权衡与判断','Weighing claims'))]
  const select=(task,page=0,view='work')=>{S.task=task;S.page=page;S.view=view}
  if(id&&find(id))select(id)
  if(id&&lookup(id))select(lookup(id).task,find(lookup(id).task).items.indexOf(id))
  function jump(key){
    let q=lookup(key),u=find(q?.task||key)
    if(u)select(u.id,q?u.items.indexOf(key):u.items.length)
  }
  let listPos=0,filter='',query='',open=false
  function list(){
    let hits=tasks().filter(u=>(!filter||u.syllabus===filter||filter==='teacher'&&!u.syllabus)&&JSON.stringify([heading(u),u.title,u.brief,qs(u).map(x=>x.title)]).toLowerCase().includes(query.trim().toLowerCase()))
    return hits.map(u=>btn('task','<small><span>'+E(u.syllabus?u.syllabus+' · '+u.unit:heading(u))+'</span><span>'+count(u)+' / '+(u.items.length+1)+'</span></small>'+txt(u.title),u.id,'xpTopic '+(current().id===u.id?'is':''))).join('')||t('没有符合条件的课程','No matching units')
  }
  function marking(q,a){
    const opts=(who,i)=>'<select aria-label="'+who+' '+(i+1)+'" data-grade="'+who+'" data-pos="'+i+'">'+['',0,1,2].map(v=>option(v,v===''?'—':v,a[who]?.[i])).join('')+'</select>'
    return '<details '+(done(q.id)?'open':'')+'><summary>'+t('评分量表','Assessment rubric')+' · '+t('自评','Self')+' '+score(a.self)+' / '+t('教师','Teacher')+' '+score(a.teacher)+'</summary><p class="hint">'+t('0 缺失或错误，1 有尝试但支撑不足，2 清楚且有据。由人评阅，系统只加总。修改正文会清除分数。','0 missing or inaccurate, 1 partial or weakly supported, 2 clear and substantiated. Human ratings, added locally. Revising the answer clears scores.')+'</p><div class="xpMark"><b>'+t('评价项','Criterion')+'</b><b>'+t('自评','Self')+'</b><b>'+t('教师','Teacher')+'</b>'+rubric(q).map((r,i)=>'<span>'+E(r)+'</span>'+opts('self',i)+opts('teacher',i)).join('')+'</div>'+field(a,'feedback',t('教师反馈','Teacher feedback'))+'</details>'
  }
  function response(q,a){
    if(q.type===0){
      let correct=a.pick===q.answer
      return q.choices.map((c,i)=>btn('pick','<i>'+'ABC'[i]+'</i>'+txt(c),i,'xpChoice '+(a.pick===i?'is':''))).join('')+(done(q.id)?'<div class="xpCallout" role="status">'+(correct?t('正确。','Correct. '):t('待复习，已收入错题本。','Added to missed items. '))+t('参考答案为 ','Answer • ')+txt(q.choices[q.answer])+(q.why?'<p>'+txt(q.why)+'</p>':'')+(q.answerRef?'<p class="proof">'+t('选项核查 · 仅支持核心事实，细节另核','Key reference · check further details separately')+'<br>'+E(q.answerRef)+'</p>':'')+'</div>':'')
    }
    let outline=t(['核心主张','证据与出处','不同观点','权衡与结论'],['Claim','Evidence and citation','Counterargument','Judgement'])
    return (q.type>=2?'<details><summary>'+t('论证提纲与证据整理','Plan argument and evidence')+'</summary><div class="xpPair">'+outline.map((x,i)=>field(a,'step'+i,x)).join('')+'</div>'+btn('outline',t('将提纲追加到正文','Append plan to draft'))+'</details>':'')+
      field(a,'text',q.type===5?t('综合作品与结论','Project and conclusion'):t('我的回答','My response'),q.type>=4?7:4)+
      marking(q,a)+(done(q.id)?'<p class="hint">'+t('回答已记录，开放题由本人或教师评阅。','Recorded. Open responses require self or teacher review.')+'</p>':'')
  }
  function evidence(u,q){
    if(![3,4,5].includes(q.type))return ''
    let refs=(u.refs||[]).filter(source)
    let extension=q.type===5&&u.extension?'<p>'+txt(u.extension)+'</p>':''
    let related=refs.length?'<details '+(extension?'open':'')+'><summary>'+t('延伸史料 · 摘要','Related sources · summaries')+' ('+refs.length+')</summary>'+refs.map(k=>{
      let x=source(k)
      return '<div class="xpCard"><b>'+txt(x.title)+'</b> · '+E(b(x.author))+' · '+E(x.date)+'<p class="proof">'+E(A.scope(x))+'<br>'+E(x.source)+'</p><p>'+txt(x.body)+'</p><div class="row">'+btn('cite',t('引入提纲','Cite in plan'),k)+btn('source',t('查看出处','Inspect record'),k)+'</div></div>'
    }).join('')+'</details>':''
    let prior=q.type===5?qs(u).filter(it=>done(it.id)):[]
    let previous=prior.length?'<details><summary>'+t('回顾已提交的分题','Review submitted steps')+'</summary>'+prior.map(it=>{
      let a=work(it.id)
      return '<div class="xpCallout">'+txt(it.title)+'<p>'+txt(it.type===0?it.choices[a.pick]:a.text)+'</p></div>'
    }).join('')+'</details>':''
    const reading=q.reading?'<div class="hint">'+(q.unit?.startsWith('3')?t('相关著作，练习论点由项目编写','Further reading for the original practice thesis'):t('核查文献','Document for checking the summary'))+' · '+E(q.reading)+'</div>':''
    return reading+extension+related+previous
  }
  function practice(){
    const u=current(),ls=pages(u),q=question(),a=work(q.id)
    const title=txt(q.title)
    return '<div class="xpGrid"><div class="xpNav xpBox '+(open?'open':'')+'"><h3>'+t('专题目录','Units')+' · '+tasks().length+'</h3><select aria-label="Syllabus" id="xpFilter">'+[['',t('全部课程','All courses')],['teacher',t('自建课程','My courses')]].map(x=>option(x[0],x[1],filter)).join('')+'</select><input id="xpSearch" style="margin-top:8px" type="search" value="'+E(query)+'" placeholder="'+t('搜索主题或试题','Search units or prompts')+'"><div class="xpList">'+list()+'</div></div>'+
      '<section class="xpBox xpPage"><div class="xpKicker">'+E(heading(u))+'</div><h2>'+txt(u.title)+'</h2><div class="hint">'+t('综合任务','Project')+' · '+txt(u.brief)+'</div>'+
      '<div class="row xpTypes">'+ls.map((item,i)=>btn('page',(done(item.id)?'✓ ':i+1+' ')+types[item.type],i,i===S.page?'is':'')).join('')+'</div>'+
      (q.sid&&source(q.sid)?'<div class="xpCallout">'+E(sourceText(q.sid))+' '+btn('source',t('查阅史料','Inspect source'),q.sid)+'</div>':'')+
      '<div class="xpQuestion">'+title+'</div><p class="hint">'+suggest[q.type]+'</p>'+evidence(u,q)+response(q,a)+
      '<div class="row xpBottom"><div class="row">'+btn('submit',q.type===0?t('核对答案','Check answer'):t('提交记录','Submit'),'', 'primary')+btn('star',(a.star?'★ ':'☆ ')+t('复习卡','Flashcard'))+'</div>'+btn('next',(S.page+1===ls.length?t('下一专题','Next unit'):t('下一题','Next'))+' →')+'</div>'+
      '<details '+(a.star?'open':'')+'><summary>'+t('个人笔记与卡片背面','Notes and card reverse')+'</summary>'+field(a,'note',t('记下依据、疑点或提示','Evidence, doubts or cues'))+'</details>'+
      '<details><summary>'+t('导出本组回答','Export responses')+'</summary>'+exportsFor('response',t('导出作答','Export work'))+'</details></section></div>'
  }
  function progress(){
    let marked=Object.keys(S.answers).filter(k=>ids(k)&&(lookup(k)||find(k)))
    let cards=marked.filter(k=>work(k).star),missed=marked.filter(k=>work(k).miss)
    function item(k,flash){
      let q=lookup(k)||project(find(k)),a=work(k)
      return '<div class="xpCard">'+txt(q.title)+(flash?'<details><summary>'+t('翻面','Reveal')+'</summary>'+E([q.type===0?b(q.choices[q.answer]):a.text,a.note,a.feedback].filter(Boolean).join(' · ')||t('请在卡片笔记中填写提示。','Add a hint in card notes.'))+'</details>':'<br>')+btn('review',t('复习','Review'),k)+'</div>'
    }
    return '<div class="xpCards"><section class="xpBox"><h3>'+t('错题本','Missed items')+' · '+missed.length+'</h3><p class="hint">'+t('重答正确后从本栏移除。','Correct retries clear items.')+'</p>'+missed.map(k=>item(k,false)).join('')+'</section><section class="xpBox"><h3>'+t('复习卡','Flashcards')+' · '+cards.length+'</h3><p class="hint">'+t('在题目下方点星标加入。','Star an exercise to add it.')+'</p>'+cards.map(k=>item(k,true)).join('')+'</section><section class="xpBox"><h3>'+t('提交记录','Submissions')+' · '+S.log.length+'</h3>'+exportsFor('log',t('导出记录','Export log'))+S.log.slice().reverse().slice(0,100).map(r=>'<div class="xpCard"><small>'+E(new Date(r.at).toLocaleString())+'</small><br>'+btn('review',E(r.key)+' · '+txt(lookup(r.key)?.title||find(r.key)?.brief)+' '+(r.pass==null?'':r.pass?'✓':'×'),r.key)+'</div>').join('')+'</section></div>'
  }
  function editCourse(u){
    const name=t('课程名称','Course name'),brief=t('综合任务要求','Project brief'),criteria=t('第四项评分条件','Fourth rubric criterion')
    A.modal(u?t('编辑课程','Edit course'):t('创建课程','New course'),
      '<form class="xpEdit"><label>'+name+'<input name="name" maxlength="120" required value="'+txt(u?.title)+'"></label><label>'+brief+'<textarea name="brief" required rows="4">'+txt(u?.brief)+'</textarea></label><label>'+criteria+'<input name="criteria" maxlength="130" value="'+E(u?.criteria)+'"></label><button class="primary">'+t('保存课程','Save course')+'</button></form>',
      p=>{p.querySelector('form').onsubmit=e=>{
        e.preventDefault()
        let f=new FormData(e.target),title=f.get('name').trim(),brief=f.get('brief').trim(),criteria=f.get('criteria').trim()
        if(!title||!brief)return
        let course=u||{id:'c'+(S.courses.length+1),items:[]}
        Object.assign(course,{title,brief,criteria})
        if(!u)S.courses.push(course)
        select(course.id,0,'teach')
        p.close();redraw(true)
      }})
  }
  function editPrompt(q){
    let src=source(q?.sid)
    A.modal(q?t('编辑题目','Edit prompt'):t('添加题目','Add prompt'),
      '<form class="xpEdit"><label>'+t('题型','Type')+'<select name="type">'+types.slice(0,-1).map((s,i)=>option(i,s,q?.type??3)).join('')+'</select></label>'+
      '<label>'+t('题干','Prompt')+'<textarea name="name" rows="3" required>'+txt(q?.title)+'</textarea></label><div id="xpChoices">'+[0,1,2].map(i=>'<label>'+'ABC'[i]+'<input name="choice" value="'+txt(q?.choices?.[i])+'"></label>').join('')+'<label>'+t('答案','Answer')+'<select name="answer">'+[0,1,2].map(i=>option(i,'ABC'[i],q?.answer)).join('')+'</select></label></div>'+
      '<label>'+t('第四项评分条件，留空沿用课程设置','Fourth criterion, blank to inherit course default')+'<input name="criteria" maxlength="130" value="'+E(q?.criteria)+'"></label>'+
      '<p class="hint">'+t('修改已有题目后，该题作答和评分将重置。','Editing an existing item resets its response and assessment.')+'</p><button class="primary">'+t('保存题目','Save prompt')+'</button></form>',
      p=>{
        const form=p.querySelector('form'),type=form.elements.type
        type.onchange=()=>{p.querySelector('#xpChoices').hidden=type.value!=='0';form.querySelectorAll('[name=choice]').forEach(i=>i.required=type.value==='0')}
        type.onchange()
        form.onsubmit=e=>{
          e.preventDefault()
          let f=new FormData(form),title=f.get('name').trim(),choices=f.getAll('choice').map(s=>s.trim())
          if(!title||type.value==='0'&&(choices.includes('')||new Set(choices).size!==3)){form.querySelector('p').textContent=t('请输入有效题干和不同选项。','Please provide a prompt and distinct options.');return}
          let item=q||{id:'m'+(S.custom.length+1),task:current().id}
          if(q&&done(q.id)&&!confirm(t('清除该题的回答和评分？','Clear the response and assessment for this item?')))return
          Object.assign(item,{title,type:+type.value,sid:f.get('sid'),criteria:f.get('criteria').trim(),choices,answer:+f.get('answer')})
          delete item.why;delete item.reading
          if(!q){S.custom.push(item);figures.push(item);current().items.push(item.id)}
          else delete S.answers[item.id]
          p.close();redraw(false)
        }
      })
  }
  function teach(){
    let u=current()
    return '<div class="xpGrid"><aside class="xpBox"><h3>'+t('课程与试卷','Courses and papers')+'</h3>'+btn('new','＋ '+t('创建课程','New course'),'','primary')+'<p class="hint">'+t('本版不含内置题库。教师与学生使用同一设备，无账号隔离。','No bundled question bank. Teachers and students share local records without accounts.')+'</p><select aria-label="Course" id="xpCourse">'+S.courses.map(x=>option(x.id,(x.syllabus?x.syllabus:'★')+' · '+b(x.title),u.id)).join('')+'</select><p>'+btn('clone',t('复制当前课程','Duplicate unit'))+'</p></aside><section class="xpBox xpPage"><div class="xpKicker">'+E(heading(u))+'</div><h2>'+txt(u.title)+'</h2><p>'+txt(u.brief)+'</p><div class="row">'+btn('task',t('练习与评分','Practice and assess'),u.id)+(!u.syllabus?btn('course',t('编辑课程','Edit course'))+btn('add',t('添加题目','Add prompt'),'','primary'):'')+'</div>'+
    qs(u).map((q,i)=>'<div class="xpCard"><p><b>'+(i+1)+' · '+types[q.type]+'</b>　'+txt(q.title)+'</p>'+(q.sid?'<small>'+txt(source(q.sid)?.title)+'</small><br>':'')+(!u.syllabus?btn('edit',t('编辑题目','Edit prompt'),q.id)+' ':'')+btn('page',t('查看作答','Assess'),i)+'</div>').join('')+'<div class="row xpBottom">'+exportsFor('paper',t('导出空白试卷','Export blank paper'))+exportsFor('response',t('导出作答','Export work'))+'</div></section></div>'
  }
  function output(kind,format){
    let u=current(),row
    if(kind==='log')row=[[original(),t('时间','Date'),t('结果','Result')],...S.log.map(r=>[r.key,new Date(r.at).toLocaleString(),r.pass==null?t('开放题','Open'):r.pass?'✓':'×'])]
    else{
      let include=kind==='response'
      row=[[b(u.title),[original(),heading(u)].filter(Boolean).join('\n'),include?t('回答与评阅','Responses and marks'):t('评价','Assessment')]]
      pages(u).forEach((q,i)=>{
        let a=work(q.id)
        let task=[q.sid&&sourceText(q.sid),b(q.title),q.reading,q.type===5&&b(u.extension),q.type===5&&(u.refs||[]).map(sourceText).join('\n'),q.type===0&&q.choices.map((c,k)=>'ABC'[k]+'. '+b(c)).join('   '),suggest[q.type]].filter(Boolean)
        let value=include?[q.type===0&&Number.isInteger(a.pick)?b(q.choices[a.pick]):a.text,q.type===0?[t('答案 ','Key ')+b(q.choices[q.answer]),b(q.why),q.answerRef].filter(Boolean).join('\n'):t('自评 ','Self ')+score(a.self)+t('　教师 ','  Teacher ')+score(a.teacher),a.feedback].filter(Boolean).join('\n'):q.type===0?t('单选','Single choice'):rubric(q).join(' · ')+' (0–2)'
        row.push([i+1+' · '+types[q.type],task.join('\n'),value])
      })
    }
    A.exportFile('History-Atlas-'+kind+'-'+u.id,row,format)
  }
  function redraw(top){
    if(!tasks().length){
      root.innerHTML='<div class="xp"><section class="xpBox"><h2>'+t('自建课程','My courses')+'</h2><p>'+t('公开版不含预置题库、史料和教师答案。请使用自编内容。课程及作答保存在本机，使用同一浏览器的人可以查看。','No question bank, source collection or answer key is bundled. Create your own material. Other users of this browser may see your courses and responses.')+'</p>'+btn('new',t('创建课程','New course'),'','primary')+'</section></div>'
      return
    }
    let prev=root.querySelector('.xpList')
    if(prev)listPos=prev.scrollTop
    let y=root.scrollTop
    root.innerHTML='<div class="xp"><div class="xpHead"><div class="xpIntro"><h1>'+t('考试与教学','Teaching & practice')+'</h1><div class="hint">'+original()+'</div></div><div class="row">'+['work','progress','teach'].map((x,i)=>btn('view',labels[i],x,S.view===x?'primary':'')).join('')+(S.view==='work'?btn('browse',t('目录','Units'),'','xpPhone'):'')+'</div></div>'+(S.view==='teach'?teach():S.view==='progress'?progress():practice())+'</div>'
    const next=root.querySelector('.xpList')
    if(next)next.scrollTop=listPos
    root.scrollTop=top?0:y
    A.save()
  }
  root.oninput=e=>{
    let el=e.target,key=el.dataset.field
    if(el.id==='xpSearch'){query=el.value;root.querySelector('.xpList').innerHTML=list();return}
    if(key){let a=work(question().id);a[key]=el.value;if(key==='text'){a.submitted=false;delete a.self;delete a.teacher;root.querySelectorAll('[data-grade]').forEach(x=>x.value='');let summ=root.querySelector('.xpMark')?.closest('details')?.querySelector('summary');if(summ)summ.textContent=t('评分量表 · 草稿已修改，请重新评阅','Assessment rubric · Revised, please reassess')};A.save()}
  }
  root.onchange=e=>{
    const el=e.target
    if(el.id==='xpFilter'){filter=el.value;listPos=0;let box=root.querySelector('.xpList');box.innerHTML=list();box.scrollTop=0}
    if(el.id==='xpCourse'){select(el.value,0,'teach');redraw(true)}
    if(el.dataset.grade){
      let a=work(question().id),key=el.dataset.grade
      ;(a[key]??=[])[+el.dataset.pos]=el.value===''?null:+el.value
      let summary=el.closest('details').querySelector('summary')
      summary.textContent=t('评分量表 · 自评 ','Assessment rubric · Self ')+score(a.self)+t(' / 教师 ',' / Teacher ')+score(a.teacher);A.save()
    }
  }
  root.onclick=e=>{
    const el=e.target.closest('[data-do]')
    if(!el)return
    if(el.dataset.do==='new')return editCourse()
    let {do:act,val:v}=el.dataset,u=current(),q=question(),a=work(q.id),top=false
    switch(act){
      case 'view':S.view=v;top=true;break
      case 'browse':open=!open;break
      case 'task':select(v);top=true;open=false;break
      case 'page':select(u.id,+v);top=true;break
      case 'source':return A.go('lab',v)
      case 'cite':{
        a.step1=[a.step1,sourceText(v)].filter(Boolean).join('\n')
        let entry=root.querySelector('[data-field=step1]')
        entry.value=a.step1
        entry.closest('details').open=true
        A.toast(t('已追加至提纲的证据栏。','Added to evidence in your plan.'))
        A.save()
        return
      }
      case 'next':
        if(S.page<pages(u).length-1)S.page++
        else select(tasks()[(tasks().indexOf(u)+1)%tasks().length].id)
        top=true;break
      case 'pick':a.pick=+v;a.submitted=false;break
      case 'submit':
        if(q.type===0?!Number.isInteger(a.pick):!a.text?.trim())return A.toast(t('请先作答。','Enter a response first.'))
        if(done(q.id))return A.toast(t('已记录。','Already recorded.'))
        a.submitted=true
        if(q.type===0)a.miss=a.pick!==q.answer
        S.log.push({key:q.id,at:Date.now(),pass:q.type===0?!a.miss:null})
        A.toast(q.type===0?(a.miss?t('已加入错题本','Added to missed items'):t('回答正确','Correct')):t('已记录，待人工评阅。','Recorded for human review.'))
        break
      case 'outline':a.text=[a.text,...[0,1,2,3].map(i=>a['step'+i])].filter(Boolean).join('\n\n');a.submitted=false;delete a.self;delete a.teacher;break
      case 'star':a.star=!a.star;break
      case 'review':jump(v);top=true;break
      case 'course':return editCourse(u)
      case 'add':return editPrompt()
      case 'edit':return editPrompt(lookup(v))
      case 'clone':{
        let c={id:'c'+(S.courses.length+1),title:b(u.title)+t('（副本）',' (copy)'),brief:b(u.brief),criteria:u.criteria,items:[],refs:u.refs,extension:u.extension}
        for(let it of qs(u)){
          let item={...it,id:'m'+(S.custom.length+1),task:c.id}
          c.items.push(item.id);S.custom.push(item);figures.push(item)
        }
        S.courses.push(c);select(c.id,0,'teach');top=true;break
      }
      case 'export':return output(v,el.parentElement.querySelector('select').value)
      default:return
    }
    redraw(top)
  }
  redraw(true)
}
})()
