import "./listSuspense.css";

export function ListSuspense({ themes, ...rest }) {
  return (
    <select className="listSuspense" defaultValue="" required {...rest}>
      <option value="" disabled hidden>
        Selecione um tema
      </option>

      {themes?.map((item) => (
        <option key={item.id} value={item.id}>
          {item.name}
        </option>
      ))}
    </select>
  );
}
