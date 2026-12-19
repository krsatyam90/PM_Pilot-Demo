export function brief(text, mode) {
  const lines = [...new Set(text.split(/\n+|(?<=[.!?])\s+/).map(x=>x.replace(/^\s*[-*•]?\s*/,'').trim()).filter(Boolean))]
  const risks = [], actions = [], changes = []
  for(const [i,line] of lines.entries()){
    const item = '• '+line+'  ['+(i+1)+']'
    if(/\b(block\w*|overdue|at risk|delay\w*|pending|short|failed|limit|missed|waiting)\b/i.test(line)) risks.push(item)
    else if(/\b(will|by|needs? to|next|scheduled|deadline|should|must|follow up|action)\b/i.test(line)) actions.push(item)
    else changes.push(item)
  }
  const group = (name,items)=>name+'\n'+(items.join('\n')||'No matching line. Check the original notes.')
  if(mode==='risk') return group('Possible risks to verify',risks)+'\n\nReview question\nWhich of these still affects the next milestone? Confirm the owner before escalating.'
  const sections = mode==='meeting' ? [['Action candidates',actions],['Discussion',changes],['Open questions',risks]] : [['Updates',changes],['Possible blockers',risks],['Next steps',actions]]
  return sections.map(s=>group(...s)).join('\n\n')
}
