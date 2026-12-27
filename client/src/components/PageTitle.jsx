export default function PageTitle({ title, subtitle }) {
  return (
    <div className="page-title">
      <span className="open-book" aria-hidden="true">&#128214;</span>
      <div><h1>{title}</h1><p className="script">{subtitle}</p></div>
    </div>
  );
}
