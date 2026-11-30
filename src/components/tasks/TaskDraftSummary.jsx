// Підсумок чернетки: чистий компонент, лише відображає props.
// Оновлюється разом із формою, бо обидва читають один і той самий стан.
function TaskDraftSummary({ structure = null, draft }) {
  const purpose = draft.purpose.trim();

  return (
    <aside className="draft-summary" aria-labelledby="draft-summary-title">
      <h3 id="draft-summary-title">Підсумок чернетки</h3>
      <dl className="draft-summary__list">
        <dt>Споруда</dt>
        <dd>{structure ? structure.name : 'Не обрано'}</dd>

        <dt>Опис задачі</dt>
        <dd>{purpose || 'Не заповнено'}</dd>

        <dt>Тривалість</dt>
        <dd>{draft.durationHours ? `${draft.durationHours} год` : 'Не вказано'}</dd>

        <dt>Напарник</dt>
        <dd>{draft.needsHelp ? 'Потрібен' : 'Не потрібен'}</dd>
      </dl>
    </aside>
  );
}

export default TaskDraftSummary;
