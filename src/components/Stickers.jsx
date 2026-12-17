// Decorative stickers around the home page name. They are hidden from screen readers.
export default function Stickers() {
  return (
    <div className="stickers" aria-hidden="true">
      <svg className="sticker sticker--cursor" viewBox="0 0 24 24">
        <path d="M4 3 11.5 20.5 13.7 13.7 20.5 11.5Z" />
      </svg>
      <svg className="sticker sticker--spark" viewBox="0 0 24 24">
        <path d="M12 1.5c.7 5.2 2.6 7.9 10.5 10.5-7.9 2.6-9.8 5.3-10.5 10.5-.7-5.2-2.6-7.9-10.5-10.5C9.4 9.4 11.3 6.7 12 1.5z" />
      </svg>
      <svg className="sticker sticker--check" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="9.5" />
        <path className="sticker__tick" d="m7.5 12.3 3 3 6-6.3" />
      </svg>
      <span className="sticker sticker--code">&lt;/&gt;</span>
    </div>
  )
}