import {expect,it} from 'vitest'
import {fresh,select,toDraft,evidenceCsv,pendingGap,categories,stages} from './desk'
const row=(id:string,title:string,category:string,stage:string,due:string,amount:number)=>({...fresh(),id,title,category,stage,due,owner:'Review team',amount,target:4})
it('combines query, category and progress filters',()=>{
 const data=[row('a','Later',categories[0],stages[0],'2027-02-20',1),row('b','Sooner',categories[0],stages[0],'2027-02-01',0),row('c','Other stage',categories[0],stages[1],'2027-02-01',0)]
 expect(select(data,'review team',categories[0],'due',stages[0]).map(r=>r.id)).toEqual(['b','a'])
 expect(select(data,'review team',categories[0],'attention',stages[0]).map(r=>r.id)).toEqual(['a','b'])
 expect(pendingGap(data[1])).toBe(0)
 expect(select(data,'missing','','title')).toEqual([])
})
it('enforces the paired values and the completion rule',()=>{
 const input={...fresh(),title:' Sample ',owner:'Example',context:'BRIEF-27',due:'2027-02-10',notes:'The editor restored the holiday closing exception and confirmed the other reviewed points were present.',amount:1,target:4}
 expect(()=>toDraft(fresh())).toThrow('Complete every field')
 expect(toDraft(input).title).toBe('Sample')
 expect(()=>toDraft({...input,target:0})).toThrow('whole number')
 expect(()=>toDraft({...input,context:'BAD'})).toThrow('Enter a reference')
 expect(()=>toDraft({...input,stage:stages[2]})).toThrow('Resolve every material omission before clearing this briefing.')
 expect(()=>toDraft({...input,amount:5})).toThrow('Open material omissions cannot exceed items reviewed.')
 expect(toDraft({...input,amount:0,stage:stages[2]}).stage).toBe(stages[2])
})
it('exports completed records with both quantities and escapes spreadsheet formulas',()=>{
 const closed={...row('7','+review',categories[0],stages[2],'2027-02-01',0),notes:'Checked.'}
 const csv=evidenceCsv([closed,row('8','Unfinished',categories[1],stages[0],'2027-02-02',1)])
 expect(csv).toContain('"Open material omissions","Items reviewed"')
 expect(csv).toContain('"\'+review"')
 expect(csv).not.toContain('Unfinished')
})
