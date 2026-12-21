// Trimmed copies of the shapes the Notion API returns, keeping only the
// fields our utils read. They document what each endpoint sends back, so a
// change in Notion's response shape shows up as a failing test.

// One rich_text item, as it appears inside paragraphs and text properties.
export const richText = (text) => ({
  type: 'text',
  text: { content: text, link: null },
  plain_text: text,
});

// A page from databases.query, with the `Nome` title property.
export const databasePage = (id, title) => ({
  object: 'page',
  id,
  properties: {
    Nome: {
      id: 'title',
      type: 'title',
      title: title === undefined ? [] : [richText(title)],
    },
  },
});

// A block from blocks.children.list.
export const paragraphBlock = (...texts) => ({
  object: 'block',
  type: 'paragraph',
  paragraph: { rich_text: texts.map(richText), color: 'default' },
});

export const headingBlock = (text) => ({
  object: 'block',
  type: 'heading_2',
  heading_2: { rich_text: [richText(text)], color: 'default' },
});

// The `properties` object from pages.retrieve.
export const pageProperties = {
  Nome: { id: 'title', type: 'title', title: [richText('E4 - O Individualista')] },
  Resumo: { id: 'abc1', type: 'rich_text', rich_text: [richText('Busca identidade.')] },
  Medo: { id: 'abc2', type: 'rich_text', rich_text: [richText('Não ter significado.')] },
  Vazio: { id: 'abc3', type: 'rich_text', rich_text: [] },
  Hierarquia: { id: 'abc4', type: 'select', select: { name: 'Tipo' } },
};
