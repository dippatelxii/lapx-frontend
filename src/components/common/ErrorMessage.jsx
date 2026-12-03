export default function ErrorMessage({ error }) {
  if (!error) return null;
  const msg = error.response?.data?.message ?? error.message ?? String(error);
  return <p className="error">{msg}</p>;
}
