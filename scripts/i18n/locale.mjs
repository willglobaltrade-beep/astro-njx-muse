// First column is the English source; remaining columns are ordered as locales.
export const locales = [
  ['en','English','EN'], ['de','Deutsch','DE'], ['fr','Français','FR'],
  ['it','Italiano','IT'], ['es','Español','ES'], ['pt','Português','PT'],
  ['nl','Nederlands','NL'], ['pl','Polski','PL'], ['ar','العربية','AR'], ['zh-CN','简体中文','中文']
];
export const localPath = (path, lang) => lang==='en' ? path : '/'+lang.toLowerCase()+path;
