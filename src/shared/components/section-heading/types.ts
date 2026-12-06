export interface SectionHeadingProps {
  /** терминальный путь, например ~/architecture */
  path: string;
  /** крупный подзаголовок под путём */
  subtitle: string;
  /** набор символов для scramble-перебора (кириллица/латиница) */
  characters?: string;
}
