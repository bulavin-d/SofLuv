/* SofLuv · настройки сервера. Пусто = демо-режим на одном телефоне.
   Как заполнить — README.md, шаг 3. Ключ publishable — публичный, его можно хранить в коде:
   доступ к данным защищают правила (RLS) в базе, а личное зашифровано на телефоне.
   Ключ secret (sb_secret_…) сюда НИКОГДА не кладём. */
window.SOFLUV_CONFIG = {
  url: 'https://neyfsfpqpuoroxciokny.supabase.co',
  anonKey: 'sb_publishable_T9uP1UumGKiTHVmUmLAeyw_25Zf8Ddc',
  vapidPublicKey: ''   // для уведомлений (README, шаг 6)
};
