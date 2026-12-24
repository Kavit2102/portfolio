export function Icon({ name }: { name: string }) {
  if (name === "azure") return <span className="azure-icon">A</span>;
  return <img src={`https://cdn.simpleicons.org/${name}`} alt="" />;
}
