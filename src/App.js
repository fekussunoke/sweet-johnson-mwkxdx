import { useState, useEffect, useRef } from "react";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  "https://bihgbkvzaeftgwgfdlsh.supabase.co",
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJpaGdia3Z6YWVmdGd3Z2ZkbHNoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzg1MTg2MjgsImV4cCI6MjA5NDA5NDYyOH0.54M5ecleHOGbtW_ot90Sug8muZJ1oBzsUKcKNmx_daU"
);

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Inter:wght@300;400;500;600;700&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --verde: #0a5c2e;
    --verde-claro: #1a7a40;
    --verde-bg: #e8f5ee;
    --verde-ultra: #a8d5b5;
    --vermelho: #e74c3c;
    --amarelo: #f39c12;
    --azul: #1a5c8a;
    --roxo: #4a1a8a;
    --cinza: #f0f2f5;
    --cinza-medio: #888;
    --branco: #fff;
    --texto: #222;
    --borda: #e0e0e0;
    --sombra: 0 2px 12px rgba(0,0,0,0.08);
  }

  body { font-family: 'Inter', sans-serif; background: var(--cinza); color: var(--texto); min-height: 100vh; }

  .app { max-width: 480px; margin: 0 auto; min-height: 100vh; background: var(--branco); position: relative; box-shadow: 0 0 40px rgba(0,0,0,0.15); }

  /* LOGIN */
  .login-bg { background: var(--verde); min-height: 100vh; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 24px; }
  .login-logo { font-family: 'Bebas Neue', sans-serif; font-size: 72px; color: #fff; letter-spacing: 4px; line-height: 1; }
  .login-sub { color: var(--verde-ultra); font-size: 13px; margin-top: 4px; margin-bottom: 32px; }
  .login-card { background: #fff; border-radius: 20px; padding: 28px; width: 100%; max-width: 400px; }
  .form-label { font-size: 12px; font-weight: 600; color: #555; margin-bottom: 6px; margin-top: 14px; display: block; text-transform: uppercase; letter-spacing: 0.5px; }
  .form-input { width: 100%; padding: 12px 14px; border: 1.5px solid var(--borda); border-radius: 10px; font-size: 15px; font-family: 'Inter', sans-serif; outline: none; transition: border-color 0.2s; background: #fafafa; }
  .form-input:focus { border-color: var(--verde); background: #fff; }
  .btn { width: 100%; padding: 14px; border: none; border-radius: 10px; font-size: 15px; font-weight: 600; cursor: pointer; transition: all 0.15s; font-family: 'Inter', sans-serif; margin-top: 14px; }
  .btn-primary { background: var(--verde); color: #fff; }
  .btn-primary:hover { background: var(--verde-claro); }
  .btn-outline { background: transparent; color: var(--verde); border: 1.5px solid var(--verde); }
  .btn-outline:hover { background: var(--verde-bg); }
  .btn-sm { width: auto; padding: 8px 16px; font-size: 13px; margin-top: 0; border-radius: 8px; }
  .btn-danger { background: var(--vermelho); color: #fff; }
  .btn-danger:hover { background: #c0392b; }
  .btn-azul { background: var(--azul); color: #fff; }
  .btn-roxo { background: var(--roxo); color: #fff; }
  .btn-cinza { background: #888; color: #fff; }
  .btn-amarelo { background: #7a3a1a; color: #fff; }
  .btn:disabled { opacity: 0.6; cursor: not-allowed; }
  .toggle-link { text-align: center; margin-top: 14px; font-size: 13px; color: var(--cinza-medio); }
  .toggle-link span { color: var(--verde); cursor: pointer; font-weight: 600; }

  /* HEADER */
  .header { background: var(--verde); padding: 16px 20px; display: flex; align-items: center; justify-content: space-between; }
  .header-back { color: #fff; font-size: 13px; cursor: pointer; background: none; border: none; font-family: 'Inter', sans-serif; }
  .header-title { color: #fff; font-weight: 700; font-size: 16px; }
  .header-action { color: var(--verde-ultra); font-size: 13px; cursor: pointer; background: none; border: none; font-family: 'Inter', sans-serif; font-weight: 600; }

  /* BANNER DO TIME */
  .banner { background: var(--verde); padding: 24px 20px 32px; text-align: center; }
  .banner-escudo { width: 80px; height: 80px; border-radius: 50%; border: 3px solid rgba(255,255,255,0.3); object-fit: cover; }
  .banner-escudo-placeholder { width: 80px; height: 80px; border-radius: 50%; background: rgba(255,255,255,0.15); display: flex; align-items: center; justify-content: center; font-size: 36px; border: 2px dashed rgba(255,255,255,0.3); cursor: pointer; margin: 0 auto; }
  .banner-nome { font-family: 'Bebas Neue', sans-serif; font-size: 28px; color: #fff; letter-spacing: 2px; margin-top: 8px; }
  .banner-cidade { color: var(--verde-ultra); font-size: 13px; margin-top: 2px; }
  .badge-papel { display: inline-block; background: rgba(255,255,255,0.2); color: #fff; border-radius: 20px; padding: 4px 12px; font-size: 12px; margin-top: 8px; }
  .banner-perfil-link { color: var(--verde-ultra); font-size: 13px; margin-top: 10px; cursor: pointer; background: none; border: none; font-family: 'Inter', sans-serif; }

  /* GRID MENU */
  .menu-section { padding: 16px 16px 8px; font-size: 13px; font-weight: 700; color: #555; text-transform: uppercase; letter-spacing: 1px; }
  .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; padding: 0 16px 16px; }
  .card { border-radius: 16px; padding: 20px; display: flex; flex-direction: column; align-items: center; justify-content: center; min-height: 100px; cursor: pointer; transition: transform 0.15s, box-shadow 0.15s; position: relative; border: none; }
  .card:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(0,0,0,0.15); }
  .card-emoji { font-size: 32px; }
  .card-titulo { color: #fff; font-weight: 700; font-size: 14px; margin-top: 8px; }
  .card-badge { position: absolute; top: 8px; right: 8px; background: var(--vermelho); color: #fff; border-radius: 10px; min-width: 20px; height: 20px; display: flex; align-items: center; justify-content: center; font-size: 10px; font-weight: 700; padding: 0 4px; border: 2px solid #fff; }

  /* SCROLL CONTAINER */
  .scroll-container { overflow-y: auto; height: calc(100vh - 60px); }
  .page { padding: 16px 16px 80px; }

  /* SECÇÃO */
  .sec-label { font-size: 11px; font-weight: 700; color: var(--cinza-medio); text-transform: uppercase; letter-spacing: 1px; margin: 20px 0 8px; }

  /* CARDS LISTAS */
  .list-card { background: #fff; border-radius: 12px; padding: 14px; margin-bottom: 8px; display: flex; align-items: center; gap: 10px; box-shadow: var(--sombra); border: 1px solid var(--borda); }
  .avatar { width: 44px; height: 44px; border-radius: 50%; background: var(--verde); display: flex; align-items: center; justify-content: center; color: #fff; font-weight: 700; font-size: 16px; flex-shrink: 0; overflow: hidden; }
  .avatar img { width: 100%; height: 100%; object-fit: cover; }
  .list-card-info { flex: 1; min-width: 0; }
  .list-card-nome { font-weight: 600; font-size: 15px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .list-card-sub { font-size: 12px; color: var(--cinza-medio); margin-top: 2px; }

  /* BADGES */
  .badge-gestor { background: #fff3cd; color: #856404; border-radius: 8px; padding: 3px 8px; font-size: 11px; font-weight: 600; }
  .badge-jogador { background: #d4edda; color: #155724; border-radius: 8px; padding: 3px 8px; font-size: 11px; font-weight: 600; }
  .badge-pendente { background: #fff3cd; color: #856404; border-radius: 8px; padding: 3px 8px; font-size: 11px; font-weight: 600; }

  /* JOGO CARD */
  .jogo-card { background: #fff; border-radius: 12px; padding: 14px; margin-bottom: 8px; display: flex; align-items: center; gap: 12px; cursor: pointer; box-shadow: var(--sombra); border: 1px solid var(--borda); transition: box-shadow 0.15s; }
  .jogo-card:hover { box-shadow: 0 4px 20px rgba(0,0,0,0.12); }
  .jogo-data-box { background: var(--cinza); border-radius: 8px; padding: 8px; text-align: center; min-width: 50px; }
  .jogo-data-dia { font-weight: 700; font-size: 13px; }
  .jogo-data-hora { font-size: 11px; color: var(--cinza-medio); margin-top: 2px; }
  .jogo-status { border-radius: 8px; padding: 4px 8px; font-size: 11px; font-weight: 600; text-align: center; min-width: 70px; }

  /* PRÓXIMO JOGO */
  .proximo-jogo { background: var(--verde); border-radius: 16px; padding: 16px; display: flex; align-items: center; gap: 12px; margin-bottom: 8px; cursor: pointer; }
  .proximo-data { background: rgba(255,255,255,0.2); border-radius: 10px; padding: 10px; text-align: center; min-width: 56px; }
  .proximo-data-txt { color: #fff; font-size: 12px; font-weight: 700; }
  .proximo-hora { color: var(--verde-ultra); font-size: 11px; margin-top: 2px; }
  .proximo-vs { color: var(--verde-ultra); font-size: 11px; font-weight: 700; }
  .proximo-adversario { color: #fff; font-size: 18px; font-weight: 700; }
  .proximo-local { color: var(--verde-ultra); font-size: 12px; margin-top: 2px; }

  /* DETALHE JOGO */
  .jogo-detalhe-card { background: var(--verde); border-radius: 16px; padding: 20px; margin-bottom: 12px; text-align: center; }
  .escudos-vs { display: flex; align-items: center; justify-content: center; gap: 16px; margin-bottom: 16px; }
  .escudo-time { width: 56px; height: 56px; border-radius: 50%; border: 2px solid rgba(255,255,255,0.3); object-fit: cover; }
  .escudo-placeholder { width: 56px; height: 56px; border-radius: 50%; background: rgba(255,255,255,0.15); display: flex; align-items: center; justify-content: center; font-size: 24px; }
  .jogo-adversario-titulo { font-size: 22px; font-weight: 700; color: #fff; margin-bottom: 8px; }
  .jogo-data-txt { color: var(--verde-ultra); font-size: 14px; text-transform: capitalize; }
  .jogo-hora-txt { color: #fff; font-size: 16px; font-weight: 600; margin-top: 4px; }
  .resultado-box { background: rgba(255,255,255,0.15); border-radius: 12px; padding: 12px; margin-top: 12px; }
  .resultado-placar { font-size: 36px; font-weight: 700; color: #fff; font-family: 'Bebas Neue', sans-serif; letter-spacing: 2px; }
  .resultado-label { color: var(--verde-ultra); font-size: 14px; margin-top: 4px; }

  /* PRESENÇA */
  .presenca-botoes { display: flex; gap: 12px; margin-bottom: 8px; }
  .presenca-btn { flex: 1; background: #fff; border: 2px solid var(--borda); border-radius: 12px; padding: 14px; display: flex; flex-direction: column; align-items: center; cursor: pointer; transition: all 0.15s; font-family: 'Inter', sans-serif; }
  .presenca-btn:hover { border-color: var(--verde); }
  .presenca-btn.ativo { border-color: var(--verde); background: var(--verde-bg); }
  .presenca-btn.ausente { border-color: var(--vermelho); background: #fdecea; }
  .presenca-btn.bloqueado { opacity: 0.5; cursor: not-allowed; }
  .presenca-btn-emoji { font-size: 24px; margin-bottom: 4px; }
  .presenca-btn-txt { font-size: 14px; color: #666; font-weight: 500; }
  .presenca-prazo { font-size: 12px; color: var(--cinza-medio); text-align: center; margin-top: 6px; }
  .presenca-bloqueada { background: #f8d7da; border-radius: 10px; padding: 10px; text-align: center; color: #721c24; font-size: 13px; font-weight: 600; margin-bottom: 8px; }

  /* CHAT */
  .chat-container { display: flex; flex-direction: column; height: calc(100vh - 60px); }
  .chat-mensagens { flex: 1; overflow-y: auto; padding: 12px; background: var(--cinza); }
  .msg-row { display: flex; align-items: flex-end; gap: 8px; margin-bottom: 10px; }
  .msg-row.minha { flex-direction: row-reverse; }
  .msg-avatar { width: 28px; height: 28px; border-radius: 50%; background: var(--verde); display: flex; align-items: center; justify-content: center; color: #fff; font-size: 11px; font-weight: 700; flex-shrink: 0; overflow: hidden; }
  .msg-avatar img { width: 100%; height: 100%; object-fit: cover; }
  .msg-content { max-width: 75%; }
  .msg-nome { font-size: 11px; font-weight: 600; color: var(--verde); margin-bottom: 2px; margin-left: 4px; }
  .msg-balao { background: #fff; border-radius: 16px 16px 16px 4px; padding: 10px 12px; box-shadow: 0 1px 4px rgba(0,0,0,0.08); }
  .minha .msg-balao { background: var(--verde); border-radius: 16px 16px 4px 16px; }
  .msg-texto { font-size: 15px; color: var(--texto); line-height: 1.4; }
  .minha .msg-texto { color: #fff; }
  .msg-hora { font-size: 10px; color: #aaa; margin-top: 4px; text-align: right; }
  .minha .msg-hora { color: rgba(255,255,255,0.7); }
  .msg-respondida { background: rgba(0,0,0,0.06); border-left: 3px solid var(--verde); border-radius: 8px; padding: 6px 8px; margin-bottom: 4px; font-size: 12px; }
  .chat-input-area { background: #fff; border-top: 1px solid var(--borda); padding: 10px 12px; display: flex; gap: 8px; align-items: flex-end; }
  .chat-input { flex: 1; border: 1.5px solid var(--borda); border-radius: 20px; padding: 10px 16px; font-size: 15px; font-family: 'Inter', sans-serif; outline: none; resize: none; max-height: 100px; }
  .chat-input:focus { border-color: var(--verde); }
  .chat-send { width: 40px; height: 40px; border-radius: 50%; background: var(--verde); border: none; color: #fff; font-size: 16px; cursor: pointer; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
  .chat-send:disabled { opacity: 0.4; cursor: not-allowed; }

  /* CAMPO */
  .campo { width: 100%; aspect-ratio: 0.65; background: #2d8a4e; border-radius: 12px; position: relative; border: 3px solid #fff; overflow: hidden; margin-bottom: 16px; }
  .campo-linha-meio { position: absolute; left: 0; right: 0; top: 50%; height: 2px; background: rgba(255,255,255,0.5); }
  .campo-circulo { position: absolute; width: 80px; height: 80px; border-radius: 50%; border: 2px solid rgba(255,255,255,0.5); top: 50%; left: 50%; transform: translate(-50%,-50%); }
  .campo-area { position: absolute; border: 2px solid rgba(255,255,255,0.5); }
  .pos-circulo { position: absolute; width: 48px; height: 48px; border-radius: 50%; border: 2px solid #fff; display: flex; flex-direction: column; align-items: center; justify-content: center; cursor: pointer; transform: translate(-50%, -50%); transition: all 0.15s; }
  .pos-nome-abaixo { position: absolute; bottom: -16px; font-size: 8px; color: #fff; font-weight: 700; text-align: center; width: 60px; left: -6px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

  /* PLACAR AO VIVO */
  .placar-card { background: var(--verde); border-radius: 16px; padding: 16px; display: flex; align-items: center; justify-content: space-between; margin-bottom: 12px; }
  .placar-time { text-align: center; flex: 1; }
  .placar-time-nome { color: var(--verde-ultra); font-size: 11px; max-width: 80px; margin: 0 auto; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .placar-centro { text-align: center; }
  .placar-texto { font-family: 'Bebas Neue', sans-serif; font-size: 40px; color: #fff; letter-spacing: 4px; }
  .placar-btns { display: flex; gap: 16px; justify-content: center; margin-top: 4px; }
  .placar-btn-ajuste { background: none; border: none; color: #fff; font-size: 22px; cursor: pointer; padding: 0 8px; font-weight: 700; }

  /* CRONÔMETRO */
  .cronometro-card { background: #fff; border-radius: 16px; padding: 16px; text-align: center; margin-bottom: 12px; box-shadow: var(--sombra); }
  .cronometro-txt { font-family: 'Bebas Neue', sans-serif; font-size: 56px; color: var(--texto); letter-spacing: 4px; font-variant-numeric: tabular-nums; }
  .cronometro-btns { display: flex; gap: 10px; justify-content: center; margin-top: 12px; }

  /* LANCE CARD */
  .lance-card { background: #fff; border-radius: 10px; padding: 12px; margin-bottom: 6px; display: flex; align-items: center; gap: 10px; box-shadow: var(--sombra); border: 1px solid var(--borda); }
  .lance-minuto { font-weight: 700; color: var(--verde); font-size: 13px; min-width: 32px; }
  .lance-txt { flex: 1; font-size: 14px; font-weight: 600; }

  /* STATS */
  .stats-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 10px; }
  .stat-card { background: #fff; border-radius: 12px; padding: 14px; text-align: center; box-shadow: var(--sombra); }
  .stat-emoji { font-size: 22px; }
  .stat-valor { font-size: 26px; font-weight: 700; color: var(--texto); }
  .stat-label { font-size: 11px; color: var(--cinza-medio); margin-top: 2px; }
  .presenca-stats { background: #fff; border-radius: 12px; padding: 16px; display: flex; justify-content: space-around; box-shadow: var(--sombra); }

  /* MENSALIDADES */
  .resumo-grid { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 8px; margin-bottom: 12px; }
  .resumo-card { border-radius: 10px; padding: 10px; text-align: center; }
  .resumo-valor { font-size: 22px; font-weight: 700; }
  .resumo-label { font-size: 11px; }

  /* HISTÓRIA */
  .historia-resumo { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; margin-bottom: 8px; }
  .historia-card { border-radius: 10px; padding: 8px; text-align: center; }
  .historia-valor { font-size: 20px; font-weight: 700; }
  .historia-label { font-size: 10px; }

  /* INPUTS E FORMS */
  .form-box { background: #fff; border-radius: 12px; padding: 16px; margin-bottom: 12px; box-shadow: var(--sombra); border: 1px solid var(--borda); }
  .posicao-grid { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 6px; }
  .posicao-btn { border: 1.5px solid var(--borda); border-radius: 8px; padding: 8px 12px; font-size: 13px; cursor: pointer; background: #fff; font-family: 'Inter', sans-serif; transition: all 0.15s; }
  .posicao-btn.ativo { border-color: var(--verde); background: var(--verde-bg); color: var(--verde); font-weight: 600; }
  .pe-row { display: flex; gap: 8px; margin-top: 6px; }
  .pe-btn { flex: 1; border: 1.5px solid var(--borda); border-radius: 8px; padding: 10px; text-align: center; cursor: pointer; background: #fff; font-size: 13px; font-family: 'Inter', sans-serif; transition: all 0.15s; }
  .pe-btn.ativo { border-color: var(--verde); background: var(--verde-bg); color: var(--verde); font-weight: 600; }
  .formacao-scroll { display: flex; gap: 8px; overflow-x: auto; padding-bottom: 4px; margin-bottom: 12px; }
  .formacao-btn { border: 1.5px solid var(--verde); border-radius: 8px; padding: 6px 14px; font-size: 13px; white-space: nowrap; cursor: pointer; background: #fff; color: var(--verde); font-weight: 600; font-family: 'Inter', sans-serif; transition: all 0.15s; }
  .formacao-btn.ativo { background: var(--verde); color: #fff; }
  .temporada-scroll { display: flex; gap: 8px; overflow-x: auto; padding-bottom: 4px; margin-bottom: 12px; }
  .temporada-btn { border: 1.5px solid var(--verde); border-radius: 8px; padding: 6px 14px; font-size: 13px; white-space: nowrap; cursor: pointer; background: #fff; color: var(--verde); font-weight: 600; font-family: 'Inter', sans-serif; transition: all 0.15s; }
  .temporada-btn.ativo { background: var(--verde); color: #fff; }

  /* MENU LANCE */
  .menu-lance { background: #fff; border: 2px solid var(--verde); border-radius: 16px; padding: 16px; margin-bottom: 12px; }
  .menu-lance-titulo { font-weight: 700; color: var(--verde); font-size: 15px; margin-bottom: 10px; }
  .menu-lance-grid { display: flex; flex-wrap: wrap; gap: 8px; }
  .menu-lance-btn { background: var(--cinza); border-radius: 10px; padding: 10px 14px; border: none; cursor: pointer; font-family: 'Inter', sans-serif; display: flex; flex-direction: column; align-items: center; font-size: 11px; color: #444; min-width: 60px; flex: 1; }
  .menu-lance-btn:hover { background: var(--verde-bg); }

  /* SOLICITAÇÃO */
  .solicitacao-card { background: #fff8e1; border-radius: 12px; padding: 14px; margin-bottom: 8px; display: flex; align-items: center; gap: 10px; border-left: 3px solid var(--amarelo); }

  /* SUGESTÃO ADVERSÁRIO */
  .sugestao-card { background: var(--verde-bg); border-radius: 8px; padding: 10px; margin-top: 4px; cursor: pointer; }
  .sugestao-card:hover { background: #d4edda; }

  /* EMPTY STATE */
  .empty-state { text-align: center; padding: 40px 20px; }
  .empty-emoji { font-size: 48px; }
  .empty-titulo { font-size: 18px; font-weight: 700; margin-top: 12px; margin-bottom: 8px; }
  .empty-txt { font-size: 14px; color: var(--cinza-medio); line-height: 1.5; }

  /* ALERTA / TOAST */
  .toast { position: fixed; bottom: 24px; left: 50%; transform: translateX(-50%); background: var(--texto); color: #fff; border-radius: 10px; padding: 12px 20px; font-size: 14px; font-weight: 600; z-index: 9999; animation: slideUp 0.3s; max-width: 300px; text-align: center; box-shadow: 0 4px 20px rgba(0,0,0,0.3); }
  @keyframes slideUp { from { opacity: 0; transform: translateX(-50%) translateY(20px); } to { opacity: 1; transform: translateX(-50%) translateY(0); } }

  /* MODAL */
  .modal-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.5); display: flex; align-items: flex-end; justify-content: center; z-index: 1000; }
  .modal { background: #fff; border-radius: 20px 20px 0 0; padding: 24px; width: 100%; max-width: 480px; max-height: 80vh; overflow-y: auto; }
  .modal-titulo { font-size: 18px; font-weight: 700; margin-bottom: 8px; }
  .modal-txt { color: var(--cinza-medio); font-size: 14px; margin-bottom: 20px; }
  .modal-btns { display: flex; gap: 10px; }

  /* LOADING */
  .loading { display: flex; align-items: center; justify-content: center; padding: 32px; }
  .spinner { width: 32px; height: 32px; border: 3px solid var(--borda); border-top-color: var(--verde); border-radius: 50%; animation: spin 0.8s linear infinite; }
  @keyframes spin { to { transform: rotate(360deg); } }

  /* JOGADOR DETALHE */
  .jogador-hero { background: var(--verde); border-radius: 16px; padding: 24px; text-align: center; margin-bottom: 12px; }
  .jogador-foto { width: 80px; height: 80px; border-radius: 50%; border: 3px solid rgba(255,255,255,0.3); object-fit: cover; margin-bottom: 12px; }
  .jogador-foto-placeholder { width: 80px; height: 80px; border-radius: 50%; background: rgba(255,255,255,0.2); display: flex; align-items: center; justify-content: center; font-size: 32px; color: #fff; margin: 0 auto 12px; }
  .jogador-badges { display: flex; gap: 6px; flex-wrap: wrap; justify-content: center; margin-top: 10px; }
  .jogador-badge { background: rgba(255,255,255,0.15); color: #fff; border-radius: 8px; padding: 4px 10px; font-size: 12px; }

  /* MESES */
  .mes-nav { display: flex; align-items: center; gap: 8px; margin-bottom: 12px; }
  .mes-nav-btn { background: none; border: none; font-size: 22px; color: var(--verde); cursor: pointer; font-weight: 700; padding: 4px 8px; }
  .mes-txt { flex: 1; text-align: center; font-size: 18px; font-weight: 700; }

  /* LINK CANCELAR */
  .cancel-link { color: var(--cinza-medio); font-size: 13px; cursor: pointer; text-align: center; margin-top: 12px; display: block; }

  /* PERFIL */
  .perfil-avatar { width: 80px; height: 80px; border-radius: 50%; background: var(--verde); display: flex; align-items: center; justify-content: center; color: #fff; font-size: 32px; font-weight: 700; margin: 0 auto 20px; cursor: pointer; position: relative; overflow: hidden; }
  .perfil-avatar img { width: 100%; height: 100%; object-fit: cover; }
  .perfil-linha { padding: 12px 0; border-bottom: 1px solid #f0f0f0; }
  .perfil-linha-label { font-size: 12px; color: var(--cinza-medio); margin-bottom: 2px; }
  .perfil-linha-valor { font-size: 15px; font-weight: 500; }

  .meses-nav { display: flex; align-items: center; gap: 12px; }

  /* RESERVAS */
  .reservas-grid { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 12px; }
  .reserva-card { background: #fff; border-radius: 10px; padding: 10px; text-align: center; width: calc(25% - 6px); box-shadow: var(--sombra); border: 1px solid var(--borda); }
  .reserva-nome { font-size: 11px; font-weight: 700; margin-top: 4px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

  /* AVULSO */
  .avulso-avatar { background: #888; }

  /* SCROLLBAR */
  ::-webkit-scrollbar { width: 4px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: var(--borda); border-radius: 2px; }

  @media (min-width: 500px) {
    .app { border-radius: 0; box-shadow: none; }
  }
`;

// ── UTILS ──────────────────────────────────────────────
function formatarDataHora(dh) {
  if (!dh) return "";
  const d = new Date(dh);
  return (
    d.toLocaleDateString("pt-BR", {
      weekday: "long",
      day: "2-digit",
      month: "long",
      year: "numeric",
    }) +
    " às " +
    d.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })
  );
}
function formatarData(dh) {
  if (!dh) return "";
  return new Date(dh).toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
  });
}
function formatarHora(dh) {
  if (!dh) return "";
  return new Date(dh).toLocaleTimeString("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
  });
}
function formatarMsgHora(dh) {
  if (!dh) return "";
  const d = new Date(dh);
  const hoje = new Date();
  if (d.toDateString() === hoje.toDateString())
    return d.toLocaleTimeString("pt-BR", {
      hour: "2-digit",
      minute: "2-digit",
    });
  return (
    d.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" }) +
    " " +
    d.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })
  );
}
function formatarTelefone(v) {
  const n = v.replace(/\D/g, "").slice(0, 11);
  if (n.length <= 2) return `(${n}`;
  if (n.length <= 7) return `(${n.slice(0, 2)}) ${n.slice(2)}`;
  return `(${n.slice(0, 2)}) ${n.slice(2, 7)}-${n.slice(7)}`;
}
function formatarCpf(v) {
  const n = v.replace(/\D/g, "").slice(0, 11);
  if (n.length <= 3) return n;
  if (n.length <= 6) return `${n.slice(0, 3)}.${n.slice(3)}`;
  if (n.length <= 9) return `${n.slice(0, 3)}.${n.slice(3, 6)}.${n.slice(6)}`;
  return `${n.slice(0, 3)}.${n.slice(3, 6)}.${n.slice(6, 9)}-${n.slice(9)}`;
}
function formatarDataInput(v) {
  const n = v.replace(/\D/g, "").slice(0, 8);
  if (n.length <= 2) return n;
  if (n.length <= 4) return `${n.slice(0, 2)}/${n.slice(2)}`;
  return `${n.slice(0, 2)}/${n.slice(2, 4)}/${n.slice(4)}`;
}
function dataParaSalvar(v) {
  const p = v.replace(/\D/g, "");
  if (p.length < 8) return null;
  return `${p.slice(4, 8)}-${p.slice(2, 4)}-${p.slice(0, 2)}`;
}
function dataParaExibir(v) {
  if (!v) return "";
  const p = v.split("-");
  if (p.length !== 3) return v;
  return `${p[2]}/${p[1]}/${p[0]}`;
}
function calcularIdade(d) {
  if (!d) return "?";
  const hoje = new Date(),
    nasc = new Date(d);
  let idade = hoje.getFullYear() - nasc.getFullYear();
  if (
    hoje.getMonth() - nasc.getMonth() < 0 ||
    (hoje.getMonth() === nasc.getMonth() && hoje.getDate() < nasc.getDate())
  )
    idade--;
  return idade;
}
const MESES = [
  "Jan",
  "Fev",
  "Mar",
  "Abr",
  "Mai",
  "Jun",
  "Jul",
  "Ago",
  "Set",
  "Out",
  "Nov",
  "Dez",
];

// ── FORMAÇÕES ──────────────────────────────────────────
const FORMACOES = {
  "4-3-1-2": [
    { id: "gol", label: "GOL", x: 50, y: 92 },
    { id: "ld", label: "LD", x: 80, y: 75 },
    { id: "zd", label: "ZD", x: 62, y: 78 },
    { id: "ze", label: "ZE", x: 38, y: 78 },
    { id: "le", label: "LE", x: 20, y: 75 },
    { id: "vd", label: "VOL", x: 70, y: 55 },
    { id: "vc", label: "VOL", x: 50, y: 66 },
    { id: "ve", label: "VOL", x: 30, y: 55 },
    { id: "md", label: "MEI", x: 50, y: 41 },
    { id: "atd", label: "ATD", x: 65, y: 27 },
    { id: "ate", label: "ATE", x: 35, y: 27 },
  ],
  "4-3-3": [
    { id: "gol", label: "GOL", x: 50, y: 92 },
    { id: "ld", label: "LD", x: 80, y: 75 },
    { id: "zd", label: "ZD", x: 62, y: 78 },
    { id: "ze", label: "ZE", x: 38, y: 78 },
    { id: "le", label: "LE", x: 20, y: 75 },
    { id: "vd", label: "VOL", x: 70, y: 58 },
    { id: "mc", label: "MEI", x: 50, y: 43 },
    { id: "ve", label: "VOL", x: 30, y: 58 },
    { id: "ad", label: "ALD", x: 80, y: 30 },
    { id: "ca", label: "CA", x: 50, y: 25 },
    { id: "ae", label: "ALE", x: 20, y: 30 },
  ],
  "4-4-2": [
    { id: "gol", label: "GOL", x: 50, y: 92 },
    { id: "ld", label: "LD", x: 80, y: 75 },
    { id: "zd", label: "ZD", x: 62, y: 77 },
    { id: "ze", label: "ZE", x: 38, y: 77 },
    { id: "le", label: "LE", x: 20, y: 75 },
    { id: "mld", label: "MLD", x: 80, y: 48 },
    { id: "mcd", label: "MCD", x: 62, y: 52 },
    { id: "mce", label: "MCE", x: 38, y: 52 },
    { id: "mle", label: "MLE", x: 20, y: 48 },
    { id: "atd", label: "ATD", x: 65, y: 25 },
    { id: "ate", label: "ATE", x: 35, y: 25 },
  ],
  "3-5-2": [
    { id: "gol", label: "GOL", x: 50, y: 92 },
    { id: "zd", label: "ZD", x: 75, y: 78 },
    { id: "zc", label: "ZC", x: 50, y: 75 },
    { id: "ze", label: "ZE", x: 25, y: 78 },
    { id: "ald", label: "ALD", x: 88, y: 50 },
    { id: "vd", label: "VOL", x: 68, y: 60 },
    { id: "mc", label: "MEI", x: 50, y: 45 },
    { id: "ve", label: "VOL", x: 32, y: 60 },
    { id: "ale", label: "ALE", x: 12, y: 50 },
    { id: "atd", label: "ATD", x: 65, y: 25 },
    { id: "ate", label: "ATE", x: 35, y: 25 },
  ],
  "4-2-3-1": [
    { id: "gol", label: "GOL", x: 50, y: 92 },
    { id: "ld", label: "LD", x: 85, y: 75 },
    { id: "zd", label: "ZD", x: 62, y: 78 },
    { id: "ze", label: "ZE", x: 38, y: 78 },
    { id: "le", label: "LE", x: 15, y: 75 },
    { id: "vd", label: "VOL", x: 65, y: 60 },
    { id: "ve", label: "VOL", x: 35, y: 60 },
    { id: "md", label: "MEI", x: 20, y: 40 },
    { id: "mc", label: "MAT", x: 50, y: 40 },
    { id: "me", label: "MEI", x: 80, y: 40 },
    { id: "ca", label: "CA", x: 50, y: 20 },
  ],
};

// ── COMPONENTE CAMPO ───────────────────────────────────
function Campo({
  formacao,
  escalacao,
  confirmados,
  jogadoresManuais,
  onClickPos,
  posicaoSelecionada,
  modoVisualizacao,
}) {
  const posicoes = FORMACOES[formacao] || FORMACOES["4-3-1-2"];
  function nomeJog(id) {
    const app = confirmados.find((c) => c.user_id === id);
    if (app) return app.profiles?.apelido || app.profiles?.nome_completo || "?";
    const m = jogadoresManuais.find((m) => m.id === id);
    if (m) return m.apelido || m.nome || "?";
    return "?";
  }
  function fotoJog(id) {
    const app = confirmados.find((c) => c.user_id === id);
    return app?.profiles?.foto_url || null;
  }
  return (
    <div className="campo">
      <div className="campo-linha-meio" />
      <div className="campo-circulo" />
      <div
        className="campo-area"
        style={{
          bottom: 0,
          left: "15%",
          right: "15%",
          height: "18%",
          borderBottom: "none",
        }}
      />
      <div
        className="campo-area"
        style={{
          bottom: 0,
          left: "30%",
          right: "30%",
          height: "8%",
          borderBottom: "none",
        }}
      />
      <div
        className="campo-area"
        style={{
          top: 0,
          left: "15%",
          right: "15%",
          height: "18%",
          borderTop: "none",
        }}
      />
      <div
        className="campo-area"
        style={{
          top: 0,
          left: "30%",
          right: "30%",
          height: "8%",
          borderTop: "none",
        }}
      />
      {posicoes.map((pos) => {
        const id = escalacao[pos.id];
        const sel = posicaoSelecionada === pos.id;
        const manual = id && jogadoresManuais.find((m) => m.id === id);
        const foto = id ? fotoJog(id) : null;
        return (
          <div
            key={pos.id}
            className="pos-circulo"
            style={{
              left: `${pos.x}%`,
              top: `${pos.y}%`,
              borderColor: sel
                ? "#FFD700"
                : id
                ? "#fff"
                : "rgba(255,255,255,0.5)",
              background: sel
                ? "rgba(255,215,0,0.3)"
                : id
                ? manual
                  ? "rgba(136,136,136,0.9)"
                  : "rgba(10,92,46,0.9)"
                : "rgba(0,0,0,0.3)",
              cursor: modoVisualizacao ? "default" : "pointer",
            }}
            onClick={() => !modoVisualizacao && onClickPos(pos.id)}
          >
            {foto ? (
              <img
                src={foto}
                alt=""
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: "50%",
                  objectFit: "cover",
                }}
              />
            ) : (
              <div
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: "50%",
                  background: id
                    ? manual
                      ? "#666"
                      : "#0a5c2e"
                    : "transparent",
                  border: id ? "2px solid #fff" : "none",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#fff",
                  fontSize: 10,
                  fontWeight: 700,
                  textAlign: "center",
                }}
              >
                {id ? nomeJog(id).slice(0, 3) : pos.label}
              </div>
            )}
            {id && (
              <span className="pos-nome-abaixo">
                {nomeJog(id).split(" ")[0]}
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
}

// ── TOAST ──────────────────────────────────────────────
function Toast({ msg }) {
  if (!msg) return null;
  return <div className="toast">{msg}</div>;
}

// ── APP PRINCIPAL ─────────────────────────────────────
export default function App() {
  const [tela, setTela] = useState("login");
  const [usuario, setUsuario] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [toast, setToast] = useState("");
  const [modal, setModal] = useState(null); // { titulo, txt, btns }

  // Times
  const [timeSelecionado, setTimeSelecionado] = useState(null);
  const [papelNoTime, setPapelNoTime] = useState(null);
  const [meusTimesLista, setMeusTimesLista] = useState([]);
  const [perfil, setPerfil] = useState(null);

  // Login
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [modoCadastro, setModoCadastro] = useState(false);
  const [nome, setNome] = useState("");
  const [apelido, setApelido] = useState("");
  const [telefone, setTelefone] = useState("");
  const [dataNasc, setDataNasc] = useState("");
  const [posicaoCad, setPosicaoCad] = useState("");
  const [perfilCpfCad, setPerfilCpfCad] = useState("");
  const [peDominanteCad, setPeDominanteCad] = useState("");

  // Perfil
  const [editandoPerfil, setEditandoPerfil] = useState(false);
  const [perfilNome, setPerfilNome] = useState("");
  const [perfilApelido, setPerfilApelido] = useState("");
  const [perfilTelefone, setPerfilTelefone] = useState("");
  const [perfilDataNasc, setPerfilDataNasc] = useState("");
  const [perfilCpf, setPerfilCpf] = useState("");
  const [perfilPosicao, setPerfilPosicao] = useState("");
  const [perfilPeDominante, setPerfilPeDominante] = useState("");
  const [telaAnterior, setTelaAnterior] = useState("meusTime");

  // Busca time
  const [buscaTime, setBuscaTime] = useState("");
  const [resultadosBusca, setResultadosBusca] = useState([]);
  const [nomeNovoTime, setNomeNovoTime] = useState("");
  const [cidadeNovoTime, setCidadeNovoTime] = useState("");
  const [mostrarCriarTime, setMostrarCriarTime] = useState(false);

  // Integrantes
  const [integrantes, setIntegrantes] = useState([]);
  const [solicitacoes, setSolicitacoes] = useState([]);
  const [jogadoresManuais, setJogadoresManuais] = useState([]);
  const [mostrarCadastroManual, setMostrarCadastroManual] = useState(false);
  const [jogadorManualNome, setJogadorManualNome] = useState("");
  const [jogadorManualApelido, setJogadorManualApelido] = useState("");
  const [jogadorManualPosicao, setJogadorManualPosicao] = useState("");
  const [jogadorSelecionado, setJogadorSelecionado] = useState(null);
  const [statsJogador, setStatsJogador] = useState({
    confirmados: 0,
    totalJogos: 0,
    gols: 0,
    assistencias: 0,
    amarelos: 0,
    vermelhos: 0,
    confirmadosTemporada: 0,
    totalJogosTemporada: 0,
    golsTemporada: 0,
    assistenciasTemporada: 0,
    amarelosTemporada: 0,
    vermelhosTemporada: 0,
  });
  const [statsTemporadaSel, setStatsTemporadaSel] = useState("Geral");

  // Jogos
  const [jogos, setJogos] = useState([]);
  const [jogoSelecionado, setJogoSelecionado] = useState(null);
  const [mostrarCadastroJogo, setMostrarCadastroJogo] = useState(false);
  const [jogoAdversario, setJogoAdversario] = useState("");
  const [jogoData, setJogoData] = useState("");
  const [jogoHora, setJogoHora] = useState("");
  const [jogoLocal, setJogoLocal] = useState("");
  const [jogoEndereco, setJogoEndereco] = useState("");
  const [adversarioSugestoes, setAdversarioSugestoes] = useState([]);
  const [adversarioTimeId, setAdversarioTimeId] = useState(null);
  const [adversarioEscudoUrl, setAdversarioEscudoUrl] = useState(null);
  const [editandoJogo, setEditandoJogo] = useState(false);
  const [jogoEditData, setJogoEditData] = useState("");
  const [jogoEditHora, setJogoEditHora] = useState("");
  const [jogoEditLocal, setJogoEditLocal] = useState("");
  const [jogoEditEndereco, setJogoEditEndereco] = useState("");

  // Detalhe jogo
  const [presencaStatus, setPresencaStatus] = useState(null);
  const [confirmados, setConfirmados] = useState([]);
  const [ausentes, setAusentes] = useState([]);
  const [presencasManuais, setPresencasManuais] = useState([]);
  const [lancesJogo, setLancesJogo] = useState([]);

  // Escalação
  const [escalacao, setEscalacao] = useState({});
  const [formacaoSelecionada, setFormacaoSelecionada] = useState("4-3-1-2");
  const [posicaoSelecionada, setPosicaoSelecionada] = useState(null);

  // Ao vivo
  const [lances, setLances] = useState([]);
  const [placarNos, setPlacarNos] = useState("0");
  const [placarEles, setPlacarEles] = useState("0");
  const [escalacaoAoVivo, setEscalacaoAoVivo] = useState({});
  const [jogadorSelecionadoAoVivo, setJogadorSelecionadoAoVivo] =
    useState(null);
  const [mostrarMenuLance, setMostrarMenuLance] = useState(false);
  const [modoSubstituicao, setModoSubstituicao] = useState(false);
  const [aguardandoAssistencia, setAguardandoAssistencia] = useState(false);
  const [lanceGolAutor, setLanceGolAutor] = useState(null);
  const [cronSegundos, setCronSegundos] = useState(0);
  const [cronAtivo, setCronAtivo] = useState(false);
  const cronRef = useRef(null);

  // Chat
  const [mensagens, setMensagens] = useState([]);
  const [novaMensagem, setNovaMensagem] = useState("");
  const [chatJogoId, setChatJogoId] = useState(null);
  const [mensagemRespondendo, setMensagemRespondendo] = useState(null);
  const chatEndRef = useRef(null);

  // Notificações
  const [pendentesCount, setPendentesCount] = useState(0);
  const [jogosNovos, setJogosNovos] = useState(0);
  const [mensagensNaoLidasTime, setMensagensNaoLidasTime] = useState(0);
  const [mensagensNaoLidasJogos, setMensagensNaoLidasJogos] = useState({});

  // Mensalidades
  const [mensalidades, setMensalidades] = useState([]);
  const [mesSelecionado, setMesSelecionado] = useState(
    new Date().getMonth() + 1
  );
  const [anoSelecionado, setAnoSelecionado] = useState(
    new Date().getFullYear()
  );
  const [valorMensalidade, setValorMensalidade] = useState("");
  const [editandoValor, setEditandoValor] = useState(false);

  // História
  const [historia, setHistoria] = useState(null);
  const [historiaTemporada, setHistoriaTemporada] = useState("Geral");
  const [carregandoHistoria, setCarregandoHistoria] = useState(false);

  function showToast(msg) {
    setToast(msg);
    setTimeout(() => setToast(""), 3000);
  }
  function confirm(
    titulo,
    txt,
    onConfirm,
    confirmLabel = "Confirmar",
    danger = false
  ) {
    setModal({
      titulo,
      txt,
      btns: [
        { label: "Cancelar", action: () => setModal(null), style: "outline" },
        {
          label: confirmLabel,
          action: () => {
            setModal(null);
            onConfirm();
          },
          style: danger ? "danger" : "primary",
        },
      ],
    });
  }

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) {
        setUsuario(session.user);
        setTela("meusTime");
      }
      setCarregando(false);
    });
  }, []);

  useEffect(() => {
    if (tela === "meusTime" && usuario) {
      carregarMeusTime();
      carregarPerfil();
    }
  }, [tela, usuario]);
  useEffect(() => {
    if (tela === "home" && timeSelecionado) carregarNotificacoes();
  }, [tela, timeSelecionado]);
  useEffect(() => {
    if (tela === "chat")
      setTimeout(
        () => chatEndRef.current?.scrollIntoView({ behavior: "smooth" }),
        100
      );
  }, [mensagens]);

  // ── AUTENTICAÇÃO ───────────────────────────────────────
  async function entrar() {
    if (!email || !senha) return showToast("Preencha e-mail e senha");
    setCarregando(true);
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password: senha,
    });
    setCarregando(false);
    if (error) return showToast(error.message);
    setUsuario(data.user);
    setTela("meusTime");
  }

  async function cadastrar() {
    if (!email || !senha) return showToast("E-mail e senha são obrigatórios");
    setCarregando(true);
    const { data, error } = await supabase.auth.signUp({
      email,
      password: senha,
    });
    if (error) {
      setCarregando(false);
      return showToast(error.message);
    }
    if (data.user) {
      await supabase.from("profiles").insert({
        id: data.user.id,
        nome_completo: nome,
        apelido,
        email,
        telefone: telefone.replace(/\D/g, ""),
        data_nascimento: dataParaSalvar(dataNasc),
        cpf: perfilCpfCad.replace(/\D/g, ""),
        posicao: posicaoCad,
        pe_dominante: peDominanteCad,
      });
    }
    setCarregando(false);
    showToast("✅ Conta criada! Faça login.");
    setModoCadastro(false);
  }

  async function sair() {
    await supabase.auth.signOut();
    setUsuario(null);
    setTimeSelecionado(null);
    setPapelNoTime(null);
    setTela("login");
  }

  // ── PERFIL ─────────────────────────────────────────────
  async function carregarPerfil() {
    const { data } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", usuario.id)
      .single();
    if (data) {
      setPerfil(data);
      setPerfilNome(data.nome_completo || "");
      setPerfilApelido(data.apelido || "");
      setPerfilTelefone(data.telefone || "");
      setPerfilDataNasc(dataParaExibir(data.data_nascimento));
      setPerfilCpf(data.cpf || "");
      setPerfilPosicao(data.posicao || "");
      setPerfilPeDominante(data.pe_dominante || "");
    }
  }

  async function salvarPerfil() {
    const { error } = await supabase
      .from("profiles")
      .update({
        nome_completo: perfilNome,
        apelido: perfilApelido,
        telefone: perfilTelefone.replace(/\D/g, ""),
        data_nascimento: dataParaSalvar(perfilDataNasc),
        cpf: perfilCpf.replace(/\D/g, ""),
        posicao: perfilPosicao,
        pe_dominante: perfilPeDominante,
      })
      .eq("id", usuario.id);
    if (error) return showToast(error.message);
    showToast("✅ Perfil atualizado!");
    setEditandoPerfil(false);
    carregarPerfil();
  }

  // ── TIMES ──────────────────────────────────────────────
  async function carregarMeusTime() {
    const { data } = await supabase
      .from("membros_time")
      .select("papel, status, times(id, nome, cidade, escudo_url)")
      .eq("user_id", usuario.id)
      .eq("status", "aprovado");
    setMeusTimesLista(data || []);
  }

  async function buscarTime() {
    if (!buscaTime.trim()) return;
    const { data } = await supabase
      .from("times")
      .select("id, nome, cidade")
      .ilike("nome", `%${buscaTime}%`);
    setResultadosBusca(data || []);
  }

  async function solicitarEntrada(time) {
    await supabase
      .from("membros_time")
      .delete()
      .eq("time_id", time.id)
      .eq("user_id", usuario.id);
    const { error } = await supabase.from("membros_time").insert({
      time_id: time.id,
      user_id: usuario.id,
      papel: "jogador",
      status: "pendente",
    });
    if (error) return showToast(error.message);
    showToast(`✅ Solicitação enviada ao ${time.nome}!`);
    setResultadosBusca([]);
    setBuscaTime("");
  }

  async function criarTime() {
    if (!nomeNovoTime.trim()) return showToast("Digite o nome do time");
    const { data, error } = await supabase
      .from("times")
      .insert({
        nome: nomeNovoTime,
        cidade: cidadeNovoTime,
        criado_por: usuario.id,
      })
      .select()
      .single();
    if (error) return showToast(error.message);
    await supabase.from("membros_time").insert({
      time_id: data.id,
      user_id: usuario.id,
      papel: "gestor",
      status: "aprovado",
    });
    setNomeNovoTime("");
    setCidadeNovoTime("");
    setMostrarCriarTime(false);
    carregarMeusTime();
    showToast(`✅ ${data.nome} criado!`);
  }

  function entrarNoTime(m) {
    setTimeSelecionado(m.times);
    setPapelNoTime(m.papel);
    setTela("home");
  }

  // ── NOTIFICAÇÕES ───────────────────────────────────────
  async function carregarNotificacoes() {
    if (papelNoTime === "gestor") {
      const { count } = await supabase
        .from("membros_time")
        .select("*", { count: "exact", head: true })
        .eq("time_id", timeSelecionado.id)
        .eq("status", "pendente");
      setPendentesCount(count || 0);
    }
    const { data: leituras } = await supabase
      .from("ultima_leitura_chat")
      .select("jogo_id, lido_em")
      .eq("user_id", usuario.id)
      .eq("time_id", timeSelecionado.id);
    const ultimaLeituraTimeDB =
      leituras?.find((l) => !l.jogo_id)?.lido_em || new Date(0).toISOString();
    const ultimaLeituraJogosDB = {};
    (leituras || [])
      .filter((l) => l.jogo_id)
      .forEach((l) => {
        ultimaLeituraJogosDB[l.jogo_id] = l.lido_em;
      });
    const { count: naoLidasTime } = await supabase
      .from("mensagens")
      .select("*", { count: "exact", head: true })
      .eq("time_id", timeSelecionado.id)
      .is("jogo_id", null)
      .neq("user_id", usuario.id)
      .gt("criado_em", ultimaLeituraTimeDB);
    setMensagensNaoLidasTime(naoLidasTime || 0);
    const { data: jc } = await supabase
      .from("mensagens")
      .select("jogo_id, criado_em")
      .eq("time_id", timeSelecionado.id)
      .not("jogo_id", "is", null)
      .neq("user_id", usuario.id);
    const cp = {};
    (jc || []).forEach((m) => {
      const ul = ultimaLeituraJogosDB[m.jogo_id] || new Date(0).toISOString();
      if (m.criado_em > ul) {
        if (!cp[m.jogo_id]) cp[m.jogo_id] = 0;
        cp[m.jogo_id]++;
      }
    });
    setMensagensNaoLidasJogos(cp);
    const { data: ja } = await supabase
      .from("jogos")
      .select("id")
      .eq("time_id", timeSelecionado.id)
      .eq("status", "agendado");
    if (ja?.length > 0) {
      const ids = ja.map((j) => j.id);
      const { data: pf } = await supabase
        .from("presencas")
        .select("jogo_id")
        .eq("user_id", usuario.id)
        .in("jogo_id", ids);
      setJogosNovos(
        ids.filter((id) => !(pf || []).map((p) => p.jogo_id).includes(id))
          .length
      );
    } else setJogosNovos(0);
  }

  async function marcarChatComoLido(jogoId = null) {
    const agora = new Date().toISOString();
    await supabase.from("ultima_leitura_chat").upsert(
      {
        user_id: usuario.id,
        time_id: timeSelecionado.id,
        jogo_id: jogoId || null,
        lido_em: agora,
      },
      { onConflict: "user_id,time_id,jogo_id" }
    );
    if (jogoId) setMensagensNaoLidasJogos((p) => ({ ...p, [jogoId]: 0 }));
    else setMensagensNaoLidasTime(0);
  }

  // ── INTEGRANTES ────────────────────────────────────────
  async function carregarIntegrantes() {
    const { data: membros } = await supabase
      .from("membros_time")
      .select("id, papel, status, user_id")
      .eq("time_id", timeSelecionado.id)
      .eq("status", "aprovado")
      .order("papel");
    const { data: pendentes } = await supabase
      .from("membros_time")
      .select("id, papel, status, user_id")
      .eq("time_id", timeSelecionado.id)
      .eq("status", "pendente");
    const todosIds = [
      ...(membros || []).map((m) => m.user_id),
      ...(pendentes || []).map((m) => m.user_id),
    ].filter(Boolean);
    let pm = {};
    if (todosIds.length > 0) {
      const { data: perfis } = await supabase
        .from("profiles")
        .select(
          "id, nome_completo, apelido, posicao, data_nascimento, foto_url"
        )
        .in("id", todosIds);
      (perfis || []).forEach((p) => {
        pm[p.id] = p;
      });
    }
    setIntegrantes(
      (membros || []).map((m) => ({ ...m, profiles: pm[m.user_id] || null }))
    );
    setSolicitacoes(
      (pendentes || []).map((m) => ({ ...m, profiles: pm[m.user_id] || null }))
    );
    carregarJogadoresManuais();
  }

  async function aprovarMembro(id) {
    await supabase
      .from("membros_time")
      .update({ status: "aprovado" })
      .eq("id", id);
    carregarIntegrantes();
    setPendentesCount((p) => Math.max(0, p - 1));
    showToast("✅ Membro aprovado!");
  }
  async function recusarMembro(id) {
    await supabase.from("membros_time").delete().eq("id", id);
    carregarIntegrantes();
    setPendentesCount((p) => Math.max(0, p - 1));
  }

  async function carregarJogadoresManuais() {
    const { data } = await supabase
      .from("jogadores_manuais")
      .select("*")
      .eq("time_id", timeSelecionado.id)
      .eq("ativo", true)
      .order("nome");
    setJogadoresManuais(data || []);
  }

  async function cadastrarJogadorManual() {
    if (!jogadorManualNome.trim()) return showToast("Digite o nome");
    const { error } = await supabase.from("jogadores_manuais").insert({
      time_id: timeSelecionado.id,
      nome: jogadorManualNome,
      apelido: jogadorManualApelido,
      posicao: jogadorManualPosicao,
      criado_por: usuario.id,
    });
    if (error) return showToast(error.message);
    showToast("✅ Jogador cadastrado!");
    setJogadorManualNome("");
    setJogadorManualApelido("");
    setJogadorManualPosicao("");
    setMostrarCadastroManual(false);
    carregarJogadoresManuais();
  }

  async function removerJogadorManual(id) {
    confirm(
      "Remover jogador?",
      "O histórico será mantido.",
      async () => {
        await supabase
          .from("jogadores_manuais")
          .update({ ativo: false })
          .eq("id", id);
        carregarJogadoresManuais();
      },
      "Remover",
      true
    );
  }

  async function abrirJogador(membro) {
    setJogadorSelecionado(membro);
    setStatsTemporadaSel("Geral");
    setStatsJogador({
      confirmados: 0,
      totalJogos: 0,
      gols: 0,
      assistencias: 0,
      amarelos: 0,
      vermelhos: 0,
      confirmadosTemporada: 0,
      totalJogosTemporada: 0,
      golsTemporada: 0,
      assistenciasTemporada: 0,
      amarelosTemporada: 0,
      vermelhosTemporada: 0,
    });
    setTela("jogadorDetalhe");
    carregarStatsJogador(membro.user_id);
  }

  async function carregarStatsJogador(userId) {
    const anoAtual = new Date().getFullYear();
    const { data: membro } = await supabase
      .from("membros_time")
      .select("criado_em")
      .eq("time_id", timeSelecionado.id)
      .eq("user_id", userId)
      .single();
    const dataEntrada = membro?.criado_em || new Date(0).toISOString();
    const { data: je } = await supabase
      .from("jogos")
      .select("id, data_hora, encerrado_em")
      .eq("time_id", timeSelecionado.id)
      .eq("status", "encerrado")
      .gte("encerrado_em", dataEntrada);
    const idsE = (je || []).map((j) => j.id);
    const idsT = (je || [])
      .filter((j) => new Date(j.data_hora).getFullYear() === anoAtual)
      .map((j) => j.id);
    if (idsE.length === 0) return;
    const { count: comp } = await supabase
      .from("presencas")
      .select("*", { count: "exact", head: true })
      .eq("user_id", userId)
      .eq("status", "confirmado")
      .in("jogo_id", idsE);
    const { count: compT } =
      idsT.length > 0
        ? await supabase
            .from("presencas")
            .select("*", { count: "exact", head: true })
            .eq("user_id", userId)
            .eq("status", "confirmado")
            .in("jogo_id", idsT)
        : { count: 0 };
    const { data: stats } = await supabase
      .from("estatisticas_jogo")
      .select("gols,assistencias,cartao_amarelo,cartao_vermelho")
      .eq("user_id", userId)
      .in("jogo_id", idsE);
    const { data: statsT } =
      idsT.length > 0
        ? await supabase
            .from("estatisticas_jogo")
            .select("gols,assistencias,cartao_amarelo,cartao_vermelho")
            .eq("user_id", userId)
            .in("jogo_id", idsT)
        : { data: [] };
    const s = (arr, c) => (arr || []).reduce((sum, x) => sum + (x[c] || 0), 0);
    setStatsJogador({
      confirmados: comp || 0,
      totalJogos: idsE.length,
      gols: s(stats, "gols"),
      assistencias: s(stats, "assistencias"),
      amarelos: s(stats, "cartao_amarelo"),
      vermelhos: s(stats, "cartao_vermelho"),
      confirmadosTemporada: compT || 0,
      totalJogosTemporada: idsT.length,
      golsTemporada: s(statsT, "gols"),
      assistenciasTemporada: s(statsT, "assistencias"),
      amarelosTemporada: s(statsT, "cartao_amarelo"),
      vermelhosTemporada: s(statsT, "cartao_vermelho"),
    });
  }

  // ── JOGOS ──────────────────────────────────────────────
  async function carregarJogos() {
    const { data } = await supabase
      .from("jogos")
      .select("*")
      .eq("time_id", timeSelecionado.id)
      .order("data_hora", { ascending: false });
    setJogos(data || []);
  }

  async function buscarAdversario(texto) {
    setJogoAdversario(texto);
    setAdversarioTimeId(null);
    if (texto.length < 2) {
      setAdversarioSugestoes([]);
      return;
    }
    const { data } = await supabase
      .from("times")
      .select("id, nome, cidade, escudo_url")
      .neq("id", timeSelecionado.id);
    const norm = (s) =>
      s
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
    setAdversarioSugestoes(
      (data || []).filter((t) => norm(t.nome).includes(norm(texto))).slice(0, 5)
    );
  }

  async function cadastrarJogo() {
    if (!jogoAdversario.trim() || !jogoData || !jogoHora)
      return showToast("Preencha adversário, data e horário");
    const df = `${jogoData.slice(6, 10)}-${jogoData.slice(
      3,
      5
    )}-${jogoData.slice(0, 2)}`;
    const dh = `${df}T${jogoHora}:00`;
    const { data: nj, error } = await supabase
      .from("jogos")
      .insert({
        time_id: timeSelecionado.id,
        adversario: jogoAdversario,
        adversario_time_id: adversarioTimeId || null,
        adversario_escudo_url: adversarioEscudoUrl || null,
        data_hora: dh,
        local_nome: jogoLocal,
        local_endereco: jogoEndereco,
        criado_por: usuario.id,
        status: "agendado",
      })
      .select()
      .single();
    if (error) return showToast(error.message);
    if (adversarioTimeId)
      await supabase.from("jogos").insert({
        time_id: adversarioTimeId,
        adversario: timeSelecionado.nome,
        adversario_time_id: timeSelecionado.id,
        adversario_escudo_url: timeSelecionado.escudo_url || null,
        data_hora: dh,
        local_nome: jogoLocal,
        local_endereco: jogoEndereco,
        criado_por: usuario.id,
        status: "agendado",
      });
    setJogoAdversario("");
    setJogoData("");
    setJogoHora("");
    setJogoLocal("");
    setJogoEndereco("");
    setAdversarioTimeId(null);
    setAdversarioEscudoUrl(null);
    setMostrarCadastroJogo(false);
    carregarJogos();
    showToast("✅ Jogo cadastrado!");
  }

  function proximoJogo() {
    const agora = new Date();
    const proximos = jogos.filter(
      (j) => new Date(j.data_hora) > agora && j.status === "agendado"
    );
    if (!proximos.length) return null;
    return proximos.reduce((menor, j) =>
      new Date(j.data_hora) < new Date(menor.data_hora) ? j : menor
    );
  }

  async function carregarDetalheJogo(jogo) {
    const { data: mp } = await supabase
      .from("presencas")
      .select("status")
      .eq("jogo_id", jogo.id)
      .eq("user_id", usuario.id)
      .single();
    setPresencaStatus(mp?.status || null);
    const { data: lc } = await supabase
      .from("presencas")
      .select(
        "user_id, status, profiles(apelido, nome_completo, foto_url, posicao)"
      )
      .eq("jogo_id", jogo.id)
      .eq("status", "confirmado")
      .not("user_id", "is", null);
    const { data: la } = await supabase
      .from("presencas")
      .select(
        "user_id, status, profiles(apelido, nome_completo, foto_url, posicao)"
      )
      .eq("jogo_id", jogo.id)
      .eq("status", "ausente")
      .not("user_id", "is", null);
    const { data: man } = await supabase
      .from("presencas")
      .select("jogador_manual_id, status")
      .eq("jogo_id", jogo.id)
      .not("jogador_manual_id", "is", null);
    setConfirmados(lc || []);
    setAusentes(la || []);
    setPresencasManuais(man || []);
    const { data: mt } = await supabase
      .from("jogadores_manuais")
      .select("*")
      .eq("time_id", jogo.time_id || timeSelecionado.id)
      .eq("ativo", true);
    setJogadoresManuais(mt || []);
    if (jogo.status === "encerrado") {
      const { data: lj } = await supabase
        .from("lances")
        .select(
          "*, profiles(apelido,nome_completo), jogadores_manuais(nome,apelido)"
        )
        .eq("jogo_id", jogo.id)
        .order("minuto", { ascending: true });
      setLancesJogo(lj || []);
    }
  }

  async function confirmarPresenca(status) {
    const { data: existe } = await supabase
      .from("presencas")
      .select("id")
      .eq("jogo_id", jogoSelecionado.id)
      .eq("user_id", usuario.id)
      .single();
    if (existe)
      await supabase
        .from("presencas")
        .update({ status })
        .eq("jogo_id", jogoSelecionado.id)
        .eq("user_id", usuario.id);
    else
      await supabase
        .from("presencas")
        .insert({ jogo_id: jogoSelecionado.id, user_id: usuario.id, status });
    setPresencaStatus(status);
    carregarDetalheJogo(jogoSelecionado);
  }

  async function confirmarPresencaManual(jmId, status) {
    const ex = presencasManuais.find((p) => p.jogador_manual_id === jmId);
    if (ex)
      await supabase
        .from("presencas")
        .update({ status })
        .eq("jogo_id", jogoSelecionado.id)
        .eq("jogador_manual_id", jmId);
    else
      await supabase.from("presencas").insert({
        jogo_id: jogoSelecionado.id,
        jogador_manual_id: jmId,
        status,
      });
    carregarDetalheJogo(jogoSelecionado);
  }

  // ── ESCALAÇÃO ──────────────────────────────────────────
  async function carregarEscalacao() {
    const { data } = await supabase
      .from("escalacao")
      .select("posicao_campo, user_id, jogador_manual_id")
      .eq("jogo_id", jogoSelecionado.id);
    const mapa = {};
    (data || []).forEach((e) => {
      mapa[e.posicao_campo] = e.user_id || e.jogador_manual_id;
    });
    setEscalacao(mapa);
    const { data: jd } = await supabase
      .from("jogos")
      .select("formacao")
      .eq("id", jogoSelecionado.id)
      .single();
    if (jd?.formacao) setFormacaoSelecionada(jd.formacao);
  }

  function handleClickPos(posId) {
    const id = escalacao[posId];
    if (id) {
      setEscalacao((p) => {
        const n = { ...p };
        delete n[posId];
        return n;
      });
      setPosicaoSelecionada(null);
    } else setPosicaoSelecionada((prev) => (prev === posId ? null : posId));
  }

  function atribuirJogador(userId) {
    if (!posicaoSelecionada) return;
    setEscalacao((p) => ({ ...p, [posicaoSelecionada]: userId }));
    setPosicaoSelecionada(null);
  }

  async function salvarEscalacao() {
    await supabase.from("escalacao").delete().eq("jogo_id", jogoSelecionado.id);
    const regs = Object.entries(escalacao).map(([posId, id]) => {
      const isM = jogadoresManuais.find((m) => m.id === id);
      return {
        jogo_id: jogoSelecionado.id,
        user_id: isM ? null : id,
        jogador_manual_id: isM ? id : null,
        posicao_campo: posId,
        titular: true,
      };
    });
    if (regs.length > 0) {
      const { error } = await supabase.from("escalacao").insert(regs);
      if (error) return showToast(error.message);
    }
    await supabase
      .from("jogos")
      .update({ formacao: formacaoSelecionada })
      .eq("id", jogoSelecionado.id);
    showToast("✅ Escalação salva!");
  }

  async function publicarEscalacao() {
    confirm(
      "Publicar escalação?",
      "Os jogadores poderão ver.",
      async () => {
        await supabase
          .from("escalacao")
          .delete()
          .eq("jogo_id", jogoSelecionado.id);
        const regs = Object.entries(escalacao).map(([posId, id]) => {
          const isM = jogadoresManuais.find((m) => m.id === id);
          return {
            jogo_id: jogoSelecionado.id,
            user_id: isM ? null : id,
            jogador_manual_id: isM ? id : null,
            posicao_campo: posId,
            titular: true,
          };
        });
        if (regs.length > 0) await supabase.from("escalacao").insert(regs);
        await supabase
          .from("jogos")
          .update({ escalacao_publicada: true, formacao: formacaoSelecionada })
          .eq("id", jogoSelecionado.id);
        setJogoSelecionado((p) => ({ ...p, escalacao_publicada: true }));
        showToast("✅ Escalação publicada!");
      },
      "Publicar"
    );
  }

  // ── CHAT ───────────────────────────────────────────────
  async function carregarMensagens(jogoId = null) {
    let q = supabase
      .from("mensagens")
      .select(
        "id, texto, imagem_url, criado_em, user_id, resposta_id, profiles(apelido,nome_completo,foto_url)"
      )
      .eq("time_id", timeSelecionado.id)
      .order("criado_em", { ascending: true });
    if (jogoId) q = q.eq("jogo_id", jogoId);
    else q = q.is("jogo_id", null);
    const { data } = await q;
    setMensagens(data || []);
  }

  async function enviarMensagem() {
    if (!novaMensagem.trim()) return;
    const { error } = await supabase.from("mensagens").insert({
      time_id: timeSelecionado.id,
      jogo_id: chatJogoId || null,
      user_id: usuario.id,
      texto: novaMensagem.trim(),
      resposta_id: mensagemRespondendo?.id || null,
    });
    if (error) return showToast(error.message);
    setNovaMensagem("");
    setMensagemRespondendo(null);
    carregarMensagens(chatJogoId);
  }

  function textoLance(l) {
    const autor = l.e_tecnico
      ? "Técnico"
      : l.profiles
      ? l.profiles.apelido || l.profiles.nome_completo
      : l.jogadores_manuais
      ? l.jogadores_manuais.apelido || l.jogadores_manuais.nome
      : "?";
    if (l.tipo === "gol") {
      if (l.obs === "adversario") return "⚽ Gol do adversário";
      if (l.obs?.startsWith("assist:")) {
        const p = l.obs.split(":");
        return `⚽ Gol - ${autor} (🎯 ${p[2] || ""})`;
      }
      return `⚽ Gol - ${autor}`;
    }
    if (l.tipo === "substituicao") {
      if (l.obs?.startsWith("entra:")) {
        const p = l.obs.split(":");
        return `🔄 Sai ${autor} → Entra ${p[2] || ""}`;
      }
      return `🔄 Substituição - ${autor}`;
    }
    if (l.tipo === "amarelo") return `🟨 Amarelo - ${autor}`;
    if (l.tipo === "vermelho") return `🟥 Vermelho - ${autor}`;
    return `📌 ${l.tipo} - ${autor}`;
  }

  // ── AO VIVO ────────────────────────────────────────────
  async function carregarLances() {
    const { data } = await supabase
      .from("lances")
      .select(
        "*, profiles(apelido,nome_completo), jogadores_manuais(nome,apelido)"
      )
      .eq("jogo_id", jogoSelecionado.id)
      .order("minuto", { ascending: true });
    setLances(data || []);
  }

  function minutoAtual() {
    return Math.floor(cronSegundos / 60);
  }

  function iniciarCronometro() {
    if (cronAtivo) return;
    const inicio = Date.now() - cronSegundos * 1000;
    setCronAtivo(true);
    supabase
      .from("jogos")
      .update({ iniciado_em: new Date(inicio).toISOString() })
      .eq("id", jogoSelecionado.id);
    cronRef.current = setInterval(
      () => setCronSegundos(Math.floor((Date.now() - inicio) / 1000)),
      1000
    );
  }

  function pausarCronometro() {
    setCronAtivo(false);
    clearInterval(cronRef.current);
    supabase
      .from("jogos")
      .update({ iniciado_em: null })
      .eq("id", jogoSelecionado?.id);
  }

  function formatCron(s) {
    const m = Math.floor(s / 60),
      sg = s % 60;
    return `${String(m).padStart(2, "0")}:${String(sg).padStart(2, "0")}`;
  }

  async function registrarLance(tipo, jogador) {
    if (tipo === "gol") {
      setLanceGolAutor(jogador);
      setAguardandoAssistencia(true);
      setMostrarMenuLance(false);
      return;
    }
    if (tipo === "assistencia_confirmada") {
      const isM = jogadoresManuais.find((m) => m.id === lanceGolAutor.id);
      await supabase.from("lances").insert({
        jogo_id: jogoSelecionado.id,
        user_id: isM ? null : lanceGolAutor.id,
        jogador_manual_id: isM ? lanceGolAutor.id : null,
        tipo: "gol",
        minuto: minutoAtual(),
        obs: jogador ? `assist:${jogador.id}:${jogador.nome}` : null,
        e_tecnico: false,
      });
      setPlacarNos(String(parseInt(placarNos) + 1));
      setAguardandoAssistencia(false);
      setLanceGolAutor(null);
      carregarLances();
      return;
    }
    const isM = jogador
      ? !!jogadoresManuais.find((m) => m.id === jogador.id)
      : false;
    await supabase.from("lances").insert({
      jogo_id: jogoSelecionado.id,
      user_id: isM ? null : jogador.id,
      jogador_manual_id: isM ? jogador.id : null,
      tipo,
      minuto: minutoAtual(),
      e_tecnico: false,
    });
    setMostrarMenuLance(false);
    setJogadorSelecionadoAoVivo(null);
    carregarLances();
  }

  async function encerrarJogoComStats() {
    confirm(
      `Encerrar ${timeSelecionado.nome} ${placarNos} x ${placarEles} ${jogoSelecionado.adversario}?`,
      "O jogo será encerrado e as estatísticas salvas.",
      async () => {
        pausarCronometro();
        await supabase
          .from("jogos")
          .update({
            status: "encerrado",
            resultado_nos: parseInt(placarNos),
            resultado_eles: parseInt(placarEles),
            encerrado_em: new Date().toISOString(),
          })
          .eq("id", jogoSelecionado.id);

        const todosJog = [
          ...confirmados.map((c) => ({ id: c.user_id, tipo: "app" })),
          ...jogadoresManuais
            .filter(
              (j) =>
                presencasManuais.find((p) => p.jogador_manual_id === j.id)
                  ?.status === "confirmado"
            )
            .map((j) => ({ id: j.id, tipo: "manual" })),
        ];

        // Adiciona assistentes sem outros lances
        const assistentes = (lances || [])
          .filter((l) => l.obs?.startsWith("assist:"))
          .map((l) => l.obs.split(":")[1]);
        if (assistentes.length > 0) {
          const { data: me } = await supabase
            .from("jogadores_manuais")
            .select("id")
            .in("id", assistentes);
          const idsManuais = new Set((me || []).map((m) => m.id));
          assistentes.forEach((id) => {
            if (!todosJog.find((j) => j.id === id))
              todosJog.push({
                id,
                tipo: idsManuais.has(id) ? "manual" : "app",
              });
          });
        }

        for (const j of todosJog) {
          const isM = j.tipo === "manual";
          const ml = (lances || []).filter((l) =>
            isM ? l.jogador_manual_id === j.id : l.user_id === j.id
          );
          const gols = ml.filter((l) => l.tipo === "gol").length;
          const amarelos = ml.filter((l) => l.tipo === "amarelo").length;
          const vermelhos = ml.filter((l) => l.tipo === "vermelho").length;
          const assist = (lances || []).filter(
            (l) =>
              l.tipo === "gol" &&
              l.obs?.startsWith("assist:") &&
              l.obs.split(":")[1] === j.id
          ).length;
          if (gols > 0 || assist > 0 || amarelos > 0 || vermelhos > 0) {
            await supabase.from("estatisticas_jogo").upsert({
              jogo_id: jogoSelecionado.id,
              user_id: isM ? null : j.id,
              jogador_manual_id: isM ? j.id : null,
              gols,
              assistencias: assist,
              cartao_amarelo: amarelos,
              cartao_vermelho: vermelhos,
            });
          }
        }
        setJogoSelecionado((p) => ({
          ...p,
          status: "encerrado",
          resultado_nos: parseInt(placarNos),
          resultado_eles: parseInt(placarEles),
        }));
        carregarJogos();
        showToast(`✅ Jogo encerrado! ${placarNos} x ${placarEles}`);
        setTela("jogoDetalhe");
      },
      "Encerrar",
      true
    );
  }

  // ── MENSALIDADES ───────────────────────────────────────
  async function carregarMensalidades() {
    const { data: td } = await supabase
      .from("times")
      .select("mensalidade_valor")
      .eq("id", timeSelecionado.id)
      .single();
    setValorMensalidade(String(td?.mensalidade_valor || "0"));
    const { data: membros } = await supabase
      .from("membros_time")
      .select("user_id, profiles(nome_completo,apelido,foto_url,posicao)")
      .eq("time_id", timeSelecionado.id)
      .eq("status", "aprovado");
    const { data: mens } = await supabase
      .from("mensalidades")
      .select("*")
      .eq("time_id", timeSelecionado.id)
      .eq("mes", mesSelecionado)
      .eq("ano", anoSelecionado);
    setMensalidades(
      (membros || []).map((m) => {
        const mn = (mens || []).find((x) => x.user_id === m.user_id);
        return {
          user_id: m.user_id,
          nome: m.profiles?.apelido || m.profiles?.nome_completo || "Jogador",
          foto: m.profiles?.foto_url,
          posicao: m.profiles?.posicao,
          status: mn?.status || "pendente",
          mensalidade_id: mn?.id || null,
          data_pagamento: mn?.data_pagamento || null,
        };
      })
    );
  }

  async function atualizarStatusMensalidade(userId, novoStatus) {
    const ex = mensalidades.find((m) => m.user_id === userId);
    if (ex?.mensalidade_id)
      await supabase
        .from("mensalidades")
        .update({
          status: novoStatus,
          data_pagamento:
            novoStatus === "pago"
              ? new Date().toISOString().split("T")[0]
              : null,
        })
        .eq("id", ex.mensalidade_id);
    else
      await supabase.from("mensalidades").insert({
        time_id: timeSelecionado.id,
        user_id: userId,
        mes: mesSelecionado,
        ano: anoSelecionado,
        status: novoStatus,
        valor: parseFloat(valorMensalidade) || 0,
        data_pagamento:
          novoStatus === "pago" ? new Date().toISOString().split("T")[0] : null,
      });
    carregarMensalidades();
  }

  // ── HISTÓRIA ───────────────────────────────────────────
  async function carregarHistoria() {
    setCarregandoHistoria(true);
    const { data: todosJogos } = await supabase
      .from("jogos")
      .select(
        "id, data_hora, resultado_nos, resultado_eles, adversario, encerrado_em"
      )
      .eq("time_id", timeSelecionado.id)
      .eq("status", "encerrado")
      .order("encerrado_em", { ascending: false });
    const temporadas = {};
    (todosJogos || []).forEach((j) => {
      const ano = new Date(j.data_hora).getFullYear();
      if (!temporadas[ano]) temporadas[ano] = [];
      temporadas[ano].push(j);
    });
    const statsT = {};
    for (const ano of Object.keys(temporadas)) {
      const jogosAno = temporadas[ano];
      const ids = jogosAno.map((j) => j.id);
      const { data: sj } = await supabase
        .from("estatisticas_jogo")
        .select("user_id, jogador_manual_id, gols, assistencias")
        .in("jogo_id", ids)
        .or("gols.gt.0,assistencias.gt.0");
      const am = {};
      (sj || []).forEach((s) => {
        const c = s.user_id || s.jogador_manual_id;
        if (!am[c])
          am[c] = {
            user_id: s.user_id,
            jogador_manual_id: s.jogador_manual_id,
            gols: 0,
            assistencias: 0,
          };
        am[c].gols += s.gols || 0;
        am[c].assistencias += s.assistencias || 0;
      });
      const { data: pr } = await supabase
        .from("presencas")
        .select("user_id")
        .in("jogo_id", ids)
        .eq("status", "confirmado")
        .not("user_id", "is", null);
      const cp = {};
      (pr || []).forEach((p) => {
        cp[p.user_id] = (cp[p.user_id] || 0) + 1;
      });
      const idsU = Object.values(am)
        .filter((s) => s.user_id)
        .map((s) => s.user_id)
        .filter(Boolean);
      const idsM = Object.values(am)
        .filter((s) => s.jogador_manual_id)
        .map((s) => s.jogador_manual_id);
      let pm = {},
        mm = {};
      if (idsU.length > 0) {
        const { data: pf } = await supabase
          .from("profiles")
          .select("id,nome_completo,apelido,foto_url")
          .in("id", idsU);
        (pf || []).forEach((p) => {
          pm[p.id] = p;
        });
      }
      if (idsM.length > 0) {
        const { data: ma } = await supabase
          .from("jogadores_manuais")
          .select("id,nome,apelido")
          .in("id", idsM);
        (ma || []).forEach((m) => {
          mm[m.id] = m;
        });
      }
      const mapNome = (v) =>
        v.user_id
          ? pm[v.user_id]?.apelido || pm[v.user_id]?.nome_completo || "Jogador"
          : mm[v.jogador_manual_id]?.apelido ||
            mm[v.jogador_manual_id]?.nome ||
            "Avulso";
      statsT[ano] = {
        jogos: jogosAno.length,
        vitorias: jogosAno.filter((j) => j.resultado_nos > j.resultado_eles)
          .length,
        derrotas: jogosAno.filter((j) => j.resultado_nos < j.resultado_eles)
          .length,
        empates: jogosAno.filter((j) => j.resultado_nos === j.resultado_eles)
          .length,
        golsPro: jogosAno.reduce((s, j) => s + (j.resultado_nos || 0), 0),
        golsContra: jogosAno.reduce((s, j) => s + (j.resultado_eles || 0), 0),
        jogosLista: jogosAno,
        artilheiros: Object.values(am)
          .filter((s) => s.gols >= 1)
          .sort((a, b) => b.gols - a.gols)
          .map((s) => ({
            nome: mapNome(s),
            foto: s.user_id ? pm[s.user_id]?.foto_url : null,
            gols: s.gols,
            assistencias: s.assistencias,
          })),
        assistencias: Object.values(am)
          .filter((s) => s.assistencias >= 1)
          .sort((a, b) => b.assistencias - a.assistencias)
          .map((s) => ({
            nome: mapNome(s),
            foto: s.user_id ? pm[s.user_id]?.foto_url : null,
            gols: s.gols,
            assistencias: s.assistencias,
          })),
        maisPresentes: Object.entries(cp)
          .sort((a, b) => b[1] - a[1])
          .slice(0, 5)
          .map(([id, total]) => ({
            nome: pm[id]?.apelido || pm[id]?.nome_completo || "Jogador",
            foto: pm[id]?.foto_url,
            total,
            percentual: Math.round((total / jogosAno.length) * 100),
          })),
      };
    }
    const todas = Object.values(statsT);
    const agMap = {},
      asMap = {},
      mpMap = {};
    todas.forEach((t) => {
      (t.artilheiros || []).forEach((a) => {
        if (!agMap[a.nome]) agMap[a.nome] = { ...a, gols: 0, assistencias: 0 };
        agMap[a.nome].gols += a.gols;
        agMap[a.nome].assistencias += a.assistencias;
      });
      (t.assistencias || []).forEach((a) => {
        if (!asMap[a.nome]) asMap[a.nome] = { ...a, assistencias: 0, gols: 0 };
        asMap[a.nome].assistencias += a.assistencias;
        asMap[a.nome].gols += a.gols;
      });
      (t.maisPresentes || []).forEach((p) => {
        if (!mpMap[p.nome]) mpMap[p.nome] = { ...p, total: 0 };
        mpMap[p.nome].total += p.total;
      });
    });
    const totalJ = todas.reduce((s, t) => s + t.jogos, 0);
    statsT["Geral"] = {
      jogos: totalJ,
      vitorias: todas.reduce((s, t) => s + t.vitorias, 0),
      derrotas: todas.reduce((s, t) => s + t.derrotas, 0),
      empates: todas.reduce((s, t) => s + t.empates, 0),
      golsPro: todas.reduce((s, t) => s + t.golsPro, 0),
      golsContra: todas.reduce((s, t) => s + t.golsContra, 0),
      jogosLista: todas
        .flatMap((t) => t.jogosLista || [])
        .sort((a, b) => new Date(b.data_hora) - new Date(a.data_hora)),
      artilheiros: Object.values(agMap)
        .filter((a) => a.gols >= 1)
        .sort((a, b) => b.gols - a.gols),
      assistencias: Object.values(asMap)
        .filter((a) => a.assistencias >= 1)
        .sort((a, b) => b.assistencias - a.assistencias),
      maisPresentes: Object.values(mpMap)
        .sort((a, b) => b.total - a.total)
        .slice(0, 5)
        .map((p) => ({
          ...p,
          percentual: totalJ > 0 ? Math.round((p.total / totalJ) * 100) : 0,
        })),
    };
    setHistoria(statsT);
    setCarregandoHistoria(false);
  }

  async function executarRecalculo() {
    const { data: je } = await supabase
      .from("jogos")
      .select("id")
      .eq("time_id", timeSelecionado.id)
      .eq("status", "encerrado");
    for (const jogo of je || []) {
      const { data: lj } = await supabase
        .from("lances")
        .select("*")
        .eq("jogo_id", jogo.id);
      const js = new Map();
      (lj || []).forEach((l) => {
        if (l.user_id) js.set(l.user_id, "app");
        if (l.jogador_manual_id) js.set(l.jogador_manual_id, "manual");
      });
      const ast = (lj || [])
        .filter((l) => l.obs?.startsWith("assist:"))
        .map((l) => l.obs.split(":")[1]);
      if (ast.length > 0) {
        const { data: me } = await supabase
          .from("jogadores_manuais")
          .select("id")
          .in("id", ast);
        const ids = new Set((me || []).map((m) => m.id));
        ast.forEach((id) => {
          if (!js.has(id)) js.set(id, ids.has(id) ? "manual" : "app");
        });
      }
      await supabase.from("estatisticas_jogo").delete().eq("jogo_id", jogo.id);
      for (const [id, tipo] of js) {
        const isM = tipo === "manual";
        const ml = (lj || []).filter((l) =>
          isM ? l.jogador_manual_id === id : l.user_id === id
        );
        const gols = ml.filter((l) => l.tipo === "gol").length;
        const am = ml.filter((l) => l.tipo === "amarelo").length;
        const vm = ml.filter((l) => l.tipo === "vermelho").length;
        const assist = (lj || []).filter(
          (l) =>
            l.tipo === "gol" &&
            l.obs?.startsWith("assist:") &&
            l.obs.split(":")[1] === id
        ).length;
        if (gols > 0 || assist > 0 || am > 0 || vm > 0)
          await supabase.from("estatisticas_jogo").insert({
            jogo_id: jogo.id,
            user_id: isM ? null : id,
            jogador_manual_id: isM ? id : null,
            gols,
            assistencias: assist,
            cartao_amarelo: am,
            cartao_vermelho: vm,
          });
      }
    }
    showToast("✅ Estatísticas recalculadas!");
    carregarHistoria();
  }

  // ── RENDER ─────────────────────────────────────────────
  if (carregando)
    return (
      <div
        className="app"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          height: "100vh",
          background: "var(--verde)",
        }}
      >
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 64 }}>⚽</div>
          <div
            className="spinner"
            style={{
              margin: "16px auto",
              borderTopColor: "#fff",
              borderColor: "rgba(255,255,255,0.3)",
            }}
          />
        </div>
      </div>
    );

  // ── LOGIN ──────────────────────────────────────────────
  if (tela === "login")
    return (
      <div className="app login-bg">
        <style>{css}</style>
        <Toast msg={toast} />
        <div style={{ textAlign: "center" }}>
          <div className="login-logo">VÁRZEA FC</div>
          <div className="login-sub">Gerencie seu time com facilidade</div>
        </div>
        <div className="login-card">
          {modoCadastro && (
            <>
              <label className="form-label">Nome completo</label>
              <input
                className="form-input"
                placeholder="Seu nome"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
              />
              <label className="form-label">Apelido</label>
              <input
                className="form-input"
                placeholder="Como te chamam no campo"
                value={apelido}
                onChange={(e) => setApelido(e.target.value)}
              />
              <label className="form-label">Telefone</label>
              <input
                className="form-input"
                placeholder="(11) 99999-9999"
                value={telefone}
                onChange={(e) => setTelefone(formatarTelefone(e.target.value))}
              />
              <label className="form-label">Data de nascimento</label>
              <input
                className="form-input"
                placeholder="DD/MM/AAAA"
                value={dataNasc}
                onChange={(e) => setDataNasc(formatarDataInput(e.target.value))}
              />
              <label className="form-label">CPF</label>
              <input
                className="form-input"
                placeholder="000.000.000-00"
                value={perfilCpfCad}
                onChange={(e) => setPerfilCpfCad(formatarCpf(e.target.value))}
              />
              <label className="form-label">Posição</label>
              <div className="posicao-grid">
                {[
                  "Goleiro",
                  "Zagueiro",
                  "Lateral",
                  "Volante",
                  "Meia",
                  "Atacante",
                ].map((p) => (
                  <button
                    key={p}
                    className={`posicao-btn${posicaoCad === p ? " ativo" : ""}`}
                    onClick={() => setPosicaoCad(p)}
                  >
                    {p}
                  </button>
                ))}
              </div>
              <label className="form-label">Pé dominante</label>
              <div className="pe-row">
                {[
                  ["direito", "Destro"],
                  ["esquerdo", "Canhoto"],
                  ["ambidestro", "Ambidestro"],
                ].map(([v, l]) => (
                  <button
                    key={v}
                    className={`pe-btn${peDominanteCad === v ? " ativo" : ""}`}
                    onClick={() => setPeDominanteCad(v)}
                  >
                    {l}
                  </button>
                ))}
              </div>
            </>
          )}
          <label className="form-label">E-mail *</label>
          <input
            className="form-input"
            type="email"
            placeholder="seu@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <label className="form-label">Senha *</label>
          <input
            className="form-input"
            type="password"
            placeholder="••••••••"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && !modoCadastro && entrar()}
          />
          {!modoCadastro ? (
            <>
              <button className="btn btn-primary" onClick={entrar}>
                Entrar
              </button>
              <button
                className="btn btn-outline"
                onClick={() => setModoCadastro(true)}
              >
                Criar conta
              </button>
            </>
          ) : (
            <>
              <p
                style={{
                  fontSize: 11,
                  color: "#999",
                  textAlign: "center",
                  marginTop: 12,
                }}
              >
                * Obrigatórios. Os demais podem ser preenchidos depois no
                perfil.
              </p>
              <button className="btn btn-primary" onClick={cadastrar}>
                Criar conta
              </button>
              <button
                className="btn btn-outline"
                onClick={() => setModoCadastro(false)}
              >
                Já tenho conta
              </button>
            </>
          )}
        </div>
      </div>
    );

  // ── MEUS TIMES ─────────────────────────────────────────
  if (tela === "meusTime")
    return (
      <div className="app">
        <style>{css}</style>
        <Toast msg={toast} />
        <div className="header">
          <div style={{ color: "#fff" }}>
            <div
              style={{
                fontFamily: "'Bebas Neue',sans-serif",
                fontSize: 22,
                letterSpacing: 2,
              }}
            >
              VÁRZEA FC
            </div>
            <button
              className="banner-perfil-link"
              onClick={() => {
                setTelaAnterior("meusTime");
                setTela("perfil");
              }}
            >
              {perfil?.apelido || perfil?.nome_completo || usuario?.email} ›
            </button>
          </div>
          <button
            className="btn btn-sm"
            style={{
              background: "rgba(255,255,255,0.2)",
              color: "#fff",
              border: "none",
            }}
            onClick={sair}
          >
            Sair
          </button>
        </div>
        <div className="scroll-container">
          <div className="page">
            {meusTimesLista.length > 0 ? (
              <>
                <div className="sec-label">Seus times</div>
                {meusTimesLista.map((m, i) => (
                  <div
                    key={i}
                    className="list-card"
                    style={{ cursor: "pointer" }}
                    onClick={() => entrarNoTime(m)}
                  >
                    <div className="avatar">
                      {m.times.escudo_url ? (
                        <img src={m.times.escudo_url} alt="" />
                      ) : (
                        "⚽"
                      )}
                    </div>
                    <div className="list-card-info">
                      <div className="list-card-nome">{m.times.nome}</div>
                      <div className="list-card-sub">
                        📍 {m.times.cidade || "Cidade não informada"}
                      </div>
                    </div>
                    <span
                      className={
                        m.papel === "gestor" ? "badge-gestor" : "badge-jogador"
                      }
                    >
                      {m.papel === "gestor" ? "🏆 Gestor" : "🏃 Jogador"}
                    </span>
                  </div>
                ))}
              </>
            ) : (
              <div className="empty-state">
                <div className="empty-emoji">👋</div>
                <div className="empty-titulo">Bem-vindo ao Várzea FC!</div>
                <div className="empty-txt">
                  Busque um time ou crie o seu abaixo.
                </div>
              </div>
            )}

            <div className="sec-label">Buscar time</div>
            <div style={{ display: "flex", gap: 8, marginBottom: 8 }}>
              <input
                className="form-input"
                style={{ flex: 1 }}
                placeholder="Nome do time..."
                value={buscaTime}
                onChange={(e) => setBuscaTime(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && buscarTime()}
              />
              <button className="btn btn-sm btn-primary" onClick={buscarTime}>
                Buscar
              </button>
            </div>
            {resultadosBusca.map((t) => (
              <div key={t.id} className="list-card">
                <div className="list-card-info">
                  <div className="list-card-nome">{t.nome}</div>
                  <div className="list-card-sub">
                    📍 {t.cidade || "Cidade não informada"}
                  </div>
                </div>
                <button
                  className="btn btn-sm btn-primary"
                  onClick={() => solicitarEntrada(t)}
                >
                  Solicitar
                </button>
              </div>
            ))}

            <button
              className="btn btn-outline"
              style={{ marginTop: 16 }}
              onClick={() => setMostrarCriarTime(!mostrarCriarTime)}
            >
              {mostrarCriarTime ? "✕ Cancelar" : "➕ Criar novo time"}
            </button>
            {mostrarCriarTime && (
              <div className="form-box" style={{ marginTop: 12 }}>
                <label className="form-label">Nome do time *</label>
                <input
                  className="form-input"
                  placeholder="Nome do time"
                  value={nomeNovoTime}
                  onChange={(e) => setNomeNovoTime(e.target.value)}
                />
                <label className="form-label">Cidade</label>
                <input
                  className="form-input"
                  placeholder="Cidade"
                  value={cidadeNovoTime}
                  onChange={(e) => setCidadeNovoTime(e.target.value)}
                  style={{ marginTop: 8 }}
                />
                <button
                  className="btn btn-primary"
                  style={{ marginTop: 12 }}
                  onClick={criarTime}
                >
                  Criar time
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    );

  // ── HOME ───────────────────────────────────────────────
  if (tela === "home")
    return (
      <div className="app">
        <style>{css}</style>
        <Toast msg={toast} />
        <div className="header">
          <button className="header-back" onClick={() => setTela("meusTime")}>
            ← Meus times
          </button>
          <button
            className="btn btn-sm"
            style={{
              background: "rgba(255,255,255,0.2)",
              color: "#fff",
              border: "none",
            }}
            onClick={sair}
          >
            Sair
          </button>
        </div>
        <div className="scroll-container">
          <div className="banner">
            <div
              className="banner-escudo-placeholder"
              onClick={papelNoTime === "gestor" ? () => {} : null}
            >
              {timeSelecionado?.escudo_url ? (
                <img
                  src={timeSelecionado.escudo_url}
                  alt=""
                  className="banner-escudo"
                />
              ) : (
                <span style={{ fontSize: 40 }}>⚽</span>
              )}
            </div>
            <div className="banner-nome">{timeSelecionado?.nome}</div>
            <div className="banner-cidade">
              📍 {timeSelecionado?.cidade || "Cidade não informada"}
            </div>
            <div className="badge-papel">
              {papelNoTime === "gestor" ? "🏆 Gestor" : "🏃 Jogador"}
            </div>
            <button
              className="banner-perfil-link"
              onClick={() => {
                setTelaAnterior("home");
                carregarPerfil();
                setTela("perfil");
              }}
            >
              👤 {perfil?.apelido || perfil?.nome_completo || usuario?.email} ›
            </button>
          </div>
          <div className="menu-section">Menu</div>
          <div className="grid">
            {[
              {
                emoji: "🏟️",
                titulo: "Jogos",
                cor: "#1a5c8a",
                badge: jogosNovos,
                acao: () => {
                  carregarJogos();
                  setJogosNovos(0);
                  setTela("jogos");
                },
              },
              {
                emoji: "👥",
                titulo: "Integrantes",
                cor: "#1a7a40",
                badge: papelNoTime === "gestor" ? pendentesCount : 0,
                acao: () => {
                  carregarIntegrantes();
                  setPendentesCount(0);
                  setTela("integrantes");
                },
              },
              {
                emoji: "🏆",
                titulo: "História",
                cor: "#7a3a1a",
                badge: 0,
                acao: () => {
                  carregarHistoria();
                  setTela("historia");
                },
              },
              {
                emoji: "💬",
                titulo: "Chat",
                cor: "#4a1a8a",
                badge: mensagensNaoLidasTime,
                acao: () => {
                  setChatJogoId(null);
                  carregarMensagens(null);
                  marcarChatComoLido(null);
                  setTela("chat");
                },
              },
              ...(papelNoTime === "gestor"
                ? [
                    {
                      emoji: "💰",
                      titulo: "Mensalidades",
                      cor: "#6a1a2a",
                      badge: 0,
                      acao: () => {
                        carregarMensalidades();
                        setTela("mensalidades");
                      },
                    },
                  ]
                : []),
            ].map((m, i) => (
              <button
                key={i}
                className="card"
                style={{ background: m.cor }}
                onClick={m.acao}
              >
                {m.badge > 0 && (
                  <div className="card-badge">
                    {m.badge > 99 ? "99+" : m.badge}
                  </div>
                )}
                <div className="card-emoji">{m.emoji}</div>
                <div className="card-titulo">{m.titulo}</div>
              </button>
            ))}
          </div>
        </div>
      </div>
    );

  // ── PERFIL ─────────────────────────────────────────────
  if (tela === "perfil")
    return (
      <div className="app">
        <style>{css}</style>
        <Toast msg={toast} />
        <div className="header">
          <button className="header-back" onClick={() => setTela(telaAnterior)}>
            ← Voltar
          </button>
          <span className="header-title">👤 Meu Perfil</span>
          <button
            className="header-action"
            onClick={() => setEditandoPerfil(!editandoPerfil)}
          >
            {editandoPerfil ? "Cancelar" : "Editar"}
          </button>
        </div>
        <div className="scroll-container">
          <div className="page">
            <div className="perfil-avatar">
              {perfil?.foto_url ? (
                <img src={perfil.foto_url} alt="" />
              ) : (
                (perfil?.apelido ||
                  perfil?.nome_completo ||
                  "?")[0].toUpperCase()
              )}
            </div>
            {editandoPerfil ? (
              <div className="form-box">
                {[
                  [
                    "Nome completo",
                    perfilNome,
                    setPerfilNome,
                    "text",
                    "Seu nome",
                  ],
                  [
                    "Apelido",
                    perfilApelido,
                    setPerfilApelido,
                    "text",
                    "Como te chamam",
                  ],
                  [
                    "Telefone",
                    perfilTelefone,
                    (v) => setPerfilTelefone(formatarTelefone(v)),
                    "text",
                    "(11) 99999-9999",
                  ],
                  [
                    "Data de nasc.",
                    perfilDataNasc,
                    (v) => setPerfilDataNasc(formatarDataInput(v)),
                    "text",
                    "DD/MM/AAAA",
                  ],
                  [
                    "CPF",
                    perfilCpf,
                    (v) => setPerfilCpf(formatarCpf(v)),
                    "text",
                    "000.000.000-00",
                  ],
                ].map(([l, v, fn, t, ph]) => (
                  <div key={l}>
                    <label className="form-label">{l}</label>
                    <input
                      className="form-input"
                      type={t}
                      placeholder={ph}
                      value={v}
                      onChange={(e) => fn(e.target.value)}
                      style={{ marginBottom: 4 }}
                    />
                  </div>
                ))}
                <label className="form-label">Posição</label>
                <div className="posicao-grid">
                  {[
                    "Goleiro",
                    "Zagueiro",
                    "Lateral",
                    "Volante",
                    "Meia",
                    "Atacante",
                  ].map((p) => (
                    <button
                      key={p}
                      className={`posicao-btn${
                        perfilPosicao === p ? " ativo" : ""
                      }`}
                      onClick={() => setPerfilPosicao(p)}
                    >
                      {p}
                    </button>
                  ))}
                </div>
                <label className="form-label">Pé dominante</label>
                <div className="pe-row">
                  {[
                    ["direito", "Destro"],
                    ["esquerdo", "Canhoto"],
                    ["ambidestro", "Ambidestro"],
                  ].map(([v, l]) => (
                    <button
                      key={v}
                      className={`pe-btn${
                        perfilPeDominante === v ? " ativo" : ""
                      }`}
                      onClick={() => setPerfilPeDominante(v)}
                    >
                      {l}
                    </button>
                  ))}
                </div>
                <button
                  className="btn btn-primary"
                  style={{ marginTop: 20 }}
                  onClick={salvarPerfil}
                >
                  Salvar perfil
                </button>
              </div>
            ) : (
              <div className="form-box">
                {[
                  ["Nome completo", perfil?.nome_completo],
                  ["Apelido", perfil?.apelido],
                  ["E-mail", perfil?.email || usuario?.email],
                  [
                    "Telefone",
                    perfil?.telefone ? formatarTelefone(perfil.telefone) : null,
                  ],
                  ["Data de nasc.", dataParaExibir(perfil?.data_nascimento)],
                  ["CPF", perfil?.cpf ? formatarCpf(perfil.cpf) : null],
                  ["Posição", perfil?.posicao],
                  [
                    "Pé dominante",
                    perfil?.pe_dominante === "direito"
                      ? "Destro"
                      : perfil?.pe_dominante === "esquerdo"
                      ? "Canhoto"
                      : perfil?.pe_dominante === "ambidestro"
                      ? "Ambidestro"
                      : null,
                  ],
                ].map(([l, v], i) => (
                  <div key={i} className="perfil-linha">
                    <div className="perfil-linha-label">{l}</div>
                    <div className="perfil-linha-valor">
                      {v || "Não informado"}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    );

  // ── INTEGRANTES ────────────────────────────────────────
  if (tela === "integrantes")
    return (
      <div className="app">
        <style>{css}</style>
        <Toast msg={toast} />
        <div className="header">
          <button className="header-back" onClick={() => setTela("home")}>
            ← Voltar
          </button>
          <span className="header-title">👥 Integrantes</span>
          <span />
        </div>
        <div className="scroll-container">
          <div className="page">
            {papelNoTime === "gestor" && solicitacoes.length > 0 && (
              <>
                <div className="sec-label">
                  Solicitações pendentes ({solicitacoes.length})
                </div>
                {solicitacoes.map((s) => (
                  <div key={s.id} className="solicitacao-card">
                    <div className="avatar">
                      {s.profiles?.foto_url ? (
                        <img src={s.profiles.foto_url} alt="" />
                      ) : (
                        (s.profiles?.apelido ||
                          s.profiles?.nome_completo ||
                          "?")[0].toUpperCase()
                      )}
                    </div>
                    <div className="list-card-info">
                      <div className="list-card-nome">
                        {s.profiles?.apelido ||
                          s.profiles?.nome_completo ||
                          "Sem nome"}
                      </div>
                      <div className="list-card-sub">
                        {s.profiles?.posicao || "Posição não informada"}
                      </div>
                    </div>
                    <button
                      className="btn btn-sm btn-primary"
                      onClick={() => aprovarMembro(s.id)}
                    >
                      ✓
                    </button>
                    <button
                      className="btn btn-sm btn-danger"
                      style={{ marginLeft: 4 }}
                      onClick={() => recusarMembro(s.id)}
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </>
            )}
            <div className="sec-label">Integrantes ({integrantes.length})</div>
            {integrantes.map((m) => (
              <div
                key={m.id}
                className="list-card"
                style={{ cursor: "pointer" }}
                onClick={() => abrirJogador(m)}
              >
                <div className="avatar">
                  {m.profiles?.foto_url ? (
                    <img src={m.profiles.foto_url} alt="" />
                  ) : (
                    (m.profiles?.apelido ||
                      m.profiles?.nome_completo ||
                      "?")[0].toUpperCase()
                  )}
                </div>
                <div className="list-card-info">
                  <div className="list-card-nome">
                    {m.profiles?.apelido ||
                      m.profiles?.nome_completo ||
                      "Sem nome"}
                  </div>
                  <div className="list-card-sub">
                    {m.profiles?.posicao || "Posição não informada"} ·{" "}
                    {calcularIdade(m.profiles?.data_nascimento)} anos
                  </div>
                </div>
                <span
                  className={
                    m.papel === "gestor" ? "badge-gestor" : "badge-jogador"
                  }
                >
                  {m.papel === "gestor" ? "🏆" : "🏃"}
                </span>
              </div>
            ))}
            {papelNoTime === "gestor" && (
              <>
                <div className="sec-label">
                  Jogadores avulsos ({jogadoresManuais.length})
                </div>
                <button
                  className="btn btn-outline"
                  onClick={() =>
                    setMostrarCadastroManual(!mostrarCadastroManual)
                  }
                >
                  {mostrarCadastroManual ? "✕ Cancelar" : "➕ Adicionar avulso"}
                </button>
                {mostrarCadastroManual && (
                  <div className="form-box" style={{ marginTop: 12 }}>
                    <label className="form-label">Nome *</label>
                    <input
                      className="form-input"
                      placeholder="Nome"
                      value={jogadorManualNome}
                      onChange={(e) => setJogadorManualNome(e.target.value)}
                    />
                    <label className="form-label">Apelido</label>
                    <input
                      className="form-input"
                      placeholder="Apelido"
                      value={jogadorManualApelido}
                      onChange={(e) => setJogadorManualApelido(e.target.value)}
                      style={{ marginTop: 4 }}
                    />
                    <label className="form-label">Posição</label>
                    <div className="posicao-grid">
                      {[
                        "Goleiro",
                        "Zagueiro",
                        "Lateral",
                        "Volante",
                        "Meia",
                        "Atacante",
                      ].map((p) => (
                        <button
                          key={p}
                          className={`posicao-btn${
                            jogadorManualPosicao === p ? " ativo" : ""
                          }`}
                          onClick={() => setJogadorManualPosicao(p)}
                        >
                          {p}
                        </button>
                      ))}
                    </div>
                    <button
                      className="btn btn-primary"
                      style={{ marginTop: 12 }}
                      onClick={cadastrarJogadorManual}
                    >
                      Cadastrar
                    </button>
                  </div>
                )}
                {jogadoresManuais.map((j) => (
                  <div key={j.id} className="list-card">
                    <div className="avatar avulso-avatar">
                      {(j.apelido || j.nome || "?")[0].toUpperCase()}
                    </div>
                    <div className="list-card-info">
                      <div className="list-card-nome">
                        {j.apelido || j.nome}
                      </div>
                      <div className="list-card-sub">
                        {j.posicao || "Posição não informada"} · Avulso
                      </div>
                    </div>
                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => removerJogadorManual(j.id)}
                    >
                      Remover
                    </button>
                  </div>
                ))}
              </>
            )}
          </div>
        </div>
        {modal && (
          <div className="modal-overlay">
            <div className="modal">
              <div className="modal-titulo">{modal.titulo}</div>
              <div className="modal-txt">{modal.txt}</div>
              <div className="modal-btns">
                {modal.btns.map((b, i) => (
                  <button
                    key={i}
                    className={`btn btn-${b.style}`}
                    onClick={b.action}
                  >
                    {b.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    );

  // ── JOGADOR DETALHE ────────────────────────────────────
  if (tela === "jogadorDetalhe") {
    const j = jogadorSelecionado;
    const nomej =
      j?.profiles?.apelido || j?.profiles?.nome_completo || "Sem nome";
    const s =
      statsTemporadaSel === "Geral"
        ? {
            gols: statsJogador.gols,
            assistencias: statsJogador.assistencias,
            amarelos: statsJogador.amarelos,
            vermelhos: statsJogador.vermelhos,
            confirmados: statsJogador.confirmados,
            totalJogos: statsJogador.totalJogos,
          }
        : {
            gols: statsJogador.golsTemporada,
            assistencias: statsJogador.assistenciasTemporada,
            amarelos: statsJogador.amarelosTemporada,
            vermelhos: statsJogador.vermelhosTemporada,
            confirmados: statsJogador.confirmadosTemporada,
            totalJogos: statsJogador.totalJogosTemporada,
          };
    return (
      <div className="app">
        <style>{css}</style>
        <Toast msg={toast} />
        <div className="header">
          <button
            className="header-back"
            onClick={() => setTela("integrantes")}
          >
            ← Voltar
          </button>
          <span className="header-title">Jogador</span>
          <span />
        </div>
        <div className="scroll-container">
          <div className="page">
            <div className="jogador-hero">
              {j?.profiles?.foto_url ? (
                <img
                  src={j.profiles.foto_url}
                  alt=""
                  className="jogador-foto"
                />
              ) : (
                <div className="jogador-foto-placeholder">
                  {nomej[0].toUpperCase()}
                </div>
              )}
              <div style={{ fontSize: 22, fontWeight: 700, color: "#fff" }}>
                {nomej}
              </div>
              <div className="jogador-badges">
                <span className="jogador-badge">
                  {j?.profiles?.posicao || "Posição não informada"}
                </span>
                <span className="jogador-badge">
                  {calcularIdade(j?.profiles?.data_nascimento)} anos
                </span>
                {j?.profiles?.pe_dominante && (
                  <span className="jogador-badge">
                    🦶{" "}
                    {j.profiles.pe_dominante === "direito"
                      ? "Destro"
                      : j.profiles.pe_dominante === "esquerdo"
                      ? "Canhoto"
                      : "Ambidestro"}
                  </span>
                )}
              </div>
            </div>
            <div className="sec-label">Estatísticas</div>
            <div className="temporada-scroll">
              {["Geral", String(new Date().getFullYear())].map((op) => (
                <button
                  key={op}
                  className={`temporada-btn${
                    statsTemporadaSel === op ? " ativo" : ""
                  }`}
                  onClick={() => setStatsTemporadaSel(op)}
                >
                  {op}
                </button>
              ))}
            </div>
            <div className="stats-grid">
              {[
                ["⚽", "Gols", s.gols],
                ["🎯", "Assistências", s.assistencias],
                ["🟨", "Amarelos", s.amarelos],
                ["🟥", "Vermelhos", s.vermelhos],
              ].map(([e, l, v]) => (
                <div key={l} className="stat-card">
                  <div className="stat-emoji">{e}</div>
                  <div className="stat-valor">{v}</div>
                  <div className="stat-label">{l}</div>
                </div>
              ))}
            </div>
            <div className="presenca-stats">
              {[
                ["Confirmações", s.confirmados],
                ["Total de jogos", s.totalJogos],
                [
                  "Presença",
                  s.totalJogos > 0
                    ? `${Math.round((s.confirmados / s.totalJogos) * 100)}%`
                    : "–",
                ],
              ].map(([l, v]) => (
                <div key={l} style={{ textAlign: "center" }}>
                  <div className="stat-valor">{v}</div>
                  <div className="stat-label">{l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ── JOGOS ──────────────────────────────────────────────
  if (tela === "jogos")
    return (
      <div className="app">
        <style>{css}</style>
        <Toast msg={toast} />
        <div className="header">
          <button className="header-back" onClick={() => setTela("home")}>
            ← Voltar
          </button>
          <span className="header-title">🏟️ Jogos</span>
          <span />
        </div>
        <div className="scroll-container">
          <div className="page">
            {papelNoTime === "gestor" && (
              <>
                <button
                  className="btn btn-outline"
                  onClick={() => setMostrarCadastroJogo(!mostrarCadastroJogo)}
                >
                  {mostrarCadastroJogo ? "✕ Cancelar" : "➕ Cadastrar jogo"}
                </button>
                {mostrarCadastroJogo && (
                  <div className="form-box" style={{ marginTop: 12 }}>
                    <label className="form-label">Adversário *</label>
                    <input
                      className="form-input"
                      placeholder="Nome do time adversário"
                      value={jogoAdversario}
                      onChange={(e) => buscarAdversario(e.target.value)}
                    />
                    {adversarioSugestoes.map((t) => (
                      <div
                        key={t.id}
                        className="sugestao-card"
                        onClick={() => {
                          setJogoAdversario(t.nome);
                          setAdversarioTimeId(t.id);
                          setAdversarioEscudoUrl(t.escudo_url || null);
                          setAdversarioSugestoes([]);
                        }}
                      >
                        <div style={{ fontWeight: 600 }}>{t.nome}</div>
                        <div style={{ fontSize: 12, color: "#555" }}>
                          📍 {t.cidade || "Cidade não informada"} · no app ✅
                        </div>
                      </div>
                    ))}
                    {adversarioTimeId && (
                      <div
                        style={{
                          color: "var(--verde)",
                          fontSize: 12,
                          marginTop: 4,
                          fontWeight: 600,
                        }}
                      >
                        ✅ Agenda será compartilhada!
                      </div>
                    )}
                    <label className="form-label">Data *</label>
                    <input
                      className="form-input"
                      placeholder="DD/MM/AAAA"
                      value={jogoData}
                      onChange={(e) =>
                        setJogoData(formatarDataInput(e.target.value))
                      }
                      style={{ marginBottom: 4 }}
                    />
                    <label className="form-label">Horário *</label>
                    <input
                      className="form-input"
                      placeholder="HH:MM"
                      value={jogoHora}
                      onChange={(e) => {
                        const n = e.target.value.replace(/\D/g, "").slice(0, 4);
                        setJogoHora(
                          n.length <= 2 ? n : `${n.slice(0, 2)}:${n.slice(2)}`
                        );
                      }}
                      style={{ marginBottom: 4 }}
                    />
                    <label className="form-label">Local</label>
                    <input
                      className="form-input"
                      placeholder="Campo do Zé"
                      value={jogoLocal}
                      onChange={(e) => setJogoLocal(e.target.value)}
                      style={{ marginBottom: 4 }}
                    />
                    <label className="form-label">Endereço</label>
                    <input
                      className="form-input"
                      placeholder="Rua das Flores, 123"
                      value={jogoEndereco}
                      onChange={(e) => setJogoEndereco(e.target.value)}
                      style={{ marginBottom: 4 }}
                    />
                    <button
                      className="btn btn-primary"
                      style={{ marginTop: 12 }}
                      onClick={cadastrarJogo}
                    >
                      Cadastrar jogo
                    </button>
                  </div>
                )}
              </>
            )}
            {proximoJogo() && (
              <>
                <div className="sec-label">Próximo jogo</div>
                <div
                  className="proximo-jogo"
                  onClick={() => {
                    setJogoSelecionado(proximoJogo());
                    carregarDetalheJogo(proximoJogo());
                    setTela("jogoDetalhe");
                  }}
                >
                  <div className="proximo-data">
                    <div className="proximo-data-txt">
                      {new Date(proximoJogo().data_hora)
                        .toLocaleDateString("pt-BR", {
                          day: "2-digit",
                          month: "short",
                        })
                        .toUpperCase()}
                    </div>
                    <div className="proximo-hora">
                      {formatarHora(proximoJogo().data_hora)}
                    </div>
                  </div>
                  <div style={{ flex: 1 }}>
                    <div className="proximo-vs">VS</div>
                    <div className="proximo-adversario">
                      {proximoJogo().adversario}
                    </div>
                    {proximoJogo().local_nome && (
                      <div className="proximo-local">
                        📍 {proximoJogo().local_nome}
                      </div>
                    )}
                  </div>
                  {proximoJogo().adversario_escudo_url ? (
                    <img
                      src={proximoJogo().adversario_escudo_url}
                      alt=""
                      style={{
                        width: 48,
                        height: 48,
                        borderRadius: "50%",
                        border: "2px solid rgba(255,255,255,0.3)",
                      }}
                    />
                  ) : (
                    <div className="escudo-placeholder">⚽</div>
                  )}
                </div>
              </>
            )}
            <div className="sec-label">Todos os jogos ({jogos.length})</div>
            {jogos.map((j) => {
              const cor =
                j.status === "encerrado"
                  ? j.resultado_nos > j.resultado_eles
                    ? { bg: "#d4edda", txt: "#155724", label: "🏆 Vitória" }
                    : j.resultado_nos < j.resultado_eles
                    ? { bg: "#fdecea", txt: "#721c24", label: "Derrota" }
                    : { bg: "#fff3cd", txt: "#856404", label: "Empate" }
                  : j.status === "cancelado"
                  ? { bg: "#f8d7da", txt: "#721c24", label: "❌ Cancelado" }
                  : { bg: "#f0f2f5", txt: "#888", label: "🕐 Agendado" };
              return (
                <div
                  key={j.id}
                  className="jogo-card"
                  onClick={() => {
                    setJogoSelecionado(j);
                    carregarDetalheJogo(j);
                    setTela("jogoDetalhe");
                  }}
                >
                  <div className="jogo-data-box">
                    <div className="jogo-data-dia">
                      {formatarData(j.data_hora)}
                    </div>
                    <div className="jogo-data-hora">
                      {formatarHora(j.data_hora)}
                    </div>
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600 }}>{j.adversario}</div>
                    {j.local_nome && (
                      <div style={{ fontSize: 12, color: "#888" }}>
                        📍 {j.local_nome}
                      </div>
                    )}
                  </div>
                  <div
                    className="jogo-status"
                    style={{ background: cor.bg, color: cor.txt }}
                  >
                    {cor.label}
                    {j.status === "encerrado" && j.resultado_nos !== null && (
                      <div style={{ fontWeight: 700, marginTop: 2 }}>
                        {j.resultado_nos} x {j.resultado_eles}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
            {jogos.length === 0 && (
              <div className="empty-state">
                <div className="empty-emoji">🏟️</div>
                <div className="empty-titulo">Nenhum jogo cadastrado</div>
              </div>
            )}
          </div>
        </div>
      </div>
    );

  // ── DETALHE JOGO ───────────────────────────────────────
  if (tela === "jogoDetalhe") {
    const j = jogoSelecionado;
    if (!j)
      return (
        <div className="app">
          <style>{css}</style>
          <div className="header">
            <button className="header-back" onClick={() => setTela("jogos")}>
              ← Voltar
            </button>
            <span className="header-title">🏟️ Jogo</span>
            <span />
          </div>
          <div className="loading">
            <div className="spinner" />
          </div>
        </div>
      );
    const agora = new Date();
    const dataJogo = j ? new Date(j.data_hora) : null;
    const umHoraAntes = dataJogo
      ? new Date(dataJogo.getTime() - 60 * 60 * 1000)
      : null;
    const bloqueado = umHoraAntes ? agora >= umHoraAntes : false;
    return (
      <div className="app">
        <style>{css}</style>
        <Toast msg={toast} />
        <div className="header">
          <button className="header-back" onClick={() => setTela("jogos")}>
            ← Voltar
          </button>
          <span className="header-title">🏟️ Jogo</span>
          {papelNoTime === "gestor" && j?.status === "agendado" && (
            <button
              className="header-action"
              onClick={() => setEditandoJogo(!editandoJogo)}
            >
              {editandoJogo ? "Cancelar" : "Editar"}
            </button>
          )}
        </div>
        <div className="scroll-container">
          <div className="page">
            {editandoJogo && (
              <div className="form-box">
                <label className="form-label">Data *</label>
                <input
                  className="form-input"
                  placeholder="DD/MM/AAAA"
                  value={jogoEditData}
                  onChange={(e) =>
                    setJogoEditData(formatarDataInput(e.target.value))
                  }
                  style={{ marginBottom: 4 }}
                />
                <label className="form-label">Horário *</label>
                <input
                  className="form-input"
                  placeholder="HH:MM"
                  value={jogoEditHora}
                  onChange={(e) => {
                    const n = e.target.value.replace(/\D/g, "").slice(0, 4);
                    setJogoEditHora(
                      n.length <= 2 ? n : `${n.slice(0, 2)}:${n.slice(2)}`
                    );
                  }}
                  style={{ marginBottom: 4 }}
                />
                <label className="form-label">Local</label>
                <input
                  className="form-input"
                  placeholder="Campo do Zé"
                  value={jogoEditLocal}
                  onChange={(e) => setJogoEditLocal(e.target.value)}
                  style={{ marginBottom: 4 }}
                />
                <label className="form-label">Endereço</label>
                <input
                  className="form-input"
                  placeholder="Endereço"
                  value={jogoEditEndereco}
                  onChange={(e) => setJogoEditEndereco(e.target.value)}
                  style={{ marginBottom: 4 }}
                />
                <button
                  className="btn btn-primary"
                  style={{ marginTop: 12 }}
                  onClick={async () => {
                    const df = `${jogoEditData.slice(
                      6,
                      10
                    )}-${jogoEditData.slice(3, 5)}-${jogoEditData.slice(0, 2)}`;
                    const dh = `${df}T${jogoEditHora}:00`;
                    const { error } = await supabase
                      .from("jogos")
                      .update({
                        data_hora: dh,
                        local_nome: jogoEditLocal,
                        local_endereco: jogoEditEndereco,
                      })
                      .eq("id", j.id);
                    if (error) return showToast(error.message);
                    setJogoSelecionado({
                      ...j,
                      data_hora: dh,
                      local_nome: jogoEditLocal,
                      local_endereco: jogoEditEndereco,
                    });
                    setEditandoJogo(false);
                    carregarJogos();
                    showToast("✅ Jogo atualizado!");
                  }}
                >
                  Salvar alterações
                </button>
              </div>
            )}
            <div className="jogo-detalhe-card">
              <div className="escudos-vs">
                {timeSelecionado?.escudo_url ? (
                  <img
                    src={timeSelecionado.escudo_url}
                    alt=""
                    className="escudo-time"
                  />
                ) : (
                  <div className="escudo-placeholder">⚽</div>
                )}
                <span style={{ color: "#fff", fontSize: 22, fontWeight: 700 }}>
                  VS
                </span>
                {papelNoTime === "gestor" &&
                j?.status === "agendado" &&
                !j?.adversario_time_id ? (
                  <label style={{ cursor: "pointer", position: "relative" }}>
                    <input
                      type="file"
                      accept="image/*"
                      style={{ display: "none" }}
                      onChange={async (e) => {
                        const file = e.target.files[0];
                        if (!file) return;
                        const ext = file.name.split(".").pop();
                        const nome = `adversarios/${j.id}.${ext}`;
                        const { error } = await supabase.storage
                          .from("escudos")
                          .upload(nome, file, {
                            contentType: file.type,
                            upsert: true,
                          });
                        if (error) return showToast(error.message);
                        const { data: ud } = supabase.storage
                          .from("escudos")
                          .getPublicUrl(nome);
                        await supabase
                          .from("jogos")
                          .update({ adversario_escudo_url: ud.publicUrl })
                          .eq("id", j.id);
                        setJogoSelecionado({
                          ...j,
                          adversario_escudo_url: ud.publicUrl,
                        });
                        showToast("✅ Escudo atualizado!");
                      }}
                    />
                    {j?.adversario_escudo_url ? (
                      <img
                        src={j.adversario_escudo_url}
                        alt=""
                        className="escudo-time"
                        style={{ opacity: 0.85 }}
                      />
                    ) : (
                      <div
                        className="escudo-placeholder"
                        style={{ border: "2px dashed rgba(255,255,255,0.6)" }}
                      >
                        📷
                      </div>
                    )}
                    <div
                      style={{
                        position: "absolute",
                        bottom: 0,
                        right: 0,
                        background: "rgba(0,0,0,0.5)",
                        borderRadius: "50%",
                        width: 18,
                        height: 18,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: 10,
                      }}
                    >
                      📷
                    </div>
                  </label>
                ) : j?.adversario_escudo_url ? (
                  <img
                    src={j.adversario_escudo_url}
                    alt=""
                    className="escudo-time"
                  />
                ) : (
                  <div className="escudo-placeholder">⚽</div>
                )}
              </div>
              <div className="jogo-adversario-titulo">{j?.adversario}</div>
              <div className="jogo-data-txt">
                {dataJogo?.toLocaleDateString("pt-BR", {
                  weekday: "long",
                  day: "2-digit",
                  month: "long",
                  year: "numeric",
                })}
              </div>
              <div className="jogo-hora-txt">
                🕐 {formatarHora(j?.data_hora)}
              </div>
              {j?.local_nome && (
                <div
                  style={{
                    color: "var(--verde-ultra)",
                    fontSize: 14,
                    marginTop: 8,
                  }}
                >
                  📍 {j.local_nome}
                </div>
              )}
              {j?.status === "encerrado" && j?.resultado_nos !== null && (
                <div className="resultado-box">
                  <div className="resultado-placar">
                    {j.resultado_nos} x {j.resultado_eles}
                  </div>
                  <div className="resultado-label">
                    {j.resultado_nos > j.resultado_eles
                      ? "🏆 Vitória"
                      : j.resultado_nos < j.resultado_eles
                      ? "Derrota"
                      : "Empate"}
                  </div>
                </div>
              )}
            </div>

            {/* Botões */}
            {papelNoTime === "gestor" ? (
              <button
                className="btn btn-azul"
                style={{ marginBottom: 8 }}
                onClick={() => {
                  carregarEscalacao();
                  carregarJogadoresManuais();
                  setTela("escalacao");
                }}
              >
                Montar escalação
              </button>
            ) : (
              j?.escalacao_publicada && (
                <button
                  className="btn btn-azul"
                  style={{ marginBottom: 8 }}
                  onClick={() => {
                    carregarEscalacao();
                    setTela("escalacao");
                  }}
                >
                  ⚽ Ver escalação
                </button>
              )
            )}
            <button
              className="btn btn-roxo"
              style={{ marginBottom: 8, position: "relative" }}
              onClick={() => {
                setChatJogoId(j.id);
                carregarMensagens(j.id);
                marcarChatComoLido(j.id);
                setTela("chat");
              }}
            >
              💬 Chat do jogo
              {mensagensNaoLidasJogos[j.id] > 0 && (
                <span className="card-badge" style={{ top: -6, right: -6 }}>
                  {mensagensNaoLidasJogos[j.id]}
                </span>
              )}
            </button>

            {papelNoTime === "gestor" && (
              <>
                <div className="sec-label">Ações do gestor</div>
                <button
                  className="btn btn-amarelo"
                  style={{ marginBottom: 8 }}
                  onClick={async () => {
                    carregarLances();
                    carregarEscalacao();
                    setEscalacaoAoVivo({});
                    setPlacarNos(String(j.resultado_nos ?? 0));
                    setPlacarEles(String(j.resultado_eles ?? 0));
                    const { data: ja } = await supabase
                      .from("jogos")
                      .select("iniciado_em")
                      .eq("id", j.id)
                      .single();
                    if (ja?.iniciado_em) {
                      const s = Math.floor(
                        (Date.now() - new Date(ja.iniciado_em).getTime()) / 1000
                      );
                      setCronSegundos(s);
                      setCronAtivo(true);
                      const ini = new Date(ja.iniciado_em).getTime();
                      cronRef.current = setInterval(
                        () =>
                          setCronSegundos(
                            Math.floor((Date.now() - ini) / 1000)
                          ),
                        1000
                      );
                    } else {
                      setCronSegundos(0);
                      setCronAtivo(false);
                    }
                    setTela("aoVivo");
                  }}
                >
                  📊 Jogo ao vivo
                </button>
                {j?.status === "agendado" && (
                  <>
                    <button
                      className="btn btn-danger"
                      style={{ marginBottom: 8 }}
                      onClick={() =>
                        confirm(
                          "Encerrar jogo?",
                          "",
                          async () => {
                            await supabase
                              .from("jogos")
                              .update({
                                status: "encerrado",
                                encerrado_em: new Date().toISOString(),
                              })
                              .eq("id", j.id);
                            setJogoSelecionado({ ...j, status: "encerrado" });
                            carregarJogos();
                          },
                          "Encerrar",
                          true
                        )
                      }
                    >
                      🔒 Encerrar jogo
                    </button>
                    <button
                      className="btn btn-cinza"
                      style={{ marginBottom: 8 }}
                      onClick={() =>
                        confirm(
                          "Cancelar jogo?",
                          "Esta ação não pode ser desfeita.",
                          async () => {
                            await supabase
                              .from("jogos")
                              .update({ status: "cancelado" })
                              .eq("id", j.id);
                            setJogoSelecionado({ ...j, status: "cancelado" });
                            carregarJogos();
                            showToast("✅ Jogo cancelado.");
                          },
                          "Cancelar jogo",
                          true
                        )
                      }
                    >
                      🚫 Cancelar jogo
                    </button>
                  </>
                )}
              </>
            )}

            {/* Presença */}
            {j?.status === "agendado" && (
              <>
                <div className="sec-label">Sua presença</div>
                {bloqueado && (
                  <div className="presenca-bloqueada">
                    🔒 Confirmações encerradas 1h antes do jogo
                  </div>
                )}
                <div className="presenca-botoes">
                  <button
                    className={`presenca-btn${
                      presencaStatus === "confirmado" ? " ativo" : ""
                    }${bloqueado ? " bloqueado" : ""}`}
                    onClick={() =>
                      !bloqueado && confirmarPresenca("confirmado")
                    }
                  >
                    <span className="presenca-btn-emoji">
                      {bloqueado ? "🔒" : "✅"}
                    </span>
                    <span className="presenca-btn-txt">Vou jogar!</span>
                  </button>
                  <button
                    className={`presenca-btn${
                      presencaStatus === "ausente" ? " ausente" : ""
                    }${bloqueado ? " bloqueado" : ""}`}
                    onClick={() => !bloqueado && confirmarPresenca("ausente")}
                  >
                    <span className="presenca-btn-emoji">
                      {bloqueado ? "🔒" : "❌"}
                    </span>
                    <span className="presenca-btn-txt">Não vou</span>
                  </button>
                </div>
                {!bloqueado && umHoraAntes && (
                  <div className="presenca-prazo">
                    ⏰ Confirmações até {formatarHora(umHoraAntes)} de{" "}
                    {formatarData(umHoraAntes)}
                  </div>
                )}
              </>
            )}

            {/* Avulsos */}
            {papelNoTime === "gestor" &&
              jogadoresManuais.filter(
                (jm) =>
                  !presencasManuais.find((p) => p.jogador_manual_id === jm.id)
              ).length > 0 && (
                <>
                  <div className="sec-label">Confirmar avulsos</div>
                  {jogadoresManuais
                    .filter(
                      (jm) =>
                        !presencasManuais.find(
                          (p) => p.jogador_manual_id === jm.id
                        )
                    )
                    .map((jm) => (
                      <div key={jm.id} className="list-card">
                        <div className="avatar avulso-avatar">
                          {(jm.apelido || jm.nome || "?")[0].toUpperCase()}
                        </div>
                        <div className="list-card-info">
                          <div className="list-card-nome">
                            {jm.apelido || jm.nome}
                          </div>
                          <div className="list-card-sub">
                            {jm.posicao || "Avulso"}
                          </div>
                        </div>
                        <button
                          className="btn btn-sm btn-primary"
                          onClick={() =>
                            confirmarPresencaManual(jm.id, "confirmado")
                          }
                        >
                          ✅
                        </button>
                        <button
                          className="btn btn-sm btn-danger"
                          style={{ marginLeft: 4 }}
                          onClick={() =>
                            confirmarPresencaManual(jm.id, "ausente")
                          }
                        >
                          ❌
                        </button>
                      </div>
                    ))}
                </>
              )}

            {/* Confirmados */}
            <div className="sec-label">
              Confirmados (
              {confirmados.length +
                presencasManuais.filter((p) => p.status === "confirmado")
                  .length}
              )
            </div>
            {confirmados.map((c, i) => (
              <div key={i} className="list-card">
                <div className="avatar">
                  {c.profiles?.foto_url ? (
                    <img src={c.profiles.foto_url} alt="" />
                  ) : (
                    (c.profiles?.apelido ||
                      c.profiles?.nome_completo ||
                      "?")[0].toUpperCase()
                  )}
                </div>
                <div className="list-card-info">
                  <div className="list-card-nome">
                    {c.profiles?.apelido ||
                      c.profiles?.nome_completo ||
                      "Jogador"}
                  </div>
                  <div className="list-card-sub">
                    {c.profiles?.posicao || ""}
                  </div>
                </div>
                <span>✅</span>
              </div>
            ))}
            {presencasManuais
              .filter((p) => p.status === "confirmado")
              .map((p, i) => {
                const jm = jogadoresManuais.find(
                  (m) => m.id === p.jogador_manual_id
                );
                if (!jm) return null;
                return (
                  <div key={i} className="list-card">
                    <div className="avatar avulso-avatar">
                      {(jm.apelido || jm.nome || "?")[0].toUpperCase()}
                    </div>
                    <div className="list-card-info">
                      <div className="list-card-nome">
                        {jm.apelido || jm.nome}
                      </div>
                      <div className="list-card-sub">Avulso</div>
                    </div>
                    {papelNoTime === "gestor" ? (
                      <button
                        className="btn btn-sm"
                        style={{
                          background: "none",
                          border: "none",
                          cursor: "pointer",
                          fontSize: 16,
                        }}
                        onClick={() =>
                          confirmarPresencaManual(jm.id, "ausente")
                        }
                      >
                        ✅
                      </button>
                    ) : (
                      <span>✅</span>
                    )}
                  </div>
                );
              })}

            <div className="sec-label">
              Ausentes (
              {ausentes.length +
                presencasManuais.filter((p) => p.status === "ausente").length}
              )
            </div>
            {ausentes.map((c, i) => (
              <div key={i} className="list-card">
                <div
                  className="avatar"
                  style={{ background: "var(--vermelho)" }}
                >
                  {(c.profiles?.apelido ||
                    c.profiles?.nome_completo ||
                    "?")[0].toUpperCase()}
                </div>
                <div className="list-card-info">
                  <div className="list-card-nome">
                    {c.profiles?.apelido ||
                      c.profiles?.nome_completo ||
                      "Jogador"}
                  </div>
                </div>
                <span>❌</span>
              </div>
            ))}
          </div>
        </div>
        {modal && (
          <div className="modal-overlay">
            <div className="modal">
              <div className="modal-titulo">{modal.titulo}</div>
              <div className="modal-txt">{modal.txt}</div>
              <div className="modal-btns">
                {modal.btns.map((b, i) => (
                  <button
                    key={i}
                    className={`btn btn-${b.style}`}
                    onClick={b.action}
                  >
                    {b.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // ── ESCALAÇÃO ──────────────────────────────────────────
  if (tela === "escalacao") {
    const modoVis = papelNoTime !== "gestor";
    const ordemPos = {
      Atacante: 1,
      Meia: 2,
      Volante: 3,
      Lateral: 4,
      Zagueiro: 5,
      Goleiro: 6,
    };
    const todosJog = [
      ...confirmados.map((c) => ({
        id: c.user_id,
        tipo: "app",
        nome: c.profiles?.apelido || c.profiles?.nome_completo || "Jogador",
        posicao: c.profiles?.posicao,
        foto: c.profiles?.foto_url,
      })),
      ...jogadoresManuais
        .filter(
          (j) =>
            presencasManuais.find((p) => p.jogador_manual_id === j.id)
              ?.status === "confirmado"
        )
        .map((j) => ({
          id: j.id,
          tipo: "manual",
          nome: j.apelido || j.nome || "Avulso",
          posicao: j.posicao,
          foto: null,
        })),
    ].sort((a, b) => (ordemPos[a.posicao] || 99) - (ordemPos[b.posicao] || 99));
    const naoEscalados = todosJog.filter(
      (j) => !Object.values(escalacao).includes(j.id)
    );
    return (
      <div className="app">
        <style>{css}</style>
        <Toast msg={toast} />
        <div className="header">
          <button
            className="header-back"
            onClick={() => setTela("jogoDetalhe")}
          >
            ← Voltar
          </button>
          <span className="header-title">⚽ Escalação</span>
          {!modoVis && (
            <div style={{ display: "flex", gap: 8 }}>
              <button
                className="btn btn-sm"
                style={{
                  background: "var(--cinza)",
                  color: "var(--verde)",
                  border: "none",
                }}
                onClick={salvarEscalacao}
              >
                Salvar
              </button>
              <button
                className="btn btn-sm btn-primary"
                onClick={publicarEscalacao}
              >
                Publicar
              </button>
            </div>
          )}
        </div>
        <div className="scroll-container">
          <div className="page">
            {jogoSelecionado?.escalacao_publicada && (
              <div
                style={{
                  background: "#d4edda",
                  borderRadius: 10,
                  padding: 10,
                  textAlign: "center",
                  color: "#155724",
                  fontWeight: 600,
                  marginBottom: 8,
                }}
              >
                ✅ Escalação publicada
              </div>
            )}
            {!modoVis && (
              <>
                <div className="sec-label">Formação</div>
                <div className="formacao-scroll">
                  {Object.keys(FORMACOES).map((f) => (
                    <button
                      key={f}
                      className={`formacao-btn${
                        formacaoSelecionada === f ? " ativo" : ""
                      }`}
                      onClick={() => {
                        setFormacaoSelecionada(f);
                        setEscalacao({});
                        setPosicaoSelecionada(null);
                      }}
                    >
                      {f}
                    </button>
                  ))}
                </div>
                <div
                  style={{
                    fontSize: 12,
                    color: "#888",
                    textAlign: "center",
                    marginBottom: 8,
                  }}
                >
                  {posicaoSelecionada
                    ? "👇 Toque em um jogador para escalar"
                    : "👆 Toque em uma posição no campo"}
                </div>
              </>
            )}
            <Campo
              formacao={formacaoSelecionada}
              escalacao={escalacao}
              confirmados={confirmados}
              jogadoresManuais={jogadoresManuais}
              onClickPos={handleClickPos}
              posicaoSelecionada={posicaoSelecionada}
              modoVisualizacao={modoVis}
            />
            {!modoVis && (
              <>
                <div className="sec-label">
                  Jogadores disponíveis ({naoEscalados.length})
                </div>
                {naoEscalados.map((j, i) => (
                  <div
                    key={i}
                    className="list-card"
                    style={{
                      cursor: "pointer",
                      border: posicaoSelecionada
                        ? "2px solid var(--verde)"
                        : "1px solid var(--borda)",
                    }}
                    onClick={() => atribuirJogador(j.id)}
                  >
                    <div
                      className={`avatar${
                        j.tipo === "manual" ? " avulso-avatar" : ""
                      }`}
                    >
                      {j.foto ? (
                        <img src={j.foto} alt="" />
                      ) : (
                        j.nome[0].toUpperCase()
                      )}
                    </div>
                    <div className="list-card-info">
                      <div className="list-card-nome">{j.nome}</div>
                      <div className="list-card-sub">
                        {j.posicao || "Posição não informada"}
                        {j.tipo === "manual" ? " · Avulso" : ""}
                      </div>
                    </div>
                    {posicaoSelecionada && (
                      <span
                        style={{
                          color: "var(--verde)",
                          fontWeight: 700,
                          fontSize: 13,
                        }}
                      >
                        Selecionar
                      </span>
                    )}
                  </div>
                ))}
              </>
            )}
          </div>
        </div>
        {modal && (
          <div className="modal-overlay">
            <div className="modal">
              <div className="modal-titulo">{modal.titulo}</div>
              <div className="modal-txt">{modal.txt}</div>
              <div className="modal-btns">
                {modal.btns.map((b, i) => (
                  <button
                    key={i}
                    className={`btn btn-${b.style}`}
                    onClick={b.action}
                  >
                    {b.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // ── AO VIVO ────────────────────────────────────────────
  if (tela === "aoVivo") {
    const escalacaoAtual =
      Object.keys(escalacaoAoVivo).length > 0 ? escalacaoAoVivo : escalacao;
    const todosConf = [
      ...confirmados.map((c) => ({
        id: c.user_id,
        tipo: "app",
        nome: c.profiles?.apelido || c.profiles?.nome_completo || "Jogador",
        posicao: c.profiles?.posicao,
        foto: c.profiles?.foto_url,
        tecnico: false,
      })),
      ...jogadoresManuais.map((j) => ({
        id: j.id,
        tipo: "manual",
        nome: j.apelido || j.nome || "Avulso",
        posicao: j.posicao,
        foto: null,
        tecnico: false,
      })),
    ];
    const noCampo = Object.values(escalacaoAtual);
    const reservas = todosConf.filter((j) => !noCampo.includes(j.id));
    return (
      <div className="app">
        <style>{css}</style>
        <Toast msg={toast} />
        <div className="header">
          <button
            className="header-back"
            onClick={() => {
              pausarCronometro();
              setTela("jogoDetalhe");
            }}
          >
            ← Voltar
          </button>
          <span className="header-title">📊 Ao Vivo</span>
          <span />
        </div>
        <div className="scroll-container">
          <div className="page">
            {/* Placar */}
            <div className="placar-card">
              <div className="placar-time">
                {timeSelecionado?.escudo_url ? (
                  <img
                    src={timeSelecionado.escudo_url}
                    alt=""
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: "50%",
                      marginBottom: 4,
                    }}
                  />
                ) : (
                  <span style={{ fontSize: 20 }}>⚽</span>
                )}
                <div className="placar-time-nome">{timeSelecionado?.nome}</div>
              </div>
              <div className="placar-centro">
                <div className="placar-texto">
                  {placarNos} x {placarEles}
                </div>
                <div className="placar-btns">
                  <div style={{ display: "flex", gap: 4 }}>
                    <button
                      className="placar-btn-ajuste"
                      onClick={() =>
                        setPlacarNos(
                          String(Math.max(0, parseInt(placarNos) - 1))
                        )
                      }
                    >
                      −
                    </button>
                    <button
                      className="placar-btn-ajuste"
                      onClick={() =>
                        setPlacarNos(String(parseInt(placarNos) + 1))
                      }
                    >
                      +
                    </button>
                  </div>
                  <div style={{ display: "flex", gap: 4 }}>
                    <button
                      className="placar-btn-ajuste"
                      onClick={() =>
                        setPlacarEles(
                          String(Math.max(0, parseInt(placarEles) - 1))
                        )
                      }
                    >
                      −
                    </button>
                    <button
                      className="placar-btn-ajuste"
                      onClick={() =>
                        setPlacarEles(String(parseInt(placarEles) + 1))
                      }
                    >
                      +
                    </button>
                  </div>
                </div>
                <button
                  className="btn btn-sm btn-danger"
                  style={{ marginTop: 8 }}
                  onClick={() =>
                    confirm("⚽ Gol do adversário?", "", async () => {
                      setPlacarEles(String(parseInt(placarEles) + 1));
                      await supabase.from("lances").insert({
                        jogo_id: jogoSelecionado.id,
                        user_id: null,
                        jogador_manual_id: null,
                        tipo: "gol",
                        minuto: minutoAtual(),
                        obs: "adversario",
                        e_tecnico: false,
                      });
                      carregarLances();
                    })
                  }
                >
                  ⚽ Gol adversário
                </button>
              </div>
              <div className="placar-time">
                {jogoSelecionado?.adversario_escudo_url ? (
                  <img
                    src={jogoSelecionado.adversario_escudo_url}
                    alt=""
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: "50%",
                      marginBottom: 4,
                    }}
                  />
                ) : (
                  <span style={{ fontSize: 20 }}>⚽</span>
                )}
                <div className="placar-time-nome">
                  {jogoSelecionado?.adversario}
                </div>
              </div>
            </div>

            {/* Cronômetro */}
            <div className="cronometro-card">
              <div className="cronometro-txt">{formatCron(cronSegundos)}</div>
              <div className="cronometro-btns">
                {!cronAtivo ? (
                  <button
                    className="btn btn-sm btn-primary"
                    onClick={iniciarCronometro}
                  >
                    ▶ Iniciar
                  </button>
                ) : (
                  <button
                    className="btn btn-sm"
                    style={{ background: "var(--amarelo)", color: "#fff" }}
                    onClick={pausarCronometro}
                  >
                    ⏸ Pausar
                  </button>
                )}
                <button
                  className="btn btn-sm btn-cinza"
                  onClick={() => {
                    pausarCronometro();
                    setCronSegundos(0);
                  }}
                >
                  ↺
                </button>
              </div>
            </div>

            {/* Assistência */}
            {aguardandoAssistencia && (
              <div className="menu-lance">
                <div className="menu-lance-titulo">
                  ⚽ Gol de {lanceGolAutor?.nome} — Quem deu a assistência?
                </div>
                <div className="menu-lance-grid">
                  {todosConf
                    .filter((j) => j.id !== lanceGolAutor?.id)
                    .map((j, i) => (
                      <button
                        key={i}
                        className="menu-lance-btn"
                        onClick={() =>
                          registrarLance("assistencia_confirmada", j)
                        }
                      >
                        {j.nome.split(" ")[0]}
                      </button>
                    ))}
                  <button
                    className="menu-lance-btn"
                    style={{ background: "#eee" }}
                    onClick={() =>
                      registrarLance("assistencia_confirmada", null)
                    }
                  >
                    Sem assist.
                  </button>
                </div>
              </div>
            )}

            {/* Substituição */}
            {modoSubstituicao && jogadorSelecionadoAoVivo && (
              <div className="menu-lance">
                <div className="menu-lance-titulo">
                  🔄 Sai {jogadorSelecionadoAoVivo.nome} — Quem entra?
                </div>
                <div className="menu-lance-grid">
                  {reservas.map((j, i) => (
                    <button
                      key={i}
                      className="menu-lance-btn"
                      onClick={async () => {
                        const isM = !!jogadoresManuais.find(
                          (m) => m.id === jogadorSelecionadoAoVivo.id
                        );
                        await supabase.from("lances").insert({
                          jogo_id: jogoSelecionado.id,
                          user_id: isM ? null : jogadorSelecionadoAoVivo.id,
                          jogador_manual_id: isM
                            ? jogadorSelecionadoAoVivo.id
                            : null,
                          tipo: "substituicao",
                          minuto: minutoAtual(),
                          obs: `entra:${j.id}:${j.nome}`,
                          e_tecnico: false,
                        });
                        const base =
                          Object.keys(escalacaoAoVivo).length > 0
                            ? escalacaoAoVivo
                            : escalacao;
                        const nova = { ...base };
                        const pos = Object.keys(nova).find(
                          (k) => nova[k] === jogadorSelecionadoAoVivo.id
                        );
                        if (pos) nova[pos] = j.id;
                        setEscalacaoAoVivo(nova);
                        setModoSubstituicao(false);
                        setJogadorSelecionadoAoVivo(null);
                        setMostrarMenuLance(false);
                        carregarLances();
                      }}
                    >
                      <div>{j.nome.split(" ")[0]}</div>
                      <div style={{ fontSize: 9, color: "#888" }}>
                        {j.posicao || ""}
                      </div>
                    </button>
                  ))}
                </div>
                <span
                  className="cancel-link"
                  onClick={() => {
                    setModoSubstituicao(false);
                    setJogadorSelecionadoAoVivo(null);
                  }}
                >
                  Cancelar
                </span>
              </div>
            )}

            {/* Menu lance */}
            {mostrarMenuLance &&
              jogadorSelecionadoAoVivo &&
              !modoSubstituicao && (
                <div className="menu-lance">
                  <div className="menu-lance-titulo">
                    {minutoAtual()}' — {jogadorSelecionadoAoVivo.nome}
                  </div>
                  <div className="menu-lance-grid">
                    {[
                      ["gol", "⚽", "Gol"],
                      ["amarelo", "🟨", "Amarelo"],
                      ["vermelho", "🟥", "Vermelho"],
                      ["sub", "🔄", "Substituir"],
                    ].map(([tipo, emoji, label]) => (
                      <button
                        key={tipo}
                        className="menu-lance-btn"
                        onClick={() => {
                          if (tipo === "sub") {
                            setModoSubstituicao(true);
                            setMostrarMenuLance(false);
                          } else {
                            registrarLance(tipo, jogadorSelecionadoAoVivo);
                            setMostrarMenuLance(false);
                            setJogadorSelecionadoAoVivo(null);
                          }
                        }}
                      >
                        <span style={{ fontSize: 24 }}>{emoji}</span>
                        <span style={{ fontSize: 11, marginTop: 2 }}>
                          {label}
                        </span>
                      </button>
                    ))}
                  </div>
                  <span
                    className="cancel-link"
                    onClick={() => {
                      setMostrarMenuLance(false);
                      setJogadorSelecionadoAoVivo(null);
                    }}
                  >
                    Cancelar
                  </span>
                </div>
              )}

            {/* Campo */}
            <div className="sec-label">Campo — clique para registrar lance</div>
            <Campo
              formacao={formacaoSelecionada}
              escalacao={escalacaoAtual}
              confirmados={confirmados}
              jogadoresManuais={jogadoresManuais}
              onClickPos={(posId) => {
                const id = escalacaoAtual[posId];
                if (!id) return;
                if (modoSubstituicao || aguardandoAssistencia) return;
                const jog = todosConf.find((j) => j.id === id);
                setJogadorSelecionadoAoVivo(jog);
                setMostrarMenuLance(true);
              }}
              posicaoSelecionada={
                jogadorSelecionadoAoVivo
                  ? Object.keys(escalacaoAtual).find(
                      (k) => escalacaoAtual[k] === jogadorSelecionadoAoVivo.id
                    )
                  : null
              }
              modoVisualizacao={false}
            />

            {/* Reservas */}
            {reservas.length > 0 && (
              <>
                <div className="sec-label">Banco de reservas</div>
                <div className="reservas-grid">
                  {reservas.map((j, i) => (
                    <div key={i} className="reserva-card">
                      <div
                        className={`avatar${
                          j.tipo === "manual" ? " avulso-avatar" : ""
                        }`}
                        style={{
                          width: 36,
                          height: 36,
                          borderRadius: "50%",
                          margin: "0 auto",
                        }}
                      >
                        {j.foto ? (
                          <img src={j.foto} alt="" />
                        ) : (
                          j.nome[0].toUpperCase()
                        )}
                      </div>
                      <div className="reserva-nome">{j.nome.split(" ")[0]}</div>
                    </div>
                  ))}
                </div>
              </>
            )}

            <div className="sec-label">Lances ({lances.length})</div>
            {[...lances].reverse().map((l, i) => (
              <div key={i} className="lance-card">
                <span className="lance-minuto">{l.minuto}'</span>
                <span className="lance-txt">{textoLance(l)}</span>
                <button
                  style={{
                    background: "none",
                    border: "none",
                    color: "var(--vermelho)",
                    cursor: "pointer",
                  }}
                  onClick={() =>
                    confirm("Remover lance?", "", async () => {
                      await supabase.from("lances").delete().eq("id", l.id);
                      carregarLances();
                    })
                  }
                >
                  ✕
                </button>
              </div>
            ))}

            <button
              className="btn btn-danger"
              style={{ marginTop: 20 }}
              onClick={encerrarJogoComStats}
            >
              🔒 Encerrar jogo
            </button>
          </div>
        </div>
        {modal && (
          <div className="modal-overlay">
            <div className="modal">
              <div className="modal-titulo">{modal.titulo}</div>
              <div className="modal-txt">{modal.txt}</div>
              <div className="modal-btns">
                {modal.btns.map((b, i) => (
                  <button
                    key={i}
                    className={`btn btn-${b.style}`}
                    onClick={b.action}
                  >
                    {b.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // ── CHAT ───────────────────────────────────────────────
  if (tela === "chat")
    return (
      <div className="app">
        <style>{css}</style>
        <Toast msg={toast} />
        <div className="header">
          <button
            className="header-back"
            onClick={() => setTela(chatJogoId ? "jogoDetalhe" : "home")}
          >
            ← Voltar
          </button>
          <span className="header-title">
            💬 {chatJogoId ? "Chat do Jogo" : "Chat do Time"}
          </span>
          <button
            className="header-action"
            onClick={() => carregarMensagens(chatJogoId)}
          >
            ↻
          </button>
        </div>
        <div className="chat-container">
          <div className="chat-mensagens">
            {mensagens.length === 0 && (
              <div className="empty-state">
                <div className="empty-emoji">💬</div>
                <div className="empty-titulo">Nenhuma mensagem ainda</div>
                <div className="empty-txt">Seja o primeiro a escrever!</div>
              </div>
            )}
            {mensagens.map((msg) => {
              const minha = msg.user_id === usuario.id;
              const nomem =
                msg.profiles?.apelido ||
                msg.profiles?.nome_completo ||
                "Jogador";
              const resp = msg.resposta_id
                ? mensagens.find((m) => m.id === msg.resposta_id)
                : null;
              return (
                <div
                  key={msg.id}
                  className={`msg-row${minha ? " minha" : ""}`}
                  onContextMenu={(e) => {
                    e.preventDefault();
                    if (minha)
                      confirm(
                        "Apagar mensagem?",
                        "",
                        async () => {
                          await supabase
                            .from("mensagens")
                            .delete()
                            .eq("id", msg.id);
                          carregarMensagens(chatJogoId);
                        },
                        "Apagar",
                        true
                      );
                  }}
                >
                  {!minha && (
                    <div className="msg-avatar">
                      {msg.profiles?.foto_url ? (
                        <img src={msg.profiles.foto_url} alt="" />
                      ) : (
                        nomem[0].toUpperCase()
                      )}
                    </div>
                  )}
                  <div className="msg-content">
                    {!minha && <div className="msg-nome">{nomem}</div>}
                    {resp && (
                      <div className="msg-respondida">
                        <div
                          style={{
                            fontWeight: 600,
                            color: "var(--verde)",
                            fontSize: 11,
                          }}
                        >
                          {resp.profiles?.apelido ||
                            resp.profiles?.nome_completo ||
                            "Jogador"}
                        </div>
                        <div style={{ fontSize: 12, color: "#555" }}>
                          {resp.texto}
                        </div>
                      </div>
                    )}
                    <div
                      className="msg-balao"
                      onClick={() => setMensagemRespondendo(msg)}
                    >
                      {msg.imagem_url ? (
                        <img
                          src={msg.imagem_url}
                          alt=""
                          style={{
                            width: 200,
                            height: 200,
                            borderRadius: 10,
                            objectFit: "cover",
                          }}
                        />
                      ) : (
                        <div className={`msg-texto${minha ? " " : ""}`}>
                          {msg.texto}
                        </div>
                      )}
                      <div className="msg-hora">
                        {formatarMsgHora(msg.criado_em)}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
            <div ref={chatEndRef} />
          </div>
          {mensagemRespondendo && (
            <div
              style={{
                background: "#f0f2f5",
                padding: "8px 12px",
                borderTop: "1px solid var(--borda)",
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    fontSize: 12,
                    fontWeight: 600,
                    color: "var(--verde)",
                  }}
                >
                  Respondendo{" "}
                  {mensagemRespondendo.profiles?.apelido ||
                    mensagemRespondendo.profiles?.nome_completo}
                </div>
                <div style={{ fontSize: 12, color: "#666" }}>
                  {mensagemRespondendo.texto}
                </div>
              </div>
              <button
                style={{
                  background: "none",
                  border: "none",
                  fontSize: 18,
                  color: "#888",
                  cursor: "pointer",
                }}
                onClick={() => setMensagemRespondendo(null)}
              >
                ✕
              </button>
            </div>
          )}
          <div className="chat-input-area">
            <textarea
              className="chat-input"
              placeholder="Digite uma mensagem..."
              value={novaMensagem}
              onChange={(e) => setNovaMensagem(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  enviarMensagem();
                }
              }}
              rows={1}
            />
            <button
              className="chat-send"
              onClick={enviarMensagem}
              disabled={!novaMensagem.trim()}
            >
              ➤
            </button>
          </div>
        </div>
      </div>
    );

  // ── MENSALIDADES ───────────────────────────────────────
  if (tela === "mensalidades") {
    const pagos = mensalidades.filter((m) => m.status === "pago").length;
    const isentos = mensalidades.filter((m) => m.status === "isento").length;
    const pendentes = mensalidades.filter(
      (m) => m.status === "pendente"
    ).length;
    return (
      <div className="app">
        <style>{css}</style>
        <Toast msg={toast} />
        <div className="header">
          <button className="header-back" onClick={() => setTela("home")}>
            ← Voltar
          </button>
          <span className="header-title">💰 Mensalidades</span>
          <span />
        </div>
        <div className="scroll-container">
          <div className="page">
            <div className="form-box">
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <div className="form-label" style={{ marginTop: 0 }}>
                  Valor da mensalidade
                </div>
                <button
                  className="btn btn-sm"
                  style={{
                    background: "none",
                    color: "var(--verde)",
                    border: "none",
                  }}
                  onClick={() => setEditandoValor(!editandoValor)}
                >
                  {editandoValor ? "Cancelar" : "Editar"}
                </button>
              </div>
              {editandoValor ? (
                <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
                  <input
                    className="form-input"
                    style={{ flex: 1 }}
                    placeholder="0.00"
                    value={valorMensalidade}
                    onChange={(e) => setValorMensalidade(e.target.value)}
                  />
                  <button
                    className="btn btn-sm btn-primary"
                    onClick={async () => {
                      await supabase
                        .from("times")
                        .update({
                          mensalidade_valor: parseFloat(valorMensalidade) || 0,
                        })
                        .eq("id", timeSelecionado.id);
                      setEditandoValor(false);
                      carregarMensalidades();
                      showToast("✅ Valor atualizado!");
                    }}
                  >
                    Salvar
                  </button>
                </div>
              ) : (
                <div
                  style={{
                    fontSize: 28,
                    fontWeight: 700,
                    color: "var(--verde)",
                    marginTop: 4,
                  }}
                >
                  R$ {parseFloat(valorMensalidade || 0).toFixed(2)}
                </div>
              )}
            </div>
            <div className="sec-label">Mês de referência</div>
            <div className="mes-nav">
              <button
                className="mes-nav-btn"
                onClick={() => {
                  if (mesSelecionado === 1) {
                    setMesSelecionado(12);
                    setAnoSelecionado((a) => a - 1);
                  } else setMesSelecionado((m) => m - 1);
                }}
              >
                ‹
              </button>
              <div className="mes-txt">
                {MESES[mesSelecionado - 1]} / {anoSelecionado}
              </div>
              <button
                className="mes-nav-btn"
                onClick={() => {
                  if (mesSelecionado === 12) {
                    setMesSelecionado(1);
                    setAnoSelecionado((a) => a + 1);
                  } else setMesSelecionado((m) => m + 1);
                }}
              >
                ›
              </button>
              <button
                className="btn btn-sm btn-primary"
                onClick={carregarMensalidades}
              >
                Buscar
              </button>
            </div>
            <div className="resumo-grid">
              {[
                ["Pagos", pagos, "#d4edda", "#155724"],
                ["Pendentes", pendentes, "#fff3cd", "#856404"],
                ["Isentos", isentos, "#d1ecf1", "#0c5460"],
              ].map(([l, v, bg, cor]) => (
                <div key={l} className="resumo-card" style={{ background: bg }}>
                  <div className="resumo-valor" style={{ color: cor }}>
                    {v}
                  </div>
                  <div className="resumo-label" style={{ color: cor }}>
                    {l}
                  </div>
                </div>
              ))}
            </div>
            <div className="sec-label">Jogadores ({mensalidades.length})</div>
            {mensalidades.map((m, i) => (
              <div key={i} className="list-card">
                <div className="avatar">
                  {m.foto ? (
                    <img src={m.foto} alt="" />
                  ) : (
                    m.nome[0].toUpperCase()
                  )}
                </div>
                <div className="list-card-info">
                  <div className="list-card-nome">{m.nome}</div>
                  <div className="list-card-sub">
                    {m.posicao || ""}
                    {m.status === "pago" && m.data_pagamento
                      ? ` · Pago em ${new Date(
                          m.data_pagamento
                        ).toLocaleDateString("pt-BR")}`
                      : ""}
                  </div>
                </div>
                <div style={{ display: "flex", gap: 6 }}>
                  <button
                    style={{
                      borderRadius: 8,
                      padding: "6px 8px",
                      border: "1.5px solid",
                      borderColor: m.status === "pago" ? "#27ae60" : "#ccc",
                      background: m.status === "pago" ? "#d4edda" : "#fff",
                      cursor: "pointer",
                      fontSize: 14,
                    }}
                    onClick={() =>
                      atualizarStatusMensalidade(
                        m.user_id,
                        m.status === "pago" ? "pendente" : "pago"
                      )
                    }
                  >
                    💰
                  </button>
                  <button
                    style={{
                      borderRadius: 8,
                      padding: "6px 8px",
                      border: "1.5px solid",
                      borderColor: m.status === "isento" ? "#0c5460" : "#ccc",
                      background: m.status === "isento" ? "#d1ecf1" : "#fff",
                      cursor: "pointer",
                      fontSize: 14,
                    }}
                    onClick={() =>
                      atualizarStatusMensalidade(
                        m.user_id,
                        m.status === "isento" ? "pendente" : "isento"
                      )
                    }
                  >
                    🎟️
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // ── HISTÓRIA ───────────────────────────────────────────
  if (tela === "historia") {
    const anos = historia
      ? Object.keys(historia)
          .filter((a) => a !== "Geral")
          .sort((a, b) => b - a)
      : [];
    const dt = historia?.[historiaTemporada];
    return (
      <div className="app">
        <style>{css}</style>
        <Toast msg={toast} />
        <div className="header">
          <button className="header-back" onClick={() => setTela("home")}>
            ← Voltar
          </button>
          <span className="header-title">🏆 História</span>
          <span />
        </div>
        <div className="scroll-container">
          <div className="page">
            {carregandoHistoria && (
              <div className="loading">
                <div className="spinner" />
              </div>
            )}
            {historia && (
              <>
                <div className="jogador-hero">
                  <div style={{ fontSize: 22, fontWeight: 700, color: "#fff" }}>
                    {timeSelecionado?.nome}
                  </div>
                  <div style={{ color: "var(--verde-ultra)", fontSize: 13 }}>
                    📍 {timeSelecionado?.cidade || "Cidade não informada"}
                  </div>
                  <div className="jogador-badges">
                    <span className="jogador-badge">
                      {historia["Geral"]?.jogos || 0} jogos
                    </span>
                    <span className="jogador-badge">
                      {historia["Geral"]?.vitorias || 0} vitórias
                    </span>
                    <span className="jogador-badge">
                      {historia["Geral"]?.golsPro || 0} gols
                    </span>
                  </div>
                </div>
                <div className="sec-label">Temporada</div>
                <div className="temporada-scroll">
                  <button
                    className={`temporada-btn${
                      historiaTemporada === "Geral" ? " ativo" : ""
                    }`}
                    onClick={() => setHistoriaTemporada("Geral")}
                  >
                    Geral
                  </button>
                  {anos.map((a) => (
                    <button
                      key={a}
                      className={`temporada-btn${
                        historiaTemporada === a ? " ativo" : ""
                      }`}
                      onClick={() => setHistoriaTemporada(a)}
                    >
                      {a}
                    </button>
                  ))}
                </div>
                {dt ? (
                  <>
                    <div className="historia-resumo">
                      {[
                        ["Jogos", dt.jogos, "#f0f2f5", "#222"],
                        ["Vitórias", dt.vitorias, "#d4edda", "#155724"],
                        ["Empates", dt.empates, "#fff3cd", "#856404"],
                        ["Derrotas", dt.derrotas, "#fdecea", "#721c24"],
                      ].map(([l, v, bg, cor]) => (
                        <div
                          key={l}
                          className="historia-card"
                          style={{ background: bg }}
                        >
                          <div
                            className="historia-valor"
                            style={{ color: cor }}
                          >
                            {v}
                          </div>
                          <div
                            className="historia-label"
                            style={{ color: cor }}
                          >
                            {l}
                          </div>
                        </div>
                      ))}
                    </div>
                    <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
                      {[
                        ["Gols marcados", dt.golsPro, "var(--verde)"],
                        ["Gols sofridos", dt.golsContra, "var(--vermelho)"],
                        [
                          "Aproveitamento",
                          dt.jogos > 0
                            ? `${Math.round((dt.vitorias / dt.jogos) * 100)}%`
                            : "0%",
                          "#222",
                        ],
                      ].map(([l, v, cor]) => (
                        <div
                          key={l}
                          style={{
                            flex: 1,
                            background: "#fff",
                            borderRadius: 10,
                            padding: 12,
                            textAlign: "center",
                            boxShadow: "var(--sombra)",
                          }}
                        >
                          <div
                            style={{
                              fontSize: 22,
                              fontWeight: 700,
                              color: cor,
                            }}
                          >
                            {v}
                          </div>
                          <div style={{ fontSize: 11, color: "#888" }}>{l}</div>
                        </div>
                      ))}
                    </div>
                    {dt.artilheiros.length > 0 && (
                      <>
                        <div className="sec-label">⚽ Artilheiros</div>
                        {dt.artilheiros.map((a, i) => (
                          <div key={i} className="list-card">
                            <span
                              style={{
                                fontSize: 18,
                                fontWeight: 700,
                                color: "var(--verde)",
                                minWidth: 24,
                              }}
                            >
                              {i + 1}
                            </span>
                            <div className="avatar">
                              {a.foto ? (
                                <img src={a.foto} alt="" />
                              ) : (
                                a.nome[0].toUpperCase()
                              )}
                            </div>
                            <div className="list-card-info">
                              <div className="list-card-nome">{a.nome}</div>
                              <div className="list-card-sub">
                                {a.assistencias} assistências
                              </div>
                            </div>
                            <div style={{ textAlign: "center" }}>
                              <div
                                style={{
                                  fontSize: 22,
                                  fontWeight: 700,
                                  color: "var(--verde)",
                                }}
                              >
                                {a.gols}
                              </div>
                              <div style={{ fontSize: 10, color: "#888" }}>
                                gols
                              </div>
                            </div>
                          </div>
                        ))}
                      </>
                    )}
                    {(dt.assistencias || []).length > 0 && (
                      <>
                        <div className="sec-label">🎯 Assistências</div>
                        {dt.assistencias.map((a, i) => (
                          <div key={i} className="list-card">
                            <span
                              style={{
                                fontSize: 18,
                                fontWeight: 700,
                                color: "var(--verde)",
                                minWidth: 24,
                              }}
                            >
                              {i + 1}
                            </span>
                            <div className="avatar">
                              {a.foto ? (
                                <img src={a.foto} alt="" />
                              ) : (
                                a.nome[0].toUpperCase()
                              )}
                            </div>
                            <div className="list-card-info">
                              <div className="list-card-nome">{a.nome}</div>
                              <div className="list-card-sub">{a.gols} gols</div>
                            </div>
                            <div style={{ textAlign: "center" }}>
                              <div
                                style={{
                                  fontSize: 22,
                                  fontWeight: 700,
                                  color: "var(--verde)",
                                }}
                              >
                                {a.assistencias}
                              </div>
                              <div style={{ fontSize: 10, color: "#888" }}>
                                assist.
                              </div>
                            </div>
                          </div>
                        ))}
                      </>
                    )}
                    {(dt.maisPresentes || []).length > 0 && (
                      <>
                        <div className="sec-label">🏃 Mais presentes</div>
                        {dt.maisPresentes.map((p, i) => (
                          <div key={i} className="list-card">
                            <span
                              style={{
                                fontSize: 18,
                                fontWeight: 700,
                                color: "var(--verde)",
                                minWidth: 24,
                              }}
                            >
                              {i + 1}
                            </span>
                            <div className="avatar">
                              {p.foto ? (
                                <img src={p.foto} alt="" />
                              ) : (
                                p.nome[0].toUpperCase()
                              )}
                            </div>
                            <div className="list-card-info">
                              <div className="list-card-nome">{p.nome}</div>
                              <div className="list-card-sub">
                                {p.total} jogos confirmados
                              </div>
                            </div>
                            <div style={{ textAlign: "center" }}>
                              <div
                                style={{
                                  fontSize: 22,
                                  fontWeight: 700,
                                  color: "var(--verde)",
                                }}
                              >
                                {p.percentual}%
                              </div>
                              <div style={{ fontSize: 10, color: "#888" }}>
                                presença
                              </div>
                            </div>
                          </div>
                        ))}
                      </>
                    )}
                    <div className="sec-label">Resultados</div>
                    {dt.jogosLista.map((j, i) => (
                      <div
                        key={i}
                        className="list-card"
                        style={{
                          borderLeft: `4px solid ${
                            j.resultado_nos > j.resultado_eles
                              ? "#27ae60"
                              : j.resultado_nos < j.resultado_eles
                              ? "#e74c3c"
                              : "#f39c12"
                          }`,
                        }}
                      >
                        <div className="jogo-data-box" style={{ minWidth: 48 }}>
                          <div className="jogo-data-dia">
                            {formatarData(j.data_hora)}
                          </div>
                        </div>
                        <div className="list-card-info">
                          <div className="list-card-nome">{j.adversario}</div>
                        </div>
                        <div style={{ textAlign: "center" }}>
                          <div style={{ fontSize: 16, fontWeight: 700 }}>
                            {j.resultado_nos} x {j.resultado_eles}
                          </div>
                          <div
                            style={{
                              fontSize: 11,
                              color:
                                j.resultado_nos > j.resultado_eles
                                  ? "#27ae60"
                                  : j.resultado_nos < j.resultado_eles
                                  ? "#e74c3c"
                                  : "#f39c12",
                            }}
                          >
                            {j.resultado_nos > j.resultado_eles
                              ? "Vitória"
                              : j.resultado_nos < j.resultado_eles
                              ? "Derrota"
                              : "Empate"}
                          </div>
                        </div>
                      </div>
                    ))}
                  </>
                ) : (
                  <div className="empty-state">
                    <div className="empty-txt">
                      Nenhum jogo encerrado nesta temporada.
                    </div>
                  </div>
                )}
                {papelNoTime === "gestor" && (
                  <button
                    className="btn btn-cinza"
                    style={{ marginTop: 20 }}
                    onClick={() =>
                      confirm(
                        "Recalcular estatísticas?",
                        "Isso vai recalcular gols e assistências de todos os jogos encerrados.",
                        executarRecalculo,
                        "Recalcular"
                      )
                    }
                  >
                    🔄 Recalcular estatísticas
                  </button>
                )}
              </>
            )}
          </div>
        </div>
        {modal && (
          <div className="modal-overlay">
            <div className="modal">
              <div className="modal-titulo">{modal.titulo}</div>
              <div className="modal-txt">{modal.txt}</div>
              <div className="modal-btns">
                {modal.btns.map((b, i) => (
                  <button
                    key={i}
                    className={`btn btn-${b.style}`}
                    onClick={b.action}
                  >
                    {b.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="app">
      <style>{css}</style>
      <div className="loading">
        <div className="spinner" />
      </div>
    </div>
  );
}
