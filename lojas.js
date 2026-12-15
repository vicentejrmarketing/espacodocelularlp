/* Lista única das lojas participantes da LP PAG+AGENDAMENTO.
   Este mesmo arquivo é usado pela página (window.EDC_LOJAS) e pelo servidor (require),
   para que a validação e o pop-up nunca divirjam.

   Não coloque segredos aqui: o arquivo é público.

   codigo          valor estável enviado ao CRM no campo "loja"
   nome            nome exibido no formulário
   calLink         "usuario/evento" do Cal.com dessa loja (null = agenda ainda não configurada)
   calEventTypeId  ID numérico do evento no Cal.com (preencher com o valor real; não inventar)
   fuso            fuso horário da agenda da loja
   whatsapp        número do WhatsApp da loja
   vitrine         true = a loja tem card na página principal e entra na busca por CEP / cidade
   cidade, uf      cidade da loja (busca por CEP: quem mora nessa cidade vai para esta loja)
   lat, lon        posição aproximada da loja, usada para achar a loja mais próxima pelo CEP
   cidadesBusca    outras cidades atendidas por esta loja na busca por CEP (ex.: loja em São José que leva o nome de Florianópolis)
   A ordem aqui é a ordem do formulário e dos cards (SC, PR, RS).
   emBreve         true = loja ainda vai abrir (mostra "em breve" na busca) */
(function (raiz) {
  var LOJAS = {
    "sao-joao-batista": {
      codigo: "sao-joao-batista",
      nome: "São João Batista",
      calLink: null,
      calEventTypeId: null,
      fuso: "America/Sao_Paulo",
      whatsapp: "5541920134540",
      vitrine: true,
      cidade: "São João Batista",
      uf: "SC",
      lat: -27.2772,
      lon: -48.8474,
    },
    "tijucas": {
      codigo: "tijucas",
      nome: "Tijucas",
      calLink: null,
      calEventTypeId: null,
      fuso: "America/Sao_Paulo",
      whatsapp: "5541920134540",
      vitrine: true,
      emBreve: true,
      cidade: "Tijucas",
      uf: "SC",
      lat: -27.2414,
      lon: -48.6336,
    },
  };
  if (typeof module !== "undefined" && module.exports) module.exports = LOJAS;
  else raiz.EDC_LOJAS = LOJAS;
})(this);
