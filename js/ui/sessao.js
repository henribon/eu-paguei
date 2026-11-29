const EVENTOS_DE_ATIVIDADE = ['pointerdown', 'keydown', 'visibilitychange'];

export function encerrarPorInatividade(minutos, aoExpirar) {
  let temporizador;
  const reiniciar = () => {
    clearTimeout(temporizador);
    temporizador = setTimeout(aoExpirar, minutos * 60_000);
  };
  EVENTOS_DE_ATIVIDADE.forEach((evento) => document.addEventListener(evento, reiniciar, { passive: true }));
  reiniciar();
}
