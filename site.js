const results = {
  methods: {
    width: 780, height: 1017,
    alt: "Thessa’s answer to “Does the proposal include model comparison?”, with the three algorithms and a quote from the proposal",
    says: "Yes. Thessa names the three methods, a random forest, XGBoost and an LSTM, and quotes the research question that compares them.",
  },
  old: {
    width: 780, height: 866,
    alt: "Thessa’s answer to “Are there some classical citations?”, naming Breiman 2001, Hochreiter and Schmidhuber 1997 and Hyndman and Koehler 2006",
    says: "Three. Thessa names Hochreiter and Schmidhuber (1997), Breiman (2001), and Hyndman and Koehler (2006) under the rubric question about classical citations.",
  },
};
for (const id in results) {
  document.getElementById(id).addEventListener("click", () => {
    const { says, ...image } = results[id];
    Object.assign(document.getElementById("result"), { src: `img/${id}-phone.webp`, ...image });
    document.getElementById("says").textContent = says;
    for (const other in results) document.getElementById(other).setAttribute("aria-pressed", other === id);
  });
}
