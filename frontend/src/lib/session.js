export function getSessionId() {
  let id = localStorage.getItem("perf_session_id");

  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem("perf_session_id", id);
  }

  return id;
}