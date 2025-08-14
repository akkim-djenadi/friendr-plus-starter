import React, { useEffect, useRef, useState } from 'react';
import { io } from 'socket.io-client';

const socket = io(window.location.origin, { transports: ['websocket'] });

export default function App() {
  const [messages, setMessages] = useState([]);
  const inputRef = useRef();

  useEffect(() => {
    socket.on('connect', () => {
      setMessages(m => [...m, { id: 'system', text: 'Connecté au chat 🎧', at: Date.now() }]);
    });
    socket.on('chat:message', (msg) => {
      setMessages(m => [...m, msg]);
    });
    return () => {
      socket.off('connect');
      socket.off('chat:message');
    }
  }, []);

  const send = () => {
    const text = inputRef.current.value.trim();
    if (!text) return;
    socket.emit('chat:message', text);
    inputRef.current.value = '';
  };

  return (
    <div className="container">
      <div className="card">
        <h1>Friendr+ (Starter)</h1>
        <p>
          Ceci est une démo ultra simple : <strong>chat temps réel</strong> avec Socket.io. 
          Ouvre la page dans 2 onglets pour tester.
        </p>
        <div className="row" style={{marginTop:12}}>
          <div className="col">
            <div className="messages">
              {messages.map((m, i) => (
                <div key={i} style={{margin:'6px 0'}}>
                  <span style={{opacity:.7, fontSize:12}}>{new Date(m.at).toLocaleTimeString()}</span>
                  <div><strong>{m.id.slice(0,6)}</strong>: {m.text}</div>
                </div>
              ))}
            </div>
            <div style={{display:'flex', gap:8, marginTop:8}}>
              <input ref={inputRef} placeholder="Écris un message..." onKeyDown={(e)=>{ if(e.key==='Enter') send(); }} />
              <button onClick={send}>Envoyer</button>
            </div>
          </div>
          <div className="col">
            <h3>Ce que tu as déjà 👇</h3>
            <ul>
              <li>Serveur Express + route <code>/health</code></li>
              <li>WebSocket (Socket.io) prêt</li>
              <li>Front React (Vite)</li>
              <li>Build & service statique en prod</li>
            </ul>
            <h3>Étapes suivantes</h3>
            <ol>
              <li>Ajouter pages: swipe, profils, événements</li>
              <li>Brancher Postgres + Stripe</li>
              <li>Interface d’admin sécurisée</li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}
