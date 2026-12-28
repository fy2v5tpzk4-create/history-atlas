(()=>{
const A=AT,E=A.esc;
function zip(files){
 let te=new TextEncoder(),out=[],dir=[],len=0;
 const u=(n,i=4)=>Array.from({length:i},(_,k)=>(n>>>(8*k))&255),s=n=>u(n,2);
 for(let [name,txt] of Object.entries(files)){
 let n=te.encode(name),d=te.encode(txt),crc=-1;for(let x of d){crc^=x;for(let j=8;j--;)crc=(crc>>>1)^((crc&1)?0xedb88320:0)}
 let h=[...s(20),0,0,0,0,0,0,33,0,...u(~crc),...u(d.length),...u(d.length),...s(n.length),0,0];
 let rec=new Uint8Array([...u(0x04034b50),...h,...n]);out.push(rec,d);
 dir.push(...u(0x02014b50),...s(20),...h,...Array(10).fill(0),...u(len),...n);len+=rec.length+d.length
 }
 let count=s(Object.keys(files).length);
 return new Blob([...out,new Uint8Array([...dir,...u(0x06054b50),0,0,0,0,...count,...count,...u(dir.length),...u(len),0,0])],{type:'application/vnd.openxmlformats-officedocument.wordprocessingml.document'})
}
A.exportFile=(base,rows,format)=>{
 const f=base+'.'+format;
 if(format==='json')return A.download(f,JSON.stringify(rows,null,2),'application/json');
 if(format==='csv')return A.download(f,'\ufeff'+rows.map(r=>r.map(x=>'"'+String(x??'').replace(/^([\s]*[=+@-])/,"'$1").replace(/"/g,'""')+'"').join(',')).join('\r\n'),'text/csv;charset=utf-8');
 if(format==='docx')return A.download(f,zip({'[Content_Types].xml':'<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>','_rels/.rels':'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>','word/document.xml':'<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>'+rows.map(r=>r.join('  |  ').split('\n').map(v=>'<w:p><w:r><w:t xml:space="preserve">'+E(v)+'</w:t></w:r></w:p>').join('')).join('')+'</w:body></w:document>'}));
 let h='<!doctype html><meta charset="UTF-8"><title>'+E(base)+'</title><style>body{font:14px/1.6 sans-serif}table{width:100%;border-collapse:collapse}td,th{border:1px solid #999;text-align:left;vertical-align:top;padding:8px;white-space:pre-wrap;overflow-wrap:anywhere}tr{break-inside:avoid}</style><h2>'+E(base)+'</h2><table>'+rows.map((r,i)=>'<tr>'+r.map(x=>i?'<td>'+E(x)+'</td>':'<th>'+E(x)+'</th>').join('')+'</tr>').join('')+'</table>';
 if(format==='pdf'){let w=window.open('','_blank');if(!w)return A.toast(A.t('请允许打印窗口','Allow popups to print'));w.document.write(h);w.document.close();w.focus();w.print()}else A.download(f,h,'text/html;charset=utf-8')
}
})();
