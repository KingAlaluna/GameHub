function Main() {
  return e(
    'div',
    {
      style: {
        backgroundImage: 'var(--gradient-1)',
      },
      className: `h-max min-h-[100%]`,
    },
    e(PanelRecomeng1, {text: 'Рекомендуємо:'}),
    e(AllLawProtected1),
  );
}



