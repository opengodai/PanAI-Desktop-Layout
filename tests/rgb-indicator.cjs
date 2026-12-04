// SPDX-License-Identifier: GPL-3.0-or-later
// Copyright (C) 2026 OpenGodAI contributors
const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
let time=0,tick,removed=0,clicked,disconnected=0,plays=0;const dot={style:null,get_style(){return this.style;},set_style(v){this.style=v;},get_stage:()=>true};
const context={playStarChain:function(){plays++;},GLib:{get_monotonic_time:()=>time,SOURCE_CONTINUE:true,PRIORITY_DEFAULT:0,timeout_add(_p,ms,fn){assert.equal(ms,33);tick=fn;return 1;},Source:{remove(){removed++;}}},Main:{sessionMode:{},panel:{statusArea:{activities:{_clickGesture:{connect(name,fn){assert.equal(name,'recognize');clicked=fn;return 8;},disconnect(id){assert.equal(id,8);disconnected++;}},get_first_child:()=>({get_children:()=>[{_dot:dot,expansion:1}]})}}}}};
vm.createContext(context);vm.runInContext(fs.readFileSync('extension/rgb-indicator.js','utf8').replace(/^import .*;\n/gm,'').replaceAll('export function ','function ').replaceAll('export const ','const ')+'\nglobalThis.api={spectrumRgb,installRgbIndicator,COLOR_STOPS};',context);
let onDestroy;
const content = context.Main.panel.statusArea.activities.get_first_child();
const gesture = context.Main.panel.statusArea.activities._clickGesture;
gesture.connectObject = (name, fn, owner) => {
    assert.equal(owner, content);
    gesture.connect(name, fn);
};
gesture.disconnectObject = owner => {
    assert.equal(owner, content);
    gesture.disconnect(8);
};
content.connect = (name, fn) => {
    assert.equal(name, 'destroy');
    onDestroy = fn;
    return 9;
};
content.disconnect = id => { assert.equal(id, 9); onDestroy = null; };
context.Main.panel.statusArea.activities.get_first_child = () => content;
assert.equal(context.api.COLOR_STOPS.length,12);assert.equal(new Set(context.api.COLOR_STOPS.map(c=>c.join(','))).size,12);for(let i=0;i<12;i++)assert.deepEqual(Array.from(context.api.spectrumRgb(i/12)),Array.from(context.api.COLOR_STOPS[i]));
const colors=new Set();for(let i=0;i<360;i++){const c=Array.from(context.api.spectrumRgb(i/360));assert(c.every(v=>Number.isInteger(v)&&v>=0&&v<=255));colors.add(c.join(','));}assert.equal(colors.size,360);
const cleanup=context.api.installRgbIndicator();clicked();assert.equal(plays,1);const first=dot.style;time=.8e6;tick();assert.notEqual(dot.style,first);assert(dot.style.includes('background-color: rgb('));assert(!dot.style.includes('background-gradient'));time=3e6;tick();assert.notEqual(dot.style,first);context.Main.sessionMode.isLocked=true;const previous=dot.style;time=6e6;tick();assert.equal(dot.style,previous);cleanup();cleanup();assert.equal(dot.style,null);assert.equal(removed,1);assert.equal(disconnected,1);
assert.equal(onDestroy, null);
const stopAfterDestroy = context.api.installRgbIndicator({clickEffect: false});
onDestroy();
assert.equal(removed, 2);
stopAfterDestroy();
assert.equal(removed, 2);
console.log('PASS: RGB bounds, color cycle, locked session pause, timer cleanup on disable and actor destruction, style restoration');
