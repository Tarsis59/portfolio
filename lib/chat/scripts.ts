import type { Locale } from "@/content/schema";
import type { ChatScript } from "./engine";

// Synthetic demo conversations for a fictional clinic. No real customer data.
export const scripts: Record<Locale, ChatScript[]> = {
  pt: [
    {
      id: "agendar",
      title: "Quero agendar uma avaliação",
      turns: [
        { from: "user", text: "Oi! Queria agendar uma avaliação para quinta à tarde." },
        {
          from: "agent",
          text: "Claro! Quinta tenho 15h e 16h30 livres. Qual fica melhor para você?",
          inside: { tool: "consultar_agenda(quinta, tarde)", data: "2 horários livres", decision: "Oferecer só horários reais, nunca inventar" },
        },
        { from: "user", text: "16h30, por favor." },
        {
          from: "agent",
          text: "Pronto, quinta às 16h30 está reservado. Te mando um lembrete na véspera. 👍",
          inside: { tool: "reservar(quinta 16:30)", data: "Reserva confirmada no banco", decision: "Conflito impossível: o banco bloqueia horário duplo" },
        },
      ],
    },
    {
      id: "preco",
      title: "Quanto custa?",
      turns: [
        { from: "user", text: "Quanto custa o pacote de 10 sessões?" },
        {
          from: "agent",
          text: "O pacote de 10 sessões sai por R$ 900, ou 3x de R$ 300. Quer que eu já veja um horário para a primeira?",
          inside: { tool: "buscar_tabela(pacote_10)", data: "Preço da tabela oficial", decision: "Preço vem da tabela, nunca do modelo" },
        },
        { from: "user", text: "Pode ser semana que vem." },
        {
          from: "agent",
          text: "Semana que vem tenho segunda 9h, terça 14h ou quarta 18h. Qual prefere?",
          inside: { tool: "consultar_agenda(próxima semana)", data: "3 horários livres", decision: "Levar a conversa para o agendamento" },
        },
      ],
    },
    {
      id: "humano",
      title: "Quero falar com uma pessoa",
      turns: [
        { from: "user", text: "Tenho uma dúvida sobre meu convênio, prefiro falar com alguém." },
        {
          from: "agent",
          text: "Entendo! Vou chamar um atendente da equipe agora, ele continua daqui com você.",
          inside: { tool: "transferir_para_humano(motivo: convênio)", data: "Conversa marcada no CRM", decision: "Assunto sensível: pessoa assume" },
        },
      ],
    },
  ],
  en: [
    {
      id: "agendar",
      title: "I'd like to book an assessment",
      turns: [
        { from: "user", text: "Hi! I'd like to book an assessment for Thursday afternoon." },
        {
          from: "agent",
          text: "Sure! On Thursday I have 3:00 pm and 4:30 pm open. Which works better?",
          inside: { tool: "check_calendar(thursday, afternoon)", data: "2 open slots", decision: "Offer only real slots, never invent" },
        },
        { from: "user", text: "4:30 pm, please." },
        {
          from: "agent",
          text: "Done, Thursday at 4:30 pm is booked. I'll send you a reminder the day before. 👍",
          inside: { tool: "book(thursday 16:30)", data: "Booking confirmed in the database", decision: "Double booking impossible: the database blocks it" },
        },
      ],
    },
    {
      id: "preco",
      title: "How much is it?",
      turns: [
        { from: "user", text: "How much is the 10-session package?" },
        {
          from: "agent",
          text: "The 10-session package is R$ 900, or 3 payments of R$ 300. Shall I find a slot for the first one?",
          inside: { tool: "get_price_list(package_10)", data: "Price from the official list", decision: "Prices come from the list, never from the model" },
        },
        { from: "user", text: "Next week works." },
        {
          from: "agent",
          text: "Next week I have Monday 9 am, Tuesday 2 pm or Wednesday 6 pm. Which do you prefer?",
          inside: { tool: "check_calendar(next week)", data: "3 open slots", decision: "Move the chat toward booking" },
        },
      ],
    },
    {
      id: "humano",
      title: "I want to talk to a person",
      turns: [
        { from: "user", text: "I have a question about my health plan, I'd rather talk to someone." },
        {
          from: "agent",
          text: "Of course! I'm bringing in a human from the team now; they'll take it from here.",
          inside: { tool: "handoff_to_human(reason: health plan)", data: "Conversation flagged in the CRM", decision: "Sensitive topic: a person takes over" },
        },
      ],
    },
  ],
};
