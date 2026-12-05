/** Evento para abrir o painel de feedback de outro lugar (ex.: link no header do desktop) */
export const OPEN_FEEDBACK_EVENT = "repla:open-feedback";

export const openFeedback = () => window.dispatchEvent(new Event(OPEN_FEEDBACK_EVENT));
