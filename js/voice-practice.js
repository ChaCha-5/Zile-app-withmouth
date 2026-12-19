// Optional listen-and-compare. A recording stays in memory only until this card closes.
(function(g){
  'use strict';
  let stream=null,recorder=null,recording=null,timer=null,control=null,sequence=0;
  function stopTracks(s){s?.getTracks().forEach(track=>track.stop());}
  function reset(){
    sequence++;
    clearTimeout(timer);
    if(recorder){
      recorder.onstop=recorder.ondataavailable=recorder.onerror=null;
      if(recorder.state!=='inactive')recorder.stop();
    }
    stopTracks(stream);
    if(control){
      const player=control.parentElement?.querySelector('audio');
      if(player){player.pause();player.removeAttribute('src');player.hidden=true;}
      control.disabled=false;control.textContent='อัดเสียงของฉัน';
    }
    if(recording)URL.revokeObjectURL(recording);
    recorder=stream=recording=control=null;
  }
  function supported(){return typeof g.MediaRecorder==='function' && !!navigator.mediaDevices?.getUserMedia && g.isSecureContext;}
  async function toggle(btn,toast){
    if(recorder?.state==='recording'){clearTimeout(timer);recorder.stop();return;}
    reset();
    if(!supported())return toast('เบราว์เซอร์นี้ไม่รองรับการบันทึกเสียง');
    const id=sequence;
    const player=btn.parentElement.querySelector('audio');
    g.ZileAudio.stop();
    control=btn;btn.disabled=true;btn.textContent='กำลังเปิดไมค์';
    try{
      const current=await navigator.mediaDevices.getUserMedia({audio:true});
      if(id!==sequence || !btn.isConnected || document.hidden || g.ZileStore.getState().settings.quiet){
        stopTracks(current);return;
      }
      stream=current;
      recorder=new MediaRecorder(current);
      const parts=[];
      recorder.ondataavailable=e=>{if(e.data.size)parts.push(e.data);};
      recorder.onerror=()=>{if(id===sequence){reset();toast('อัดเสียงไม่สำเร็จ ลองอีกครั้งได้');}};
      recorder.onstop=()=>{
        stopTracks(current);
        if(id!==sequence)return;
        clearTimeout(timer);
        const type=recorder.mimeType||parts[0]?.type;
        recorder=stream=null;
        btn.textContent='อัดใหม่';
        if(!parts.length)return toast('ไม่มีข้อมูลเสียง ลองอัดอีกครั้ง');
        recording=URL.createObjectURL(new Blob(parts,{type}));
        player.src=recording;player.hidden=false;
        player.onplay=()=>g.ZileAudio.stop();
      };
      recorder.start();btn.disabled=false;btn.textContent='หยุดอัด';
      timer=setTimeout(()=>{if(id===sequence&&recorder?.state==='recording')recorder.stop();},8000);
    }catch(err){
      if(id!==sequence)return;
      reset();toast('ไมค์ไม่พร้อม คุณยังฝึกพูดตามเสียงตัวอย่างได้');
    }
  }
  function panel(){
    return supported()?`<details class="voice-practice"><summary>ฝึกพูดแล้วฟังเทียบ</summary>
      <p>ฟังตัวอย่างด้านบนแล้วลองพูดตาม อัดได้ 8 วินาที เสียงอยู่ในเครื่องและลบเมื่อออกจากการ์ด</p>
      <div><button type="button" class="btn btn-soft btn-sm" data-action="record">อัดเสียงของฉัน</button>
      <audio controls hidden aria-label="เสียงที่ฉันอัด"></audio></div></details>`:'';
  }
  g.addEventListener('pagehide',reset);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)reset();});
  document.addEventListener('toggle',e=>{if(e.target?.classList?.contains('voice-practice')&&!e.target.open)reset();},true);
  function pause(){
    if(recorder||control?.disabled)reset();
    else control?.parentElement?.querySelector('audio')?.pause();
  }
  g.ZileVoicePractice={reset,toggle,panel,pause};
})(window);
