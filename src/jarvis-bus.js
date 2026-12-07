(() => {
  const events=new Map(),state=new Map();
  const bus={
    on(name,fn){if(typeof fn!=='function')return()=>{};if(!events.has(name))events.set(name,new Set());events.get(name).add(fn);return()=>bus.off(name,fn)},
    once(name,fn){const dispose=bus.on(name,value=>{dispose();fn(value)});return dispose},
    off(name,fn){events.get(name)?.delete(fn)},
    emit(name,value){for(const fn of [...(events.get(name)||[])])try{fn(value)}catch(error){console.error('JarvisBus listener failed',error)}},
    getState(name){return state.get(name)},
    setState(name,value){state.set(name,value);bus.emit(`state:${name}`,value);bus.emit('state',Object.fromEntries(state));return value},
    select(name,selector,fn){let prior=selector(bus.getState(name));return bus.on(`state:${name}`,value=>{const next=selector(value);if(!Object.is(prior,next)){prior=next;fn(next)}})}
  };
  window.JarvisBus=Object.freeze(bus);
})();
