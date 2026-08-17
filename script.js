const weddingDate = new Date("2027-08-28T10:00:00+02:00").getTime();

function updateCountdown(){
  const now = Date.now();
  const diff = Math.max(0, weddingDate-now);
  const s = Math.floor(diff/1000);
  const d = Math.floor(s/86400);
  const h = Math.floor((s%86400)/3600);
  const m = Math.floor((s%3600)/60);
  const sec = s%60;
  document.getElementById("days").textContent=d;
  document.getElementById("hours").textContent=String(h).padStart(2,"0");
  document.getElementById("minutes").textContent=String(m).padStart(2,"0");
  document.getElementById("seconds").textContent=String(sec).padStart(2,"0");
}
updateCountdown(); setInterval(updateCountdown,1000);

function toggleMenu(){
  document.getElementById("menu").classList.toggle("open");
}

const music = document.getElementById("music");
function toggleMusic(){
  const text = document.getElementById("musicText");
  if (music.paused){
    music.play().then(()=>text.textContent="Pausar música").catch(()=>{
      text.textContent="Adicionar música";
      alert("Para usar a música, coloque o ficheiro music.mp3 na pasta assets. O convite não inclui a gravação da música.");
    });
  } else {
    music.pause();
    text.textContent="Tocar música";
  }
}

// Substituir pelo número de WhatsApp dos noivos, com código do país.
// Exemplo Moçambique: 25884XXXXXXX
const whatsappNumber = "258848807118";
const message = encodeURIComponent("Olá Fred e Maura! Gostaria de confirmar a minha presença no vosso casamento de 28 de Agosto de 2027.");
document.getElementById("rsvpBtn").href = `https://wa.me/${whatsappNumber}?text=${message}`;

function addCalendar(){
  const title = encodeURIComponent("Casamento — Fred & Maura");
  const details = encodeURIComponent("Cerimónia religiosa às 10:00; cerimónia civil às 13:00; copo de água às 14:30.");
  const location = encodeURIComponent("Igreja Assembleia de Deus Africana (ADA) / Villa Verde, Mozal");
  // Evento de dia inteiro para evitar problemas de fuso; o programa aparece nos detalhes.
  const url = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=20270828/20270829&details=${details}&location=${location}`;
  window.open(url,"_blank","noopener");
}
