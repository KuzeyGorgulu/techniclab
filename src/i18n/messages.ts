export type Language = 'en' | 'tr'
export type Message = Record<Language, string>
export type Catalog = Record<string, Message>

export function localize<T extends Catalog>(catalog: T, language: Language) {
  return Object.fromEntries(Object.entries(catalog).map(([key, message]) => [key, message[language]])) as {
    [K in keyof T]: string
  }
}
