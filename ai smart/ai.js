function selectItem(id) {
  const selectedItem = data.find(item => item.id === id);

  document.getElementById("selected").innerText =
    "Selected: " + selectedItem.title;

  const sameCategoryItems = data.filter(item =>
    item.type === selectedItem.type && item.id !== selectedItem.id
  );

  const recommended = sameCategoryItems
    .map(item => ({
      ...item,
      score: getScore(selectedItem, item)
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);

  display("recommend", recommended);
}