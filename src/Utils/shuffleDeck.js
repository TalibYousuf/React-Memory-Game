function shuffleDeck(images) {
  const duplicated = [...images, ...images];

  const shuffled = duplicated
    .map((card) => ({
      ...card,
      id: Math.random(),
      matched: false,
    }))
    .sort(() => Math.random() - 0.5);

  return shuffled;
}

export { shuffleDeck };
