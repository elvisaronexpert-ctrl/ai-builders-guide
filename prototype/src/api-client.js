async function request(path, options = {}) {
  const response = await fetch(path, {
    credentials: "same-origin",
    headers: {
      "content-type": "application/json",
      ...(options.headers || {}),
    },
    ...options,
  });

  const isJson = response.headers.get("content-type")?.includes("application/json");
  const payload = isJson ? await response.json() : null;

  if (!response.ok) {
    const message = payload?.error || `Request failed with status ${response.status}`;
    const error = new Error(message);
    error.status = response.status;
    throw error;
  }

  return payload;
}

export const api = {
  register(input) {
    return request("/api/auth/register", {
      method: "POST",
      body: JSON.stringify(input),
    });
  },

  login(input) {
    return request("/api/auth/login", {
      method: "POST",
      body: JSON.stringify(input),
    });
  },

  logout() {
    return request("/api/auth/logout", {
      method: "POST",
      body: JSON.stringify({}),
    });
  },

  getSession() {
    return request("/api/auth/session", {
      method: "GET",
      headers: {},
    });
  },

  getAppState() {
    return request("/api/app-state", {
      method: "GET",
      headers: {},
    });
  },

  saveAppState(input) {
    return request("/api/app-state", {
      method: "PUT",
      body: JSON.stringify(input),
    });
  },
};
