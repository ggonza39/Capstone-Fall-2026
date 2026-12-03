function Content({ id, fromParagraphs, fallbackContent }) {
  if (fromParagraphs == null) {
    return fallbackContent;
  }

  const paragraph = fromParagraphs.find(
    (paragraph) => paragraph.id === id
  );

  return paragraph ? paragraph.content : fallbackContent;
}

export default Content;