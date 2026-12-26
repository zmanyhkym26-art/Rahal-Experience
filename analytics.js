// One JSON profile per language; the caller supplies local calendar dates.
(function (root) {
  'use strict';
  const intervals = [1, 3, 7, 14, 30];

  // UTC arithmetic on civil date labels avoids DST and host-zone shifts.
  function shift(day, days) {
    const date = new Date(day + 'T00:00:00Z');
    date.setUTCDate(date.getUTCDate() + days);
    if (date.getUTCFullYear() < 0 || date.getUTCFullYear() > 9999) return null;
    return date.toISOString().slice(0, 10);
  }

  function validDay(day) {
    if (typeof day !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(day)) return false;
    const date = new Date(day + 'T00:00:00Z');
    return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === day;
  }

  function valid(input) {
    return input && [input.id, input.event, input.skill].every(x => typeof x === 'string' && x.trim()) &&
      typeof input.correct === 'boolean' && typeof input.support === 'boolean' &&
      (root.Rewards.isLearning(input.kind) || ['game', 'placement', 'exam'].includes(input.kind)) &&
      ['recall', 'understand', 'apply'].includes(input.evidence) && validDay(input.day);
  }

  function fresh() {
    return {
      xp: 0, practice: 0, stars: 0, records: {}, events: {}, lastDay: '',
      activeDay: '', today: 0, streak: 0, recent: []
    };
  }

  function record(p, input) {
    if (!valid(input) || input.day < p.lastDay || p.events['@' + input.event]) {
      return {xp: 0, practice: 0, independent: false};
    }
    const {id, event, day} = input;
    p.lastDay = day;
    p.events['@' + event] = true;
    if (!Object.hasOwn(p.records, id)) {
      Object.defineProperty(p.records, id, {
        value: {independent: false, stage: 0, due: null, retained: false},
        enumerable: true, configurable: true, writable: true
      });
    }
    const r = p.records[id];
    const result = root.Rewards.award(r, input);
    p.xp += result.xp;
    p.practice += result.practice;
    if (result.xp) p.stars += 3;
    if (result.practice) r.practiceDay = day;
    if (input.correct && r.successDay !== day) noteSuccess(p, r, day);
    if (!root.Rewards.isLearning(input.kind)) return result;

    noteSkill(r, input, result.independent);
    noteLearning(p, r, input, result.independent);

    return result;
  }

  function noteSuccess(p, r, day) {
    if (p.activeDay !== day) {
      p.streak = p.activeDay === shift(day, -1) ? p.streak + 1 : 1;
      p.activeDay = day;
      p.today = 0;
    }
    p.today++;
    r.successDay = day;
  }

  // One item owns the award; each mode owns its own schedule and evidence.
  const domains='recognition recall listening speaking writing spelling reading grammar comprehension application transfer retention'.split(' ');
  const canonical=k=>({vocab:'recognition',characters:'recognition',sentences:'grammar',pinyin:'spelling'})[k]||k;
  const causes='meaning spelling script tone order listen detail context voice support legacy'.split(' ');
  function skillState(skill,level){return {skill,level,independent:false,errors:0,hints:0,pending:true,misses:0,
    due:null,stage:0,retained:false,observed:'',proofDays:0,reason:'',last:'',aided:false,checks:0,anchor:''}}
  function noteSkill(r,input,independent){
    const {skill,day,correct,support,level=1,cause='meaning'}=input;
    const list=r.skills??=[];
    let entry=list.find(e=>e.skill===skill);
    if(!entry){entry=skillState(skill,level);list.push(entry)}
    entry.checks++;entry.last=day;entry.aided=input.hinted??support;
    if(!correct){entry.errors++;entry.misses++;entry.reason=cause}
    if(entry.aided)entry.hints++;
    if(support){if(!entry.reason)entry.reason='support'}
    if(independent){
      entry.independent=true;entry.misses=0;entry.reason='';
      if(entry.observed!==day){entry.observed=day;entry.proofDays++}
    }
    entry.pending=!independent;
    if((!entry.due&&independent)||(entry.due&&day>=entry.due))entry.anchor=day;
    schedule(entry,day,independent);r.latestSkill=skill;
    sync(r);
  }
  function sync(r){
    // Compatibility projection, never used as evidence for an individual skill.
    const first=r.skills.filter(x=>x.due).sort((x,y)=>x.due.localeCompare(y.due))[0];
    r.stage=first?.stage??0;r.due=first?.due??null;r.retained=r.skills.some(x=>x.retained&&!x.pending);
    r.pending=r.skills.some(x=>x.pending);r.misses=Math.max(...r.skills.map(x=>x.misses));
  }
  function migrate(p){
    for(const [id,r] of Object.entries(p.records)){
      if(!r.skills)continue;
      const old=r.skills;
      const mapSkill=k=>id.endsWith('-convo')?'application':id.endsWith('-compre')?'comprehension':canonical(k);
      r.skills=old.map(x=>{
        const skill=mapSkill(x.skill),item=skillState(skill,skill==='writing'&&id.includes(':w:')?3:1);
        const latest=x.skill===r.latestSkill,proven=x.independent;
        const pending=!proven||(latest?r.pending:x.errors>0||x.hints>0);
        Object.assign(item,{errors:x.errors,hints:x.hints,checks:Math.max(x.errors,x.hints,1)+Number(proven),last:p.lastDay,
          independent:proven,pending,misses:pending?Math.min(x.errors,latest?r.misses||0:x.errors):0,
          reason:pending?'legacy':'',aided:latest&&r.lastSupport,observed:proven?r.successDay:'',proofDays:proven?1:0});
        if(proven){
          // Only a single-skill legacy schedule can be attributed unambiguously.
          const clear=old.length===1;
          item.stage=clear?r.stage:0;
          item.due=clear?r.due:shift(item.observed,1);
          item.retained=clear&&r.retained;
          item.anchor=clear?shift(item.due,-intervals[item.stage]):item.observed;
          if(clear&&item.retained){item.proofDays=2;item.checks=Math.max(item.checks,item.hints+2,item.errors+2)}
          if(!item.pending)item.last=item.observed;
        }
        return item;
      });r.latestSkill=mapSkill(r.latestSkill);sync(r);
    }
  }
  function tasks(p,day){
    if(!validDay(day)||day<p.lastDay)return [];
    const list=[];
    for(const [id,r] of Object.entries(p.records))for(const x of r.skills||[]){
      const due=!!x.due&&x.due<=day;
      if(due||x.pending)list.push({id,skill:x.skill,level:x.level,due,when:x.due,misses:x.misses,cause:x.reason,pending:x.pending});
    }
    return list.sort((a,b)=>Number(b.due)-Number(a.due)||(a.due?a.when.localeCompare(b.when):0)||b.misses-a.misses||b.level-a.level||a.id.localeCompare(b.id));
  }
  function profile(p,day){
    const block=()=>({tested:0,first:0,secure:0,errors:0,hints:0,checks:0,open:0,causes:{}});
    const stats=Object.fromEntries(domains.map(k=>[k,block()]));
    for(const r of Object.values(p.records))for(const e of r.skills||[]){
      const k=canonical(e.skill);if(!domains.includes(k))continue;
      const t=stats[k];t.tested++;t.errors+=e.errors;t.hints+=e.hints;t.checks+=e.checks;
      if(e.independent)t.first++;
      if(e.reason)t.causes[e.reason]=(t.causes[e.reason]||0)+1;
      if(e.pending||e.due&&e.due<=day)t.open++;
      const onTime=e.retained&&!e.pending&&e.due>day&&day>=p.lastDay;
      if(e.proofDays>=2&&onTime)t.secure++;
      if(e.independent){const ret=stats.retention;ret.tested++;if(e.retained)ret.first++;if(onTime)ret.secure++;if(e.due<=day)ret.open++}
    }return stats;
  }
  function noteLearning(p,r,{id,support,correct,evidence},independent){
    p.recent=[id,...p.recent.filter(other=>other!==id)].slice(0,8);
    r.lastSupport=r.skills.find(e=>e.skill===r.latestSkill).aided;
    if(correct)r.completed=true;
    if(independent){r.independent=true;r.evidence??=evidence}
  }

  // A review label never bypasses the date gate. A due lapse affects current
  // retention only; it cannot undo an earlier independent accomplishment.
  function schedule(r, day, independent) {
    if (!r.due && independent) {
      r.due = shift(day, intervals[0]);
    } else if (r.due && day >= r.due) {
      r.retained = independent;
      r.stage = independent ? Math.min(r.stage + 1, intervals.length - 1) : 0;
      r.due = shift(day, intervals[r.stage]);
    }
  }

  function bySkill(rows) {
    const totals = new Map();
    for (const row of rows) {
      for (const {skill, independent, errors, hints} of row.skills || []) {
        if (!totals.has(skill)) totals.set(skill, {skill, total: 0, independent: 0, errors: 0, hints: 0});
        const tally = totals.get(skill);
        tally.total++;
        if (independent) tally.independent++;
        tally.errors += errors;
        tally.hints += hints;
      }
    }
    return [...totals.values()];
  }

  function reviewLists(p,day,rollback){
    const list=rollback?[]:tasks(p,day);
    const ids=a=>[...new Set(a.map(x=>x.id))];
    return {due:ids(list.filter(t=>t.due)),repeat:ids(list.filter(t=>t.misses>=2)),queue:ids(list),weak:[...new Set(list.filter(x=>x.pending).map(x=>x.skill))]};
  }

  function summary(p, day) {
    const rows = Object.values(p.records);
    const rollback = !validDay(day) || day < p.lastDay;
    const active = !rollback && p.activeDay === day;
    const recent = p.recent.map(id => p.records[id]);
    const wins = recent.filter(r => !r.pending).length;
    const hints = recent.filter(r => r.lastSupport).length;
    const rate = wins / (recent.length || 1);
    const difficulty = wins >= 6 && rate >= 0.875 ? 3 : wins >= 3 && rate >= 0.75 ? 2 : 1;
    const mastered = rows.filter(r => r.independent);
    return {
      xp: p.xp, practice: p.practice, stars: p.stars,
      mastered: mastered.length, completed: rows.filter(r => r.completed).length,
      recall: mastered.filter(r => r.evidence === 'recall').length,
      understand: mastered.filter(r => r.evidence === 'understand').length,
      retained: mastered.filter(r => r.retained).length,
      skills: bySkill(rows), ...reviewLists(p, day, rollback),
      difficulty, hintHeavy: hints >= 2 && hints * 2 >= recent.length,
      today: active ? p.today : 0,
      streak: !rollback && (active || p.activeDay === shift(day, -1)) ? p.streak : 0
    };
  }

  root.Analytics = {fresh, record, summary, shift, tasks, profile, domains, causes, migrate};
  if (typeof module === 'object' && module.exports) {
    require('./rewards.js');
    module.exports = root.Analytics;
  }
})(globalThis);