// A pretend Google for the tests: its window, and the files of one account. The app itself
// never uses it.
export const installFakeDrive = (files = []) => {
  const fake = {
    files,
    email: "learner@example.com",
    // What the user did in each window.
    windows: [],
    calls: [],
    // An error of the window: its callback gets one kind, and its error_callback the other.
    refusal: null,
    windowError: null,
    // The answer to every call, such as when the storage is full.
    failure: null,
    isOffline: false,
  };

  const answer = (body, status = 200) =>
    new Response(typeof body === "string" ? body : JSON.stringify(body), {
      status,
    });

  const create = (body) => {
    const [, about, media] = body
      .split(/--cube-\w+(?:--)?/)
      .map((part) => part.replace(/^\r\nContent-Type: .*\r\n\r\n/, ""))
      .map((part) => part.replace(/\r\n$/, ""));
    const file = {
      ...JSON.parse(about),
      id: `file${fake.calls.length}`,
      createdTime: new Date(Date.now()).toISOString(),
      text: media,
      size: String(new Blob([media]).size - (fake.numLost ?? 0)),
    };
    files.push(file);
    return answer(file);
  };

  window.google = {
    accounts: {
      oauth2: {
        initTokenClient: ({ scope, callback, error_callback, ...options }) => ({
          requestAccessToken: () => {
            fake.windows.push(options);
            setTimeout(() => {
              if (fake.windowError) error_callback({ type: fake.windowError });
              else if (fake.refusal) callback({ error: fake.refusal });
              else {
                callback({
                  access_token: "token",
                  expires_in: 3600,
                  scope: fake.scope ?? scope,
                });
              }
            });
          },
        }),
      },
    },
  };

  const realFetch = window.fetch;
  window.fetch = async (url, options = {}) => {
    const { hostname, pathname, searchParams } = new URL(url, "https://here/");
    if (hostname !== "www.googleapis.com") return realFetch(url, options);
    const { method = "GET", headers, body } = options;
    fake.calls.push(`${method} ${pathname}`);
    if (fake.isOffline) throw new TypeError("Failed to fetch");
    if (fake.failure) return answer(...fake.failure);
    if (headers.Authorization !== "Bearer token") return answer({}, 401);
    if (pathname.endsWith("/about")) {
      return answer({ user: { emailAddress: fake.email } });
    }
    if (method === "POST") return create(body);
    const id = pathname.split("/files/")[1];
    if (!id) return answer({ files });
    const index = files.findIndex((file) => file.id === id);
    if (index < 0) return answer({}, 404);
    if (method === "DELETE") {
      files.splice(index, 1);
      return new Response(null, { status: 204 });
    }
    return searchParams.get("alt") === "media"
      ? answer(files[index].text)
      : answer(files[index]);
  };

  fake.remove = () => {
    window.fetch = realFetch;
    delete window.google;
  };
  return fake;
};
