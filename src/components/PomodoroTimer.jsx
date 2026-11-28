import React, { useEffect, useRef, useState } from 'react';
import { Pause, Play, RotateCcw, Timer } from 'lucide-react';
import { recordLearningActivity, recordStudySession } from '../services/activity';
import { formatTimer } from '../utils/timer';

export default function PomodoroTimer({ notify = () => {} }) {
  const [seconds, setSeconds] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  const startedAt = useRef(null);
  useEffect(() => {
    if (!running) return undefined;
    const interval = setInterval(() => setSeconds(value => Math.max(0, value - 1)), 1000);
    return () => clearInterval(interval);
  }, [running]);
  useEffect(() => {
    if (seconds !== 0 || !running) return;
    const finish = async () => {
      const started = startedAt.current || new Date(Date.now() - 25 * 60 * 1000);
      const userId = globalThis.__learnsphereUserId;
      if (userId) {
        await recordStudySession({ userId, startedAt: started.toISOString(), endedAt: new Date().toISOString(), minutes: 25, kind: 'pomodoro' });
        await recordLearningActivity({ userId, minutes: 25 });
      }
      setRunning(false); startedAt.current = null; notify('Pomodoro complete — 25 minutes logged');
    };
    finish();
  }, [seconds, running, notify]);
  const toggle = () => { if (!running) startedAt.current = new Date(); setRunning(value => !value); };
  const reset = () => { setRunning(false); startedAt.current = null; setSeconds(25 * 60); };
  return <section className="panel pomodoro"><div className="pomodoro-icon"><Timer size={19}/></div><div className="pomodoro-copy"><div className="eyebrow">Focused study</div><h3>Pomodoro session</h3><span>Study for 25 minutes, then take a short break.</span></div><strong className="pomodoro-clock">{formatTimer(seconds)}</strong><div className="pomodoro-actions"><button className="primary" onClick={toggle}>{running ? <Pause size={15}/> : <Play size={15}/>} {running ? 'Pause' : 'Start'}</button><button className="secondary" onClick={reset} title="Reset timer"><RotateCcw size={15}/></button></div></section>;
}
