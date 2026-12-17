// Turns a file name from the public folder into a URL that works on GitHub Pages.
export const asset = (file) => `${import.meta.env.BASE_URL}${file}`