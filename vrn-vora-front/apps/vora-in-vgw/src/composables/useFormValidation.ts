export const isSmiles = (value: string | null | undefined): string | null => {
  if (!value || value.trim() === '') {
    return 'Invalid SMILES format. Please check the input.';
  }

  // Check for any whitespace characters (space, tab, newline, carriage return, form feed)
  if (/\s/.test(value)) {
    return 'Invalid SMILES format. Please check the input.';
  }

  // Improved regex for allowed SMILES characters.
  // This includes: A-Za-z0-9, @, +, -, [, ], (, ), /, \, =, #, $, ., :, *, %
  const smilesRegex = /^[A-Za-z0-9@\+\-\[\]\(\)/\\=\#$.:*%]*$/;
  if (!smilesRegex.test(value)) {
    return 'Invalid SMILES format. Please check the input.';
  }

  return null;
};
